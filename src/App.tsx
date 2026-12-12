import { ArrowUpRight, Cpu, Sparkles, ExternalLink } from 'lucide-react';
import { TransparentDeskPhoto } from './components/TransparentDeskPhoto';

interface SocietyLink {
  title: string;
  domain: string;
  url: string;
}

const IMPORTANT_LINKS: SocietyLink[] = [
  {
    title: 'Richard Huish College',
    domain: 'huish.ac.uk',
    url: 'https://www.huish.ac.uk/',
  },
  {
    title: 'TinkerCAD',
    domain: 'tinkercad.com',
    url: 'https://www.tinkercad.com/',
  },
  {
    title: 'Wokwi',
    domain: 'wokwi.com',
    url: 'https://wokwi.com/',
  },
  {
    title: 'Arduino Project Hub',
    domain: 'projecthub.arduino.cc',
    url: 'https://projecthub.arduino.cc/',
  },
  {
    title: 'Arduino Docs',
    domain: 'docs.arduino.cc',
    url: 'https://docs.arduino.cc/',
  },
  {
    title: 'Arduino IDE',
    domain: 'arduino.cc/en/software',
    url: 'https://www.arduino.cc/en/software/',
  },
];

const CONTACT_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeDzAo2dvQbbSzWwYaf5f_QB2jMdeN3fNryFcMl7YkeiL3Pgw/viewform';

const HARDWARE_IMAGES = {
  arduino: '/src/assets/images/arduino_uno_topdown_1797076144093.jpg',
  pliers: '/src/assets/images/pliers_probe_topdown_1797076144624.jpg',
  powerSupply: '/src/assets/images/power_supply_module_topdown_1797077091402.jpg',
  multimeter: '/assets/aistudio/image_2f65400a.png',
  servoDriver: '/src/assets/images/servo_driver_topdown_1797077092187.jpg',
  ultrasonic: '/src/assets/images/hc_sr04_only_topdown_1797077934499.jpg',
  breadboard: '/assets/aistudio/image_d9901ab2.png',
};

