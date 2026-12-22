import { useRef, useState } from 'react'
import { LINKEDIN, artifacts, asset, letter, timeline } from '../data.tsx'
import type { Artifact as ArtifactData } from '../data.tsx'
import PdfThumb from './PdfThumb.tsx'
import { openPdf } from './PdfViewer.tsx'
import { BlurText, CountUp, Decode, Reveal, Scrub, SplitChars, tilt, untilt, useInView, useScroll } from './motion.tsx'

const band = 'px-[max(5vw,16px)] py-[clamp(64px,9vw,140px)]'
const wrap = 'mx-auto max-w-[1240px]'
const card = 'glow rounded-3xl border border-white/[0.06] bg-panel/90'

function SectionHead({ n, label, title }: { n: string; label: string; title: string }) {
  return (
    <div className={`${band} !pb-0`}>
      <div className={wrap}>
        <div className="flex items-center gap-4 font-mono text-sm text-soft">
          <span className="holo font-bold">{n}</span>
          <span className="h-px w-12 bg-line" />
          <Decode text={label} />
        </div>
        <SplitChars text={title} className="mt-5 max-w-[16ch] font-display text-[clamp(32px,5.4vw,76px)] font-bold leading-[1.02] tracking-[-0.035em]" />
      </div>
    </div>
  )
}

