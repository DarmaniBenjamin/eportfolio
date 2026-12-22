import { useCallback, useEffect, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import Boot from './components/Boot.tsx'
import PdfViewer from './components/PdfViewer.tsx'
import Nav from './components/Nav.tsx'
import Hero from './components/Hero.tsx'
import { Evidence, Footer, Future, Intro, Outro, Statement, Toc } from './components/Sections.tsx'
import { Cursor, ScrollBar, useGlow } from './components/motion.tsx'

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  useGlow()
  // smooth, gliding scroll for mouse wheels and trackpads (phones keep native touch scrolling)
  useEffect(() => {
    if (!ready) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.075, anchors: true, allowNestedScroll: true, smoothKeyboard: true, respectReducedMotion: false })
    // while the page glides fast, cards sliding under the mouse skip their hover effects
    const root = document.documentElement
    let t = 0
    lenis.on('scroll', () => {
      // update scroll effects in the same frame the page moves (no one-frame lag)
      dispatchEvent(new Event('lenisscroll'))
      const fast = Math.abs(lenis.velocity) > 1.5
      root.classList.toggle('gliding', fast)
      clearTimeout(t)
      if (fast) t = window.setTimeout(() => root.classList.remove('gliding'), 120)
    })
    return () => { clearTimeout(t); root.classList.remove('gliding'); lenis.destroy() }
  }, [ready])
  return (
    <>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="grain" aria-hidden="true" />
      <Boot onDone={done} />
      <Cursor />
      <ScrollBar />
      <Nav />
      <main className="relative z-[1]">
        <Hero ready={ready} />
        <Toc />
        <Intro />
        <Statement />
        <Evidence />
        <Future />
        <Outro />
      </main>
      <Footer />
      <PdfViewer />
    </>
  )
}
