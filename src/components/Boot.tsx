import { useEffect, useState } from 'react'

const lines = [
  '> establishing connection to darmani.benjamin',
  '> loading module_01 [time · teamwork · money]',
  '> loading module_02 [swot · mentorship · feedback]',
  '> loading module_03 [resume · linkedin · interviews]',
  '> route to next_hop found',
]

/** Short boot sequence that splits open to reveal the site. Click or press a key to skip. */
export default function Boot({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0)
  const [shown, setShown] = useState(0)
  const [phase, setPhase] = useState<'run' | 'open' | 'gone'>('run')

  useEffect(() => {
    document.body.classList.add('booting')
    const t0 = performance.now()
    const total = 1900
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / total)
      setPct(Math.round(p * 100))
      setShown(Math.min(lines.length, Math.floor(p * (lines.length + 0.6))))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setPhase((s) => (s === 'run' ? 'open' : s))
    }
    raf = requestAnimationFrame(tick)
    const skip = () => setPhase((s) => (s === 'run' ? 'open' : s))
    addEventListener('pointerdown', skip)
    addEventListener('keydown', skip)
    return () => { cancelAnimationFrame(raf); removeEventListener('pointerdown', skip); removeEventListener('keydown', skip) }
  }, [])

  useEffect(() => {
    if (phase !== 'open') return
    document.body.classList.remove('booting')
    onDone()
    const t = setTimeout(() => setPhase('gone'), 1100)
    return () => clearTimeout(t)
  }, [phase, onDone])

  return (
    <div className={`boot ${phase === 'open' ? 'open' : ''} ${phase === 'gone' ? 'gone' : ''}`} aria-hidden="true">
      <div className="half t" />
      <div className="half b" />
      <div className="content absolute inset-0 grid place-items-center px-6">
        <div className="w-full max-w-xl font-mono text-[13px] leading-7 text-soft sm:text-sm">
          {lines.slice(0, shown).map((l, i) => (
            <div key={l} className={i === shown - 1 ? 'text-ink' : ''}>{l}{i === lines.length - 1 ? <span className="text-pink"> ✓</span> : ''}</div>
          ))}
          <div className="mt-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-line">
              <div className="holo-bg h-px shadow-[0_0_12px_#f0abfc]" style={{ width: `${pct}%` }} />
            </div>
            <span className="w-12 text-right text-ink">{pct}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