export function Toc() {
  const cards = [
    { n: '01', href: '#introduction', title: 'Introduction', cap: 'Connecting the Dots: Where My Journey Began', items: [['#purpose', 'Introduction and purpose'], ['#letter', 'Letter to Self']] },
    { n: '02', href: '#evidence', title: 'Evidence of Learning', cap: 'Building the Network: Evidence of My Growth', items: artifacts.map((a) => [`#${a.id}`, a.title]) },
    { n: '03', href: '#future', title: 'Future Goals and Reflections', cap: "Next Hop: Where I'm Headed", items: [['#journey', 'My next hops'], ['#goals', 'My goals'], ['#guide', 'How this programme will guide me'], ['#improve', 'Areas for continued growth']] },
  ]
  return (
    <section id="toc" className={band} aria-labelledby="toc-h">
      <div className={wrap}>
        <div className="mb-10 flex items-end justify-between gap-6">
          <SplitChars id="toc-h" text="Table of contents" className="font-display text-[clamp(28px,3.6vw,48px)] font-bold tracking-[-0.03em]" />
          <span className="hidden font-mono text-sm text-soft sm:block">3 sections · 11 work samples</span>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal as="li" key={c.href} delay={i * 120} className={`${card} p-6`}>
              <a href={c.href} className="group block no-underline">
                <span className="font-mono text-sm text-pink">{c.n}</span>
                <h3 className="mt-2 text-xl font-bold leading-tight group-hover:text-pink">Section {['One', 'Two', 'Three'][i]}: {c.title}</h3>
                <p className="mt-1 text-sm text-soft">{c.cap}</p>
              </a>
              <ol className="mt-4">
                {c.items.map(([h, t]) => (
                  <li key={h} className="border-t border-white/[0.06]">
                    <a href={h} className="flex items-center justify-between gap-3 py-2 text-[15px] text-soft no-underline transition-colors hover:text-ink">
                      {t}<span className="text-pink opacity-0 transition-opacity [a:hover>&]:opacity-100">→</span>
                    </a>
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Intro() {
  return (
    <section id="introduction">
      <SectionHead n="01" label="Section One: Introduction" title="Connecting the Dots: Where My Journey Began" />
      <div id="purpose" className={band}>
        <div className={`${wrap} grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]`}>
          <Reveal><h3 className="font-mono text-sm uppercase tracking-[0.2em] text-pink">Introduction and purpose</h3></Reveal>
          <div className="space-y-6 text-lg text-soft sm:text-xl">
            <BlurText className="text-ink" text="This ePortfolio brings together the work I completed during the OECS Learner Support Programme with The University of the West Indies Global Campus. It has two purposes. First, it is a record of my learning: the plans, documents and practice sessions that show how my skills grew from Module 1 to Module 3. Second, it is a professional resource I can share with future employers and colleagues to show not only my technical ability, but also how I plan, communicate, work with others and reflect on my own progress." />
            <BlurText text="The portfolio is organised in three sections. Section One introduces me and my learning journey through a Letter to Self. Section Two presents eleven work samples, including all three mandatory assignments, each with a description and a reflection on what I learned. Section Three looks forward to my personal and professional goals and how this programme will guide them." />
          </div>
        </div>
      </div>
      <div id="letter" className={`${band} !pt-0`}>
        <div className={`${wrap} grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]`}>
          <Reveal><h3 className="font-mono text-sm uppercase tracking-[0.2em] text-pink md:sticky md:top-28">Letter to Self</h3></Reveal>
          <Reveal from="zoom" className={`${card} p-[clamp(24px,4vw,56px)]`}>
            <div className="space-y-5 text-[17px] text-ink/90 sm:text-lg">
              <p className="font-display text-2xl font-bold">Dear Darmani,</p>
              {letter.map((p, i) => <BlurText key={i} text={p} />)}
              <p className="pt-2 font-bold">From,<br /><span className="holo font-display text-2xl">Darmani</span></p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Statement() {
  return (
    <section className="px-[max(5vw,16px)] py-[clamp(100px,18vw,240px)]" aria-label="A line from my Letter to Self">
      <div className={wrap}>
        <Scrub text="Confidence isn't something you either have or don't. You build it, one repetition at a time."
          hot={['Confidence', 'repetition']}
          className="m-0 max-w-[20ch] font-display text-[clamp(30px,5vw,72px)] font-bold leading-[1.12] tracking-[-0.03em]" />
        <Reveal as="p" className="mt-8 font-mono text-[13px] uppercase tracking-[0.2em] text-soft">— From my Letter to Self</Reveal>
      </div>
    </section>
  )
}

function Btn({ href, label, primary, title }: { href: string; label: string; primary?: boolean; title?: string }) {
  const external = href.startsWith('http')
  const pdf = href.endsWith('.pdf')
  return (
    <a href={external ? href : asset(href)} target="_blank" rel="noopener"
      onClick={pdf ? (e) => { e.preventDefault(); openPdf(asset(href), title ?? label) } : undefined}
      className={`group inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2 text-[15px] font-semibold no-underline transition duration-300 hover:-translate-y-0.5 ${primary
        ? 'border-transparent bg-white text-bg hover:shadow-[0_10px_40px_-8px_#f0abfc]'
        : 'border-white/15 text-ink hover:border-pink/60 hover:text-pink'}`}>
      {label}<span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
    </a>
  )
}

function Artifact({ a, index }: { a: ArtifactData; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.08 })
  const h4 = 'mt-6 mb-2 font-mono text-xs uppercase tracking-[0.2em] text-pink'
  return (
    <article ref={ref} id={a.id}
      className={`art rv ${index % 2 ? 'right' : 'left'} ${inView ? 'in' : ''} ${card} relative grid gap-[clamp(24px,3vw,48px)] p-[clamp(20px,3vw,40px)] md:grid-cols-[minmax(0,280px)_minmax(0,1fr)]`}>
      <span aria-hidden="true" className="outline-num pointer-events-none absolute right-[clamp(16px,3vw,40px)] top-[clamp(14px,2.5vw,32px)] select-none font-display text-[52px] font-extrabold leading-none sm:text-[clamp(56px,8vw,110px)]">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className={`grid content-start gap-3 ${a.images.length > 1 ? 'max-md:grid-cols-2' : 'max-md:max-w-[260px]'}`}>
        {a.images.map(([src, alt, wide, page]) => (
          <div key={src} onMouseMove={(e) => tilt(e, 14)} onMouseLeave={untilt}
            role={src.endsWith('.pdf') ? 'button' : undefined} tabIndex={src.endsWith('.pdf') ? 0 : undefined}
            onClick={src.endsWith('.pdf') ? () => openPdf(asset(src), a.title) : undefined}
            onKeyDown={src.endsWith('.pdf') ? (e) => { if (e.key === 'Enter') openPdf(asset(src), a.title) } : undefined}
            className={`thumb-box group/t relative overflow-hidden rounded-xl bg-white ${src.endsWith('.pdf') ? 'cursor-pointer' : ''} ${wide ? 'aspect-[4/3]' : 'aspect-[8.5/11]'}`}>
            {src.endsWith('.pdf')
              ? <PdfThumb src={asset(src)} page={page} alt={alt} />
              : <img src={asset(src)} alt={alt} loading="lazy" className="thumb h-full w-full object-cover object-top" />}
            {src.endsWith('.pdf') && (
              <span className="pointer-events-none absolute inset-x-3 bottom-3 rounded-full bg-bg/85 py-1.5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover/t:opacity-100 max-md:opacity-100">View ↗</span>
            )}
          </div>
        ))}
      </div>
      <div className="min-w-0">
        <p className="pr-20 font-mono text-[13px] text-soft">{a.tag}</p>
        <h3 className="mt-2 pr-16 text-[clamp(22px,2.6vw,32px)] font-bold leading-tight tracking-tight sm:pr-28">{a.title}</h3>
        <h4 className={h4}>Description</h4>
        <BlurText className="text-soft" text={a.description} />
        {a.details && (
          <details className="mt-4 rounded-2xl border border-white/10 bg-black/30 px-5 open:pb-4 [&_li]:mb-1 [&_li]:text-[15.5px] [&_p]:mb-3 [&_p]:text-[15.5px] [&_p]:text-soft [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-soft">
            <summary className="flex min-h-12 cursor-pointer items-center font-semibold">{a.details.summary}</summary>
            {a.details.body}
          </details>
        )}
        {a.scores && (
          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {a.scores.map((s) => (
              <div key={s.label} className={`rounded-2xl border p-3 text-xs sm:p-4 sm:text-sm [&_b]:block [&_b]:font-display [&_b]:text-[clamp(22px,3vw,36px)] [&_b]:leading-tight ${s.hi ? 'holo-bg border-transparent text-bg [&_b]:text-bg' : 'border-white/10 text-soft [&_b]:text-ink'}`}>
                <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />{s.label}
              </div>
            ))}
          </div>
        )}
        <h4 className={h4}>Reflection</h4>
        <BlurText className="text-ink/90" text={a.reflection} />
        {a.links && (
          <div className="mt-6 flex flex-wrap gap-2">
            {a.links.map(([href, label, primary]) => <Btn key={href} href={href} label={label} primary={primary} title={a.links!.length > 1 ? `${a.title}: ${label}` : a.title} />)}
          </div>
        )}
      </div>
    </article>
  )
}

export function Evidence() {
  return (
    <section id="evidence">
      <SectionHead n="02" label="Section Two: Evidence of Learning" title="Building the Network: Evidence of My Growth" />
      <div className={band}>
        <div className={wrap}>
          <BlurText className="mb-[clamp(40px,6vw,80px)] max-w-[44ch] text-[clamp(18px,2vw,24px)] leading-normal text-soft"
            text="Eleven work samples from all three modules, including the three mandatory assignments. Each one has a short description and a reflection on why it matters, what I learned and how it helped me grow." />
          <div className="grid gap-[clamp(20px,3vw,36px)]">
            {artifacts.map((a, i) => <Artifact key={a.id} a={a} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Pinned section: scrolling down moves the milestones sideways, with a packet travelling the route. */
function Journey() {
  const outer = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  const steps = timeline.length * 4
  useScroll(() => {
    const o = outer.current, t = track.current
    if (!o || !t) return
    const r = o.getBoundingClientRect()
    const total = o.offsetHeight - innerHeight
    const q = Math.min(1, Math.max(0, -r.top / Math.max(1, total)))
    t.style.transform = `translate3d(${-q * (t.scrollWidth - innerWidth)}px,0,0)`
    setP(Math.round(q * steps) / steps)
  })
  const stops = [...timeline]
  return (
    <div id="journey" ref={outer} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="px-[max(5vw,16px)]">
          <div className={`${wrap} flex items-center justify-between font-mono text-sm text-soft`}>
            <span>My next hops</span>
            <span><span className="text-ink">{String(Math.min(stops.length, Math.floor(p * stops.length) + 1)).padStart(2, '0')}</span> / {String(stops.length).padStart(2, '0')}</span>
          </div>
        </div>
        <div ref={track} className="mt-10 flex w-max gap-[14vw] pl-[max(5vw,16px)] pr-[30vw] will-change-transform sm:gap-[6vw]">
          {stops.map(([when, what], i) => {
            const lit = p >= i / stops.length - 0.05
            return (
              <div key={when} className="w-[76vw] max-w-[620px] sm:w-[56vw]">
                <div className="relative mb-8 h-px bg-line">
                  <div className="holo-bg absolute inset-y-0 left-0 shadow-[0_0_12px_#f0abfc] transition-[width] duration-700" style={{ width: lit ? '100%' : '0%' }} />
                  <span className={`absolute -top-[7px] left-0 size-[15px] rounded-full border-2 transition-all duration-500 ${lit ? 'border-white bg-pink shadow-[0_0_20px_#f0abfc]' : 'border-dim bg-bg'}`} />
                </div>
                <p className="font-mono text-sm text-pink">0{i + 1}</p>
                <h3 className={`mt-2 font-display text-[clamp(30px,6vw,88px)] font-bold leading-[1.05] tracking-[-0.04em] transition-colors duration-500 ${lit ? 'text-ink' : 'text-dim'}`}>{when}</h3>
                <p className={`mt-5 max-w-[30ch] text-lg transition-colors duration-500 sm:text-2xl ${lit ? 'text-soft' : 'text-dim'}`}>{what}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function Future() {
  const h3 = 'mb-4 text-2xl font-bold leading-tight tracking-tight'
  const list = 'space-y-3 text-soft [&_b]:text-ink [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.7em] [&_li]:before:size-1.5 [&_li]:before:rounded-full [&_li]:before:bg-pink'
  return (
    <section id="future">
      <SectionHead n="03" label="Section Three: Future Goals and Reflections" title="Next Hop: Where I'm Headed" />
      <Journey />
      <div className={`${band} !pt-0`}>
        <div className={`${wrap} grid gap-5 lg:grid-cols-3`}>
          <Reveal id="goals" className={`${card} p-7`}>
            <div className="space-y-4 text-soft [&_b]:text-ink">
              <h3 className={`${h3} text-ink`}>My goals</h3>
              <p><b>Professional.</b> My goals have grown since I wrote my first plans in this programme. My main goal now is to pass the CCNA before February 2027, which will give formal proof of the routing and switching skills I practise in my lab but rarely use at work. Next, I aim to pass the CCNP ENCOR exam before its 30 May 2027 deadline, taking my networking to the professional level. After that, I will earn CompTIA Security+ as my entry point into cybersecurity, and a Red Hat Enterprise Linux certification to strengthen my server skills. Longer term, I want to grow into a role where I design and protect networks, not only support them, whether in the Caribbean or abroad.</p>
              <p><b>Personal.</b> I want to keep building my confidence in speaking, until presenting to a group feels as natural as fixing a network. One day, I would also like to mentor someone starting out in IT, the way this programme paired me with a mentor.</p>
            </div>
          </Reveal>
          <Reveal id="guide" delay={120} className={`${card} p-7`}>
            <h3 className={h3}>How this programme will guide me</h3>
            <ul className={list}>
              <li><b>SMART planning</b> will structure every certification I take on, with checkpoints instead of vague intentions.</li>
              <li><b>STAR</b> will shape how I prepare for real interviews: complete stories, specific actions and measurable results.</li>
              <li><b>SBI and CLEAR</b> give me a way to handle feedback and difficult conversations with clients and colleagues calmly.</li>
              <li><b>Budgeting and an emergency fund</b> will support my next career moves without unnecessary financial stress.</li>
              <li><b>Tailoring</b> my resume and LinkedIn for each opportunity, instead of sending one version everywhere.</li>
            </ul>
          </Reveal>
          <Reveal id="improve" delay={240} className={`${card} p-7`}>
            <h3 className={h3}>Areas for continued growth</h3>
            <ul className={list}>
              <li><b>Public speaking.</b> I have improved, but I still need regular practice presenting to groups.</li>
              <li><b>Telling complete stories.</b> My interview report showed I sometimes give only the corrected part after feedback. I will practise full retellings.</li>
              <li><b>"I" versus "we".</b> I need to make my own contribution clear when describing team work.</li>
              <li><b>Protecting my time.</b> With unpredictable workdays and two exams within five months, I will keep using flexible study blocks so my goals stay on track.</li>
            </ul>
            <p className="mt-5 text-soft">My growth is not finished, and that is the point. Each module showed me that practice, feedback and reflection work, and I plan to keep using all three.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Outro() {
  return (
    <section className="relative overflow-hidden px-[max(5vw,16px)] py-[clamp(100px,16vw,220px)] text-center">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-soft">Thank you for visiting</p>
      <SplitChars text="Next hop →" charClass="holo" className="mt-6 font-display text-[clamp(40px,10vw,160px)] font-extrabold uppercase leading-none tracking-[-0.05em]" />
      <Reveal className="mt-10 flex justify-center">
        <Btn href={LINKEDIN} label="Connect with me on LinkedIn" primary />
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="relative z-[1] border-t border-line px-[max(5vw,16px)] py-6 text-sm text-soft">
      <div className={`${wrap} flex flex-wrap justify-between gap-3`}>
        <span>Darmani Benjamin · Capstone ePortfolio</span>
        <span>OECS Learner Support Programme · The University of the West Indies Global Campus · December 2026</span>
      </div>
    </footer>
  )
}