export default function App() {
  return (
    <div className="engineering-grid-bg relative min-h-screen w-full overflow-hidden flex flex-col justify-between selection:bg-[#00979D]/20 selection:text-slate-900">
      <div className="pointer-events-none absolute top-4 sm:top-6 lg:top-8 xl:top-10 left-0 -translate-x-[41%] 2xl:-translate-x-[39%] w-[290px] sm:w-[370px] md:w-[430px] lg:w-[500px] xl:w-[630px] 2xl:w-[740px] -rotate-12 z-0">
        <TransparentDeskPhoto
          src={HARDWARE_IMAGES.arduino}
          alt="Top-down view of an Arduino Uno R3 microcontroller board"
        />
      </div>

      <div className="pointer-events-none absolute -top-6 right-0 translate-x-[43%] w-[320px] sm:w-[420px] md:w-[500px] lg:w-[620px] xl:w-[760px] 2xl:w-[880px] rotate-6 z-0">
        <TransparentDeskPhoto
          src={HARDWARE_IMAGES.pliers}
          alt="Top-down view of precision needle-nose pliers and a red multimeter probe"
          clearEnclosedPockets="all"
          shadowErodeDepth={28}
          shadowLumThreshold={188}
        />
      </div>

      <div className="pointer-events-none hidden md:block absolute top-[33%] lg:top-[35%] left-0 -translate-x-[30%] xl:-translate-x-[27%] 2xl:-translate-x-[26%] w-[220px] lg:w-[360px] xl:w-[470px] 2xl:w-[580px] rotate-12 z-0">
        <TransparentDeskPhoto
          src={HARDWARE_IMAGES.powerSupply}
          alt="Top-down view of an MB102 breadboard power supply module"
        />
      </div>

      <div className="pointer-events-none hidden md:block absolute top-[32%] right-0 translate-x-[35%] w-[240px] lg:w-[310px] xl:w-[390px] 2xl:w-[450px] -rotate-12 z-0">
        <TransparentDeskPhoto
          src={HARDWARE_IMAGES.multimeter}
          alt="Top-down view of a Klein Tools MM6000 digital multimeter"
        />
      </div>

      <div className="pointer-events-none hidden md:block absolute md:top-[55%] lg:top-[55%] left-0 -translate-x-[40%] xl:-translate-x-[38%] 2xl:-translate-x-[36%] w-[360px] lg:w-[460px] xl:w-[580px] 2xl:w-[680px] rotate-6 z-0">
        <TransparentDeskPhoto
          src={HARDWARE_IMAGES.servoDriver}
          alt="Top-down view of a PCA9685 16-channel PWM servo driver module"
        />
      </div>

      <div className="pointer-events-none absolute bottom-2 sm:bottom-4 lg:bottom-6 xl:bottom-8 left-0 -translate-x-[38%] 2xl:-translate-x-[36%] w-[260px] sm:w-[330px] md:w-[380px] lg:w-[460px] xl:w-[580px] 2xl:w-[680px] -rotate-12 z-0">
        <TransparentDeskPhoto
          src={HARDWARE_IMAGES.ultrasonic}
          alt="Top-down view of an HC-SR04 ultrasonic distance sensor module"
        />
      </div>

      <div className="pointer-events-none absolute bottom-16 sm:bottom-20 lg:bottom-24 xl:bottom-28 right-0 translate-x-[38%] w-[320px] sm:w-[410px] md:w-[480px] lg:w-[560px] xl:w-[720px] 2xl:w-[840px] -rotate-6 z-0">
        <TransparentDeskPhoto
          src={HARDWARE_IMAGES.breadboard}
          alt="Diagonal view of a blank white solderless breadboard"
        />
      </div>

      <main className="relative z-10 w-full max-w-[520px] xl:max-w-[560px] mx-auto px-5 sm:px-8 pt-48 sm:pt-56 md:pt-44 lg:pt-16 pb-52 sm:pb-60 md:pb-48 lg:pb-24 flex-1 flex flex-col justify-center">
        <header className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-800 shadow-[2px_2px_0px_#0F172A] mb-5">
            <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-slate-800">
              EST. 2026 • RICHARD HUISH COLLEGE
            </span>
          </div>

          <h1
            className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold tracking-tight text-slate-900 leading-[1.08] mb-5"
            style={{ textWrap: 'balance' }}
          >
            Huish Engineering Society
          </h1>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-white border border-slate-900 shadow-[3px_3px_0px_#00979D]">
            <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="font-mono text-xs sm:text-sm font-semibold text-slate-900">
              Every Friday Lunchtime at M3
            </span>
          </div>
        </header>

        <div className="space-y-6">
          <section aria-labelledby="who-are-we-heading" className="schematic-card rounded-xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#00979D]/10 text-[#007A7F] border border-[#00979D]/30">
                  <Cpu className="w-4 h-4" aria-hidden="true" />
                </span>
                <h2
                  id="who-are-we-heading"
                  className="text-lg sm:text-xl font-bold tracking-tight text-slate-900"
                >
                  Who are we?
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums">01</span>
            </div>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              We are a small society, established in 2026, at Richard Huish College. We focus on
              electronic engineering, and are learning together to apply our knowledge onto
              collaborative projects.
            </p>
          </section>

          <section aria-labelledby="why-join-heading" className="schematic-card rounded-xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#E47128]/10 text-[#C25714] border border-[#E47128]/30">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
                <h2
                  id="why-join-heading"
                  className="text-lg sm:text-xl font-bold tracking-tight text-slate-900"
                >
                  Why join?
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums">02</span>
            </div>
            <p className="text-[15px] sm:text-base leading-relaxed text-slate-700">
              Not only is it a useful and fun learning experience, but it looks impressive on
              personal statements, CVs, etc!
            </p>
          </section>

          <section aria-labelledby="important-links-heading" className="schematic-card rounded-xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2
                id="important-links-heading"
                className="text-lg sm:text-xl font-bold tracking-tight text-slate-900"
              >
                Important Links
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">03</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {IMPORTANT_LINKS.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="schematic-tile group rounded-lg px-4 py-3.5 flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00979D]"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-[15px] text-slate-900 group-hover:text-[#007A7F] transition-colors truncate">
                      {link.title}
                    </div>
                    <div className="font-mono text-xs text-slate-500 truncate mt-0.5">
                      {link.domain}
                    </div>
                  </div>
                  <ExternalLink
                    className="w-4 h-4 shrink-0 text-slate-500 group-hover:text-[#00979D] transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </section>

          <section aria-label="Join the society" className="pt-2">
            <a
              href={CONTACT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="schematic-cta w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#007A7F] hover:bg-[#00696E] text-white font-bold text-base sm:text-lg border border-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              <span>Contact Us / Join the Society</span>
              <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </a>
          </section>

          <section
            aria-label="Affiliated logos"
            className="schematic-card rounded-xl px-6 py-5 flex flex-wrap items-center justify-center gap-6 sm:gap-7"
          >
            <img
              src="/assets/aistudio/image_33cbd29e.png"
              alt="Richard Huish College logo"
              referrerPolicy="no-referrer"
              className="h-11 sm:h-12 w-auto object-contain select-none"
            />
            <img
              src="/assets/aistudio/image_106c245b.png"
              alt="Huish mark"
              referrerPolicy="no-referrer"
              className="h-11 w-11 sm:h-12 sm:w-12 object-contain select-none"
            />
            <img
              src="/assets/aistudio/image_cf7775f9.png"
              alt="Arduino emblem"
              referrerPolicy="no-referrer"
              className="h-11 w-11 sm:h-12 sm:w-12 object-contain select-none"
            />
            <img
              src="/assets/aistudio/image_1cf0eb9c.png"
              alt="GitHub logo"
              referrerPolicy="no-referrer"
              className="h-11 w-11 sm:h-12 sm:w-12 object-contain select-none"
            />
            <img
              src="/assets/aistudio/image_d879a512.png"
              alt="TinkerCAD logo"
              referrerPolicy="no-referrer"
              className="h-11 w-11 sm:h-12 sm:w-12 object-contain select-none"
            />
            <img
              src="/assets/aistudio/image_dcbdf758.png"
              alt="Wokwi logo"
              referrerPolicy="no-referrer"
              className="h-11 w-11 sm:h-12 sm:w-12 object-contain select-none"
            />
          </section>
        </div>
      </main>

      <footer className="relative z-10 w-full max-w-[520px] xl:max-w-[560px] mx-auto px-5 sm:px-8 pb-6 text-center">
        <p className="font-mono text-xs text-slate-500">
          Huish Engineering Society · Room M3 · Richard Huish College
        </p>
      </footer>
    </div>
  );
}
