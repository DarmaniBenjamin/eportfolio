import { useEffect, useRef, useState } from 'react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

// PDF.js loads only when the first preview is needed, so the page opens fast
let pdfjsPromise: Promise<typeof import('pdfjs-dist')> | undefined
export const loadPdfjs = () => (pdfjsPromise ??= import('pdfjs-dist').then((pdfjs) => {
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl
  return pdfjs
}))

/** Draws one page of a PDF as a preview image, only once it is close to the screen. */
type Props = { src: string; page?: number; alt: string; className?: string }

export default function PdfThumb({ src, page = 1, alt, className = '' }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    let cancelled = false
    let doc: PDFDocumentProxy | undefined
    const draw = async () => {
      const pdfjs = await loadPdfjs()
      doc = await pdfjs.getDocument(src).promise
      const p = await doc.getPage(Math.min(page, doc.numPages))
      if (cancelled) return
      const base = p.getViewport({ scale: 1 })
      const scale = (560 / base.width) * Math.min(window.devicePixelRatio || 1, 2)
      const vp = p.getViewport({ scale })
      el.width = vp.width
      el.height = vp.height
      await p.render({ canvasContext: el.getContext('2d')!, viewport: vp }).promise
      if (!cancelled) setReady(true)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); draw().catch(() => {}) }
    }, { rootMargin: '600px 0px' })
    io.observe(el)
    return () => { cancelled = true; io.disconnect(); doc?.destroy() }
  }, [src, page])

  return (
    <canvas ref={canvas} role="img" aria-label={alt}
      className={`thumb block w-full bg-white transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-60'} ${className}`} />
  )
}
