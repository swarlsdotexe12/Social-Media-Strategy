import { useEffect, useMemo, useState } from 'react'
import mermaid from 'mermaid'
import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, Camera, CheckCircle2, Clock, ClipboardList, FileText, Grid as GridIcon, Sparkles, Star } from 'lucide-react'

// Mermaid Setup
mermaid.initialize({ startOnLoad: false, theme: 'base' })

export default function App() {
  const [renderKey, setRenderKey] = useState(0)

  useEffect(() => {
    const timeout = setTimeout(() => {
      mermaid.init(undefined, document.querySelectorAll('.mermaid'))
    }, 0)
    return () => clearTimeout(timeout)
  }, [renderKey])

  // Example timing matrix (AEST; Brisbane, UTC+10)
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const slots = ['7–9 AM', '11 AM–1 PM', '5–7 PM', '8–9 PM']
  // 0 = avoid, 1 = good, 2 = best
  const levels = useMemo(
    () => ([
      [1, 1, 1, 1], // Mon
      [1, 2, 2, 1], // Tue
      [1, 2, 2, 1], // Wed
      [1, 2, 2, 1], // Thu
      [1, 1, 2, 1], // Fri
      [1, 2, 1, 0], // Sat
      [1, 1, 2, 1], // Sun
    ]),
    []
  )

  const levelClasses = (lvl) => ({
    0: 'bg-zinc-100 text-zinc-400', // avoid
    1: 'bg-zinc-200 text-zinc-700', // good
    2: 'bg-zinc-900 text-white font-semibold', // best
  }[lvl])

  const storiesFlow = `flowchart TD
    A[Capture content<br/>(iPhone, BTS, UGC)] --> B{On-brand?}
    B -- No --> R[Discard or reshoot]
    B -- Yes --> C[Add overlays: captions, stickers, CTA]
    C --> D[Tag location/products/accounts]
    D --> E{Publish now or schedule?}
    E -- Publish --> F[Post to Stories]
    E -- Schedule --> G[Queue in Meta Planner]
    F --> H{Hits benchmarks?}
    H -- Yes --> I[Save to Highlight + cover]
    H -- No --> J[Archive after 24h]
    I --> K[Log learnings]
    J --> K[Log learnings]
  `

  const gridFlow = `flowchart LR
    A[Brief: goal & pillar] --> B[Produce asset (photo/reel/carousel)]
    B --> C[Caption + hashtags + UTM]
    C --> D[QC: brand, spelling, accessibility]
    D --> E{Inside best-time window?}
    E -- Yes --> F[Schedule/Publish]
    E -- No --> G[Queue for next window]
    F --> H[Monitor 60 min: reply to comments/DMs]
    H --> I[Record metrics]
    I --> J[Iterate: timing/format/update highlights]
  `

  return (
    <div className='min-h-screen w-full bg-white text-zinc-900'>
      <div className='mx-auto max-w-6xl px-6 py-10'>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className='mb-8'>
          <div className='flex items-start justify-between gap-4'>
            <div>
              <h1 className='text-3xl md:text-4xl font-bold tracking-tight'>Instagram Strategy: Stories → Highlights • Pro Grid Publishing</h1>
              <p className='mt-2 text-zinc-600'>A simple, visual playbook you can embed in Notion. Includes flows, timing heatmap (AEST), and a ready-to-run checklist.</p>
            </div>
            <button
              onClick={() => window.print?.()}
              className='hidden md:inline-flex items-center gap-2 rounded-2xl border border-zinc-200 px-4 py-2 text-sm hover:bg-zinc-50'
            >
              <FileText className='h-4 w-4' /> Print
            </button>
          </div>
        </motion.div>

        <div className='grid md:grid-cols-3 gap-4 mb-8'>
          <Card title='Primary Goals' icon={<Star className='h-5 w-5' />}>
            <ul className='list-disc pl-4 space-y-1 text-sm'>
              <li>Grow awareness via daily Stories; keep the brand top of mind.</li>
              <li>Drive profile visits & DMs; convert via Highlights & Grid.</li>
              <li>Maintain a high-quality grid that signals authority.</li>
            </ul>
          </Card>
          <Card title='Content Pillars' icon={<GridIcon className='h-5 w-5' />}>
            <ul className='list-disc pl-4 space-y-1 text-sm'>
              <li>Education (tips, how‑tos, FAQs)</li>
              <li>Proof (testimonials, UGC, case studies)</li>
              <li>Personality (behind‑the‑scenes, founder POV)</li>
              <li>Promotions (offers, launches, events)</li>
            </ul>
          </Card>
          <Card title='Cadence' icon={<Clock className='h-5 w-5' />}>
            <ul className='list-disc pl-4 space-y-1 text-sm'>
              <li>Stories: 3–10 frames most days</li>
              <li>Highlights: curate monthly; keep 5–8 evergreen</li>
              <li>Grid: 3–5 posts/week (mix reels, carousels, statics)</li>
            </ul>
          </Card>
        </div>

        <SectionHeader icon={<Camera className='h-5 w-5' />}>Stories → Highlights (always-on engine)</SectionHeader>
        <div className='rounded-2xl border border-zinc-200 p-4 mb-8'>
          <div className='mermaid text-sm' key={`stories-${renderKey}`}>{storiesFlow}</div>
          <QuickTips items={[
            'Shoot vertical iPhone content; keep motion natural.',
            'Add burned-in captions for sound-off viewers.',
            'Sticker CTAs: DM keyword, Link, Polls; tag location & products.',
            'Save only top‑performers to Highlights; design custom covers.',
          ]} />
        </div>

        <SectionHeader icon={<BarChart3 className='h-5 w-5' />}>Grid Publishing (data‑led)</SectionHeader>
        <div className='rounded-2xl border border-zinc-200 p-4 mb-8'>
          <div className='mermaid text-sm' key={`grid-${renderKey}`}>{gridFlow}</div>
          <QuickTips items={[
            'Hook in 1s (reels) / first card (carousel); show outcome fast.',
            'Accessibility: alt text, readable fonts, high contrast.',
            'UTMs on bio/link-in-story to track conversions.',
            'First 60 minutes: reply fast; pin smart comments.',
          ]} />
        </div>

        <SectionHeader icon={<Clock className='h-5 w-5' />}>Example Timing Heatmap — AEST (Brisbane, UTC+10)</SectionHeader>
        <div className='rounded-2xl border border-zinc-200 p-4 mb-8'>
          <p className='text-sm text-zinc-600 mb-3'>Use this as a starting point. Replace with your own Instagram Insights.</p>
          <div className='overflow-auto'>
            <table className='w-full border-collapse text-sm'>
              <thead>
                <tr>
                  <th className='sticky left-0 bg-white text-left p-2 border-b border-zinc-200'>Day</th>
                  {slots.map((s) => (
                    <th key={s} className='p-2 text-left border-b border-zinc-200'>{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {days.map((d, i) => (
                  <tr key={d}>
                    <td className='sticky left-0 bg-white p-2 border-b border-zinc-100 font-medium'>{d}</td>
                    {slots.map((_, j) => (
                      <td key={`${i}-${j}`} className='p-2 border-b border-zinc-100'>
                        <div className={`rounded-xl px-3 py-2 text-center ${levelClasses(levels[i][j])}`}>
                          {levels[i][j] === 2 ? 'Best' : levels[i][j] === 1 ? 'Good' : 'Avoid'}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='flex items-center gap-2 mt-3 text-xs text-zinc-600'>
            <span className='inline-block h-3 w-6 rounded bg-zinc-900'/> Best
            <span className='inline-block h-3 w-6 rounded bg-zinc-200'/> Good
            <span className='inline-block h-3 w-6 rounded bg-zinc-100 ring-1 ring-inset ring-zinc-200'/> Avoid
          </div>
        </div>

        <SectionHeader icon={<ClipboardList className='h-5 w-5' />}>Step-by-step (weekly loop)</SectionHeader>
        <ol className='space-y-3 text-sm mb-8'>
          <li className='flex items-start gap-3'><CheckCircle2 className='h-5 w-5 mt-0.5'/>Audit last 7 days: top stories (views, taps forward/back, replies), top grid posts (reach, saves, profile visits). Note patterns.</li>
          <li className='flex items-start gap-3'><CheckCircle2 className='h-5 w-5 mt-0.5'/>Plan pillars for the week (3–4): list story ideas + 3–5 grid posts that ladder to current offer.</li>
          <li className='flex items-start gap-3'><CheckCircle2 className='h-5 w-5 mt-0.5'/>Create assets: shoot iPhone clips, design 1–2 reusable graphic templates, collect UGC.</li>
          <li className='flex items-start gap-3'><CheckCircle2 className='h-5 w-5 mt-0.5'/>Schedule grid into best-time windows; leave Stories flexible for day‑of moments.</li>
          <li className='flex items-start gap-3'><CheckCircle2 className='h-5 w-5 mt-0.5'/>Publish → engage for first hour; add to relevant Highlight if a Story over‑performs.</li>
          <li className='flex items-start gap-3'><CheckCircle2 className='h-5 w-5 mt-0.5'/>Log and iterate: adjust next week’s slots/formats based on what moved reach, saves, DMs.</li>
        </ol>

        <div className='rounded-2xl bg-zinc-50 border border-zinc-200 p-4 text-xs text-zinc-600'>
          <p><strong>How to replace the example timing:</strong> In Instagram → Insights → Audience → Most active times, note hours & days. Cross‑check post‑level analytics to confirm where reach and ER spike. Update the matrix above and reschedule accordingly.</p>
        </div>

        <div className='mt-6 flex items-center gap-2 text-xs text-zinc-500'>
          <button onClick={() => setRenderKey((k) => k + 1)} className='inline-flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-1 hover:bg-zinc-50'>
            <ArrowRight className='h-3 w-3'/> Re-render diagrams (if you edit flow text)
          </button>
        </div>
      </div>
    </div>
  )
}

function SectionHeader({ children, icon }) {
  return (
    <div className='flex items-center gap-2 mb-3'>
      <div className='inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-zinc-900 text-white'>{icon}</div>
      <h2 className='text-xl font-semibold'>{children}</h2>
    </div>
  )
}

function Card({ title, icon, children }) {
  return (
    <div className='rounded-2xl border border-zinc-200 p-4'>
      <div className='flex items-center gap-2 mb-2 text-zinc-800'><span className='inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-zinc-100'>{icon}</span><span className='font-medium'>{title}</span></div>
      <div>{children}</div>
    </div>
  )
}

function QuickTips({ items }) {
  return (
    <div className='mt-4 grid md:grid-cols-2 gap-2'>
      {items.map((t, i) => (
        <div key={i} className='text-xs rounded-xl bg-zinc-50 border border-zinc-200 px-3 py-2'>{t}</div>
      ))}
    </div>
  )
}

function Block({ title, children }) {
  return (
    <div className='rounded-2xl border border-zinc-200 p-4'>
      <div className='font-medium mb-2'>{title}</div>
      {children}
    </div>
  )
}
