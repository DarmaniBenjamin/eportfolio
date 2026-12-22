import { LINKEDIN, asset, keywords } from '../data.tsx'
import Particles from './Particles.tsx'
import { BlurText, SplitChars, Typing } from './motion.tsx'

export default function Hero({ ready }: { ready: boolean }) {
  return (
    <>
      <header id="top" className={`relative flex min-h-[100svh] items-center overflow-hidden px-[max(5vw,16px)] pb-16 pt-28 ${ready ? 'on' : ''}`}>
        <Particles className="[mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_80%)]" />
        <div className="relative mx-auto w-full max-w-[1240px]">
          <div className={`mb-6 w-fit transition-all delay-[600ms] duration-[1200ms] ease-[cubic-bezier(.2,.9,.2,1)] lg:absolute lg:right-0 lg:top-0 lg:mb-0 ${ready ? 'scale-100 opacity-100 blur-0' : 'scale-75 opacity-0 blur-md'}`}>
            <div className="animate-[float_7s_ease-in-out_infinite]">
              <div className="holo-bg rounded-full p-[3px] shadow-[0_0_60px_-10px_#f0abfc]">
                <img src={asset('assets/me.png')} alt="Darmani Benjamin"
                  className="block size-24 rounded-full border-4 border-bg object-cover sm:size-32 lg:size-[clamp(150px,15vw,230px)]" />
              </div>
            </div>
          </div>
          <p className="min-h-[1.7em] font-mono text-[13px] text-soft sm:text-[15px]" aria-hidden="true">
            <Typing text="$ whoami → network admin, lifelong learner" start={ready} delay={500} /><span className="cur" />
          </p>
          <SplitChars as="h1" text="Darmani" start={ready} delay={150}
            className="mt-4 font-display text-[clamp(44px,12vw,170px)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]" />
          <SplitChars as="p" text="Benjamin" start={ready} delay={380} charClass="holo"
            className="font-display text-[clamp(44px,12vw,170px)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]" />
          <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-end">
            {ready && (
              <BlurText delay={700} className="text-lg text-soft sm:text-xl"
                text="IT Support Technician and Network Administrator in Grenada. This is the story of how I grew, from planning my time to speaking with confidence." />
            )}
            <div className={`flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-soft transition-opacity delay-[1400ms] duration-1000 md:justify-end ${ready ? 'opacity-100' : 'opacity-0'}`}>
              <span>Capstone ePortfolio</span><span>UWI Global Campus</span>
              <a href={LINKEDIN} target="_blank" rel="noopener" className="text-ink underline decoration-pink underline-offset-4 hover:text-pink">LinkedIn ↗</a>
            </div>
          </div>
        </div>
        <a href="#toc" aria-label="Scroll down"
          className={`absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-soft transition-opacity delay-[1800ms] duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          scroll
          <span className="relative block h-10 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 h-4 animate-[drop_1.6s_ease-in-out_infinite] bg-pink" />
          </span>
        </a>
      </header>
      <div className="relative overflow-hidden border-y border-line py-4 sm:py-5" aria-hidden="true">
        <div className="marq-track flex w-max">
          {[...keywords, ...keywords].map((k, i) => (
            <span key={i} className="whitespace-nowrap pr-[0.9em] font-display text-[clamp(20px,2.6vw,32px)] font-bold uppercase">{k}</span>
          ))}
        </div>
      </div>
    </>
  )
}
