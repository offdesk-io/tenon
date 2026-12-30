import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { StepSliderPhone } from '../dist/StepSliderPhone.js'
import './step-slider.css'

/* The phone step slider prototype on a 390px phone frame, built from dist/. The two sliders use the stop lists
 * Binder's record page gives its step sliders — the kinds a company moves between and a lead's statuses — with
 * invented labels only. Open demo/step-slider.html straight from disk or any static host. */

const KIND_STEPS = [
  { value: 'lead', label: 'Lead' },
  { value: 'partner', label: 'Partner' },
  { value: 'client', label: 'Client' },
]
const STATUS_STEPS = [
  { value: 'lead', label: 'Lead' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'in_conversation', label: 'In conversation' },
  { value: 'proposal_sent', label: 'Proposal sent' },
  { value: 'won', label: 'Won' },
  { value: 'lost', label: 'Lost' },
  { value: 'parked', label: 'Parked' },
  { value: 'dropped', label: 'Dropped' },
]

function App() {
  const [kind, setKind] = useState('partner')
  const [status, setStatus] = useState('in_conversation')
  const [dark, setDark] = useState(false)
  const flip = () => {
    document.documentElement.classList.replace(dark ? 'dark' : 'light', dark ? 'light' : 'dark')
    setDark(!dark)
  }
  return (
    <main>
      <h1>Step slider on a phone</h1>
      <button type="button" onClick={flip}>{dark ? 'Light' : 'Dark'}</button>
      <p>The handle stays in the middle of the screen. Drag the rail and its labels behind it, tap a label, or tab to the handle and use the arrows.</p>
      <h2>Kind</h2>
      <StepSliderPhone aria-label="Kind" steps={KIND_STEPS} value={kind} onChange={setKind} />
      <h2>Status</h2>
      <StepSliderPhone aria-label="Status" steps={STATUS_STEPS} value={status} onChange={setStatus} slotWidth={128} />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
