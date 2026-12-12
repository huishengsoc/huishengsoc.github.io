import { useEffect, useState } from 'react';

interface TransparentDeskPhotoProps {
  src: string;
  alt: string;
  clearEnclosedPockets?: 'all' | 'right-edge' | 'none';
  shadowErodeDepth?: number;
  shadowLumThreshold?: number;
  className?: string;
}

const processedCache = new Map<string, string>();

function processStudioPhoto(
  img: HTMLImageElement,
  clearEnclosedPockets: 'all' | 'right-edge' | 'none',
  shadowErodeDepth: number,
  shadowLumThreshold: number
): string | null {
  const width = img.naturalWidth;
  const height = img.naturalHeight;
  if (!width || !height) return null;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const totalPixels = width * height;

  const cornerCoords = [
    0,
    (width - 1) * 4,
    (height - 1) * width * 4,
    (height * width - 1) * 4,
  ];
  const alreadyTransparent = cornerCoords.every((offset) => data[offset + 3] < 200);

  if (!alreadyTransparent) {
    const lumArr = new Float32Array(totalPixels);
    const chromaArr = new Uint8Array(totalPixels);
    for (let i = 0; i < totalPixels; i++) {
      const p = i * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const max = r > g ? (r > b ? r : b) : g > b ? g : b;
      const min = r < g ? (r < b ? r : b) : g < b ? g : b;
      lumArr[i] = 0.299 * r + 0.587 * g + 0.114 * b;
      chromaArr[i] = max - min;
    }

    const visited = new Uint8Array(totalPixels);
    const bgMask = new Uint8Array(totalPixels);
    const queue = new Int32Array(totalPixels);
    let head = 0;
    let tail = 0;

    const isOuterWhite = (idx: number) =>
      data[idx * 4 + 3] < 20 || (lumArr[idx] >= 230 && chromaArr[idx] <= 16);

    const trySeed = (x: number, y: number) => {
      const idx = y * width + x;
      if (visited[idx]) return;
      visited[idx] = 1;
      if (isOuterWhite(idx)) {
        bgMask[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < width; x++) {
      trySeed(x, 0);
      trySeed(x, height - 1);
    }
    for (let y = 1; y < height - 1; y++) {
      trySeed(0, y);
      trySeed(width - 1, y);
    }

    while (head < tail) {
      const curr = queue[head++];
      const cx = curr % width;
      const cy = (curr - cx) / width;

      if (cx > 0) {
        const n = curr - 1;
        if (!visited[n]) {
          visited[n] = 1;
          if (isOuterWhite(n)) {
            bgMask[n] = 1;
            queue[tail++] = n;
          }
        }
      }
      if (cx + 1 < width) {
        const n = curr + 1;
        if (!visited[n]) {
          visited[n] = 1;
          if (isOuterWhite(n)) {
            bgMask[n] = 1;
            queue[tail++] = n;
          }
        }
      }
      if (cy > 0) {
        const n = curr - width;
        if (!visited[n]) {
          visited[n] = 1;
          if (isOuterWhite(n)) {
            bgMask[n] = 1;
            queue[tail++] = n;
          }
        }
      }
      if (cy + 1 < height) {
        const n = curr + width;
        if (!visited[n]) {
          visited[n] = 1;
          if (isOuterWhite(n)) {
            bgMask[n] = 1;
            queue[tail++] = n;
          }
        }
      }
    }

    const haloDist = new Int16Array(totalPixels);
    haloDist.fill(-1);
    head = 0;
    tail = 0;

    for (let i = 0; i < totalPixels; i++) {
      if (!bgMask[i]) continue;
      const x = i % width;
      const y = (i - x) / width;
      if (
        (x > 0 && !bgMask[i - 1]) ||
        (x + 1 < width && !bgMask[i + 1]) ||
        (y > 0 && !bgMask[i - width]) ||
        (y + 1 < height && !bgMask[i + width])
      ) {
        haloDist[i] = 0;
        queue[tail++] = i;
      }
    }

    while (head < tail) {
      const curr = queue[head++];
      const d = haloDist[curr];
      if (d >= shadowErodeDepth) continue;

      const cx = curr % width;
      const cy = (curr - cx) / width;
      const neighbors = [
        cx > 0 ? curr - 1 : -1,
        cx + 1 < width ? curr + 1 : -1,
        cy > 0 ? curr - width : -1,
        cy + 1 < height ? curr + width : -1,
      ];

      for (let k = 0; k < 4; k++) {
        const n = neighbors[k];
        if (n < 0 || bgMask[n] || haloDist[n] !== -1) continue;
        if (lumArr[n] >= shadowLumThreshold && chromaArr[n] <= 14) {
          haloDist[n] = d + 1;
          bgMask[n] = 1;
          queue[tail++] = n;
        }
      }
    }

    if (clearEnclosedPockets !== 'none') {
      const pocketVisited = new Uint8Array(totalPixels);
      const minXLimit = clearEnclosedPockets === 'right-edge' ? Math.floor(width * 0.65) : 0;

      for (let i = 0; i < totalPixels; i++) {
        if (bgMask[i] || pocketVisited[i]) continue;
        const startX = i % width;
        if (startX < minXLimit) continue;
        if (lumArr[i] < 236 || chromaArr[i] > 10) continue;

        const comp: number[] = [];
        let pHead = 0;
        let pTail = 0;
        queue[pTail++] = i;
        pocketVisited[i] = 1;
        let lumSum = 0;

        while (pHead < pTail) {
          const curr = queue[pHead++];
          comp.push(curr);
          lumSum += lumArr[curr];

          const cx = curr % width;
          const cy = (curr - cx) / width;
          const neighbors = [
            cx > 0 ? curr - 1 : -1,
            cx + 1 < width ? curr + 1 : -1,
            cy > 0 ? curr - width : -1,
            cy + 1 < height ? curr + width : -1,
          ];
          for (let k = 0; k < 4; k++) {
            const n = neighbors[k];
            if (n < 0 || bgMask[n] || pocketVisited[n]) continue;
            const nx = n % width;
            if (nx < minXLimit) continue;
            if (lumArr[n] >= 218 && chromaArr[n] <= 12) {
              pocketVisited[n] = 1;
              queue[pTail++] = n;
            }
          }
        }

        const avgLum = lumSum / comp.length;
        if (comp.length >= 120 && avgLum >= 238) {
          for (let m = 0; m < comp.length; m++) {
            bgMask[comp[m]] = 1;
          }
        }
      }
    }

    for (let i = 0; i < totalPixels; i++) {
      const p = i * 4;
      if (bgMask[i]) {
        data[p + 3] = 0;
        continue;
      }

      const x = i % width;
      const y = (i - x) / width;
      const touchesBg =
        (x > 0 && bgMask[i - 1]) ||
        (x + 1 < width && bgMask[i + 1]) ||
        (y > 0 && bgMask[i - width]) ||
        (y + 1 < height && bgMask[i + width]);

      if (touchesBg && lumArr[i] > shadowLumThreshold - 24 && chromaArr[i] < 22) {
        const t = Math.max(
          0,
          Math.min(1, (shadowLumThreshold + 18 - lumArr[i]) / 42)
        );
        data[p + 3] = Math.round(t * 255);
      }
    }

    ctx.putImageData(imageData, 0, 0);
  }

  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;

  for (let i = 0; i < totalPixels; i++) {
    if (data[i * 4 + 3] > 16) {
      const x = i % width;
      const y = (i - x) / width;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  if (maxX <= minX || maxY <= minY) {
    return canvas.toDataURL('image/png');
  }

  const pad = 4;
  const cx0 = Math.max(0, minX - pad);
  const cy0 = Math.max(0, minY - pad);
  const cw = Math.min(width - cx0, maxX - minX + 1 + pad * 2);
  const ch = Math.min(height - cy0, maxY - minY + 1 + pad * 2);

  const cropped = document.createElement('canvas');
  cropped.width = cw;
  cropped.height = ch;
  const cCtx = cropped.getContext('2d');
  if (!cCtx) return canvas.toDataURL('image/png');
  cCtx.drawImage(canvas, cx0, cy0, cw, ch, 0, 0, cw, ch);

  return cropped.toDataURL('image/png');
}

export function TransparentDeskPhoto({
  src,
  alt,
  clearEnclosedPockets = 'none',
  shadowErodeDepth = 16,
  shadowLumThreshold = 204,
  className = '',
}: TransparentDeskPhotoProps) {
  const cacheKey = `${src}|${clearEnclosedPockets}|${shadowErodeDepth}|${shadowLumThreshold}`;
  const [processedSrc, setProcessedSrc] = useState<string | null>(
    () => processedCache.get(cacheKey) ?? null
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (processedCache.has(cacheKey)) {
      setProcessedSrc(processedCache.get(cacheKey)!);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      try {
        const result = processStudioPhoto(
          img,
          clearEnclosedPockets,
          shadowErodeDepth,
          shadowLumThreshold
        );
        if (result) {
          processedCache.set(cacheKey, result);
          setProcessedSrc(result);
        }
      } catch {
      }
    };
    img.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src, clearEnclosedPockets, shadowErodeDepth, shadowLumThreshold, cacheKey]);

  if (failed) {
    return null;
  }

  return (
    <img
      src={processedSrc ?? src}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={false}
      style={
        processedSrc
          ? { filter: 'drop-shadow(0 16px 24px rgba(15, 23, 42, 0.18))' }
          : undefined
      }
      className={`w-full h-auto block select-none ${
        processedSrc ? '' : 'mix-blend-multiply contrast-[1.04] brightness-[1.03]'
      } ${className}`}
    />
  );
}
