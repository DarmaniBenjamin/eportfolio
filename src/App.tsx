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
    const lenis = new Lenis({ autoRaf: true, lerp: 0.085, anchors: true, allowNestedScroll: true, respectReducedMotion: false })
    return () => lenis.destroy()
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
