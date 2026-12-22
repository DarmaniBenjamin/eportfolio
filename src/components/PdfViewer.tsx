import { useEffect, useRef, useState } from 'react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { loadPdfjs } from './PdfThumb.tsx'

type Doc = { src: string; title: string }

/** Opens a document in a full-screen viewer on the page. */
export function openPdf(src: string, title: string) {
  window.dispatchEvent(new CustomEvent<Doc>('open-pdf', { detail: { src, title } }))
}

/** Full-screen document viewer: every page rendered on the site, with download and close. */
export default function PdfViewer() {
  const [doc, setDoc] = useState<Doc | null>(null)
  const [shown, setShown] = useState(false)
  const [pages, setPages] = useState(0)
  const [failed, setFailed] = useState(false)
  const body = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const open = (e: Event) => {
      setDoc((e as CustomEvent<Doc>).detail)
      setPages(0)
      setFailed(false)
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)))
    }
    addEventListener('open-pdf', open)
    return () => removeEventListener('open-pdf', open)
  }, [])

  const close = () => {
    setShown(false)
    setTimeout(() => setDoc(null), 350)
  }

  useEffect(() => {
    if (!doc) return
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; removeEventListener('keydown', onKey) }
  }, [doc])

  useEffect(() => {
    const host = body.current
    if (!doc || !host) return
    let cancelled = false
    let pdf: PDFDocumentProxy | undefined
    host.replaceChildren()
    const render = async () => {
      const pdfjs = await loadPdfjs()
      pdf = await pdfjs.getDocument(doc.src).promise
      if (cancelled) return
      setPages(pdf.numPages)
      const width = Math.min(host.clientWidth, 920)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      for (let n = 1; n <= pdf.numPages && !cancelled; n++) {
        const page = await pdf.getPage(n)
        const vp = page.getViewport({ scale: (width / page.getViewport({ scale: 1 }).width) * dpr })
        const c = document.createElement('canvas')
        c.width = vp.width
        c.height = vp.height
        c.style.width = `${width}px`
        c.className = 'pdf-page mx-auto mb-5 block max-w-full rounded-lg bg-white shadow-[0_20px_60px_-20px_#000]'
        c.setAttribute('role', 'img')
        c.setAttribute('aria-label', `${doc.title}, page ${n}`)
        host.append(c)
        await page.render({ canvasContext: c.getContext('2d')!, viewport: vp }).promise
      }
    }
    render().catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true; pdf?.destroy() }
  }, [doc])

  if (!doc) return null
  return (
    <div role="dialog" aria-modal="true" aria-label={doc.title} data-lenis-prevent
      className={`fixed inset-0 z-[95] flex flex-col bg-bg/80 backdrop-blur-xl transition-opacity duration-300 ${shown ? 'opacity-100' : 'opacity-0'}`}
      onClick={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className={`flex items-center gap-3 border-b border-white/10 px-[max(4vw,14px)] py-3 transition-transform duration-500 ${shown ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{doc.title}</p>
          <p className="font-mono text-xs text-soft">{failed ? 'Could not load this document' : pages ? `${pages} page${pages > 1 ? 's' : ''}` : 'Loading…'}</p>
        </div>
        <a href={doc.src} download className="hidden min-h-11 items-center rounded-full border border-white/15 px-4 text-sm font-semibold no-underline hover:border-pink/60 hover:text-pink sm:inline-flex">Download</a>
        <a href={doc.src} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm font-semibold no-underline hover:border-pink/60 hover:text-pink">New tab ↗</a>
        <button ref={closeBtn} type="button" onClick={close} aria-label="Close"
          className="grid size-11 place-items-center rounded-full bg-white text-xl font-bold text-bg transition hover:rotate-90">×</button>
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain px-[max(4vw,14px)] py-6" onClick={(e) => { if (e.target === e.currentTarget) close() }}>
        <div ref={body} className={`mx-auto w-full max-w-[920px] transition-all duration-500 ${shown ? 'translate-y-0 scale-100' : 'translate-y-6 scale-[.98]'}`} />
        {!pages && !failed && <div className="mx-auto mt-24 size-10 animate-spin rounded-full border-2 border-white/15 border-t-pink" />}
        {failed && <p className="mx-auto mt-24 text-center text-soft">This document isn't available yet.</p>}
      </div>
    </div>
  )
}
