import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ElementType, MouseEvent, ReactNode } from 'react'

type Vars = CSSProperties & Record<`--${string}`, string | number>

/** Fires once when the element scrolls into view. */
export function useInView<T extends Element = HTMLElement>(
  options: IntersectionObserverInit = { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
) {
  const ref = useRef<T>(null)
  const opts = useRef(options)
  const [inView, setInView] = useState(() => !('IntersectionObserver' in window))
  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect() }
    }, opts.current)
    io.observe(el)
    return () => io.disconnect()
  }, [inView])
  return [ref, inView] as const
}

/** Runs a callback on every animation frame while scrolling. */
export function useScroll(cb: () => void) {
  const fn = useRef(cb)
  useEffect(() => { fn.current = cb })
  useEffect(() => {
    let raf = 0
    const run = () => { raf = 0; fn.current() }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    const now = () => { cancelAnimationFrame(raf); run() }
    addEventListener('scroll', on, { passive: true })
    addEventListener('lenisscroll', now)
    addEventListener('resize', on)
    run()
    return () => { removeEventListener('scroll', on); removeEventListener('lenisscroll', now); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
}

type RevealProps = { as?: ElementType; className?: string; delay?: number; from?: 'up' | 'left' | 'right' | 'zoom'; children: ReactNode; id?: string }

/** Slides, blurs and fades its children into place. */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, from = 'up', children, id }: RevealProps) {
  const [ref, inView] = useInView()
  return (
    <Tag ref={ref} id={id} className={`rv ${from} ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  )
}

type CharsProps = { as?: ElementType; text: string; className?: string; delay?: number; start?: boolean; id?: string; charClass?: string }

/** Heading whose letters flip up one by one. */
export function SplitChars({ as: Tag = 'h2', text, className = '', delay = 0, start, id, charClass = '' }: CharsProps) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const on = start ?? inView
  let k = 0
  return (
    <Tag ref={ref} id={id} className={`chars ${on ? 'on' : ''} ${className}`} aria-label={text}>
      {text.split(' ').map((word, wi, all) => (
        <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap">
          {[...word].map((c) => (
            <span key={k} className={`ch ${charClass}`} style={{ '--i': k++, '--d': `${delay}ms` } as Vars}>{c}</span>
          ))}
          {wi < all.length - 1 ? '\u00a0' : ''}
        </span>
      ))}
    </Tag>
  )
}

/** Paragraph whose words blur into focus when it appears. */
export function BlurText({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  const [ref, inView] = useInView<HTMLParagraphElement>({ threshold: 0.1 })
  const words = text.split(/\s+/)
  // long paragraphs rise in as one block: hundreds of separately animated words make scrolling stutter
  if (words.length > 40) return <p ref={ref} className={`bt ${inView ? 'on' : ''} ${className}`} style={{ '--d': `${delay}ms` } as Vars}>{text}</p>
  const step = Math.max(4, Math.min(14, 900 / words.length))
  return (
    <p ref={ref} className={`${inView ? 'on' : ''} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="bw" style={{ '--i': i * (step / 14), '--d': `${delay}ms` } as Vars}>{w}</span>{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  )
}

/** Big statement whose words light up as you scroll past it. */
export function Scrub({ text, hot = [], className = '' }: { text: string; hot?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = text.split(/\s+/)
  const lit = useRef(-1)
  useScroll(() => {
    const el = ref.current
    if (!el) return
    const b = el.getBoundingClientRect()
    const q = Math.min(1, Math.max(0, (innerHeight * 0.85 - b.top) / (innerHeight * 0.45 + b.height * 0.5)))
    const n = Math.round(q * words.length)
    if (n === lit.current) return
    lit.current = n
    // light words directly, without re-rendering the paragraph
    el.querySelectorAll('.w').forEach((w, i) => w.classList.toggle('lit', i < n))
  })
  return (
    <p ref={ref} className={`scrub ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className={`w ${hot.includes(w.replace(/[^\w']/g, '')) ? 'hot' : ''}`}>{w}</span>{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  )
}

/** Mono label that unscrambles itself when it appears. */
export function Decode({ text, className = '' }: { text: string; className?: string }) {
  const [ref, inView] = useInView<HTMLParagraphElement>()
  const [shown, setShown] = useState(text.replace(/\S/g, '_'))
  useEffect(() => {
    if (!inView) return
    const glyph = '!<>-_\\/[]{}=+*^?#01'
    let f = 0
    let raf = 0
    const run = () => {
      f++
      setShown(text.split('').map((c, i) => (c === ' ' || i < f * 0.9 ? c : glyph[(Math.random() * glyph.length) | 0])).join(''))
      if (f * 0.9 < text.length) raf = requestAnimationFrame(run)
      else setShown(text)
    }
    run()
    return () => cancelAnimationFrame(raf)
  }, [inView, text])
  return <p ref={ref} className={className} aria-label={text}><span aria-hidden="true">{shown}</span></p>
}

/** Number that counts up when it scrolls into view. */
export function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const [ref, inView] = useInView()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf = 0
    const t0 = performance.now()
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600)
      setN(value * (1 - (1 - p) ** 4))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  return <b ref={ref}>{n.toFixed(decimals)}{suffix}</b>
}

/** Holographic bar along the top showing how far you have scrolled. */
export function ScrollBar() {
  const ref = useRef<HTMLDivElement>(null)
  useScroll(() => {
    const max = document.documentElement.scrollHeight - innerHeight
    if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
  })
  return <div ref={ref} className="holo-bg fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 shadow-[0_0_14px_#f0abfc]" />
}

/** Custom cursor: a dot plus a ring that trails it and grows over links (mouse only). */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    document.body.classList.add('has-cursor')
    let x = -100, y = -100, rx = x, ry = y, big = false, raf = 0
    const loop = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px) scale(${big ? 1.9 : 1})`
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(loop) : 0
    }
    const move = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      big = !!(e.target as Element).closest?.('a, button, summary, .glow')
      if (!raf) raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move, { passive: true })
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); document.body.classList.remove('has-cursor') }
  }, [])
  return (
    <>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90] -ml-1 -mt-1 hidden size-2 rounded-full bg-white mix-blend-difference [@media(pointer:fine)]:block" />
      <div ref={ring} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[89] -ml-5 -mt-5 hidden size-10 rounded-full border border-pink/70 [@media(pointer:fine)]:block" />
    </>
  )
}

/** Feeds the mouse position to whichever glowing card is under it, for the border light. */
export function useGlow() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.('.glow') as HTMLElement | null
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])
}

/** 3D tilt toward the mouse. */
export function tilt(e: MouseEvent<HTMLElement>, max = 10) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width - 0.5
  const py = (e.clientY - r.top) / r.height - 0.5
  el.style.transform = `perspective(800px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateZ(10px)`
}

export function untilt(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform = ''
}

/** Types a line like a terminal. */
export function Typing({ text, start = true, delay = 300 }: { text: string; start?: boolean; delay?: number }) {
  const [shown, setShown] = useState('')
  useEffect(() => {
    if (!start) return
    let i = 0
    let t = 0
    const tick = () => {
      setShown(text.slice(0, ++i))
      if (i < text.length) t = window.setTimeout(tick, i < 9 ? 80 : 32)
    }
    t = window.setTimeout(tick, delay)
    return () => clearTimeout(t)
  }, [text, start, delay])
  return <span>{shown}</span>
}
