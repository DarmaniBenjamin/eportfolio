import { useEffect, useState } from 'react'

const links = [
  ['#introduction', 'Introduction'],
  ['#evidence', 'Evidence of learning'],
  ['#future', 'Future goals'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 20)
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${scrolled || open ? 'border-white/[0.06] bg-bg/70 backdrop-blur-xl' : 'border-transparent bg-transparent'}`}>
      <div className="mx-auto flex max-w-[1240px] items-center gap-2 px-[max(5vw,16px)] py-2">
        <a href="#top" className="mr-auto whitespace-nowrap py-2 font-sans text-[17px] font-bold no-underline">
          <span className="font-mono text-pink">&gt;_</span> Darmani Benjamin
        </a>
        <div className="hidden gap-1 md:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="rounded-lg px-3 py-2.5 text-[15px] font-semibold text-soft no-underline transition-colors hover:bg-white/5 hover:text-ink">{label}</a>
          ))}
        </div>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
          </span>
        </button>
      </div>
      <div id="mobile-menu" className={`grid overflow-hidden transition-[grid-template-rows] duration-400 md:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0">
          <div className="flex flex-col px-[max(5vw,16px)] pb-4">
            {links.map(([href, label], i) => (
              <a key={href} href={href} onClick={() => setOpen(false)}
                className="border-t border-line py-3.5 font-display text-xl font-bold uppercase no-underline">
                <span className="mr-3 font-mono text-xs text-pink">0{i + 1}</span>{label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
