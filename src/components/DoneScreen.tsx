import { useState } from 'react'
import type { Observation, Screen } from '../types'
import { checklistSections } from '../data/checklist'

interface Props {
  observation: Observation
  onNavigate: (screen: Screen) => void
}

const MS_FORMS_URL = 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=ShCAUi1HOEWczx4dDv6LGyPpTS_DwydCow6vISdH4f1UQUxTQTAzRFhERTBXTkVaRjJMOFFMQkpGTC4u'

function formatResult(obs: Observation): string {
  const fails = Object.entries(obs.responses)
    .filter(([, v]) => !v)
    .map(([id]) => id)

  let text = 'UIS OBSERVATION RESULTS\n'
  text += `Date: ${obs.date} | Shift: ${obs.shift}\n`
  text += `Station: ${obs.station} | Observer: ${obs.observerLogin}\n`
  text += `AA: ${obs.aaLogin}\n`
  text += `Score: ${obs.totalPass}/${obs.totalItems} (${obs.compliancePct}%)\n`

  if (fails.length > 0) {
    text += '\nFAILS:\n'
    const allItems = checklistSections.flatMap((s) => s.items)
    fails.forEach((id) => {
      const item = allItems.find((i) => i.id === id)
      text += `${id} ${item ? item.text : ''}\n`
    })
  }

  return text.trim()
}

export default function DoneScreen({ observation, onNavigate }: Props) {
  const [copied, setCopied] = useState(false)
  const resultText = formatResult(observation)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resultText)
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="p-4 max-w-[600px] mx-auto pb-24 text-center">
      {/* Checkmark */}
      <div className="w-16 h-16 bg-[#27ae60] rounded-full flex items-center justify-center mx-auto mt-8 mb-4">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h2 className="text-lg font-bold text-[#1a1a1a] mb-1">Observation Submitted</h2>
      <p className="text-3xl font-bold mb-1" style={{ color: observation.compliancePct >= 90 ? '#27ae60' : '#C0392B' }}>
        {observation.totalPass}/{observation.totalItems} ({observation.compliancePct}%)
      </p>

      {/* Result preview */}
      <div className="bg-[#f5f7fa] rounded-[10px] p-3 mt-4 text-left border border-[#dddddd]">
        <pre className="text-xs text-[#1a1a1a] whitespace-pre-wrap font-mono">{resultText}</pre>
      </div>

      {copied && (
        <p className="text-sm text-[#27ae60] font-semibold mt-2">Copied to clipboard!</p>
      )}

      <button
        onClick={handleCopy}
        className="w-full py-[14px] px-4 mt-4 bg-white text-[#1F3864] font-bold rounded-[10px] text-[15px] border-[1.5px] border-[#1F3864] active:opacity-80"
      >
        Copy to Clipboard
      </button>

      <a
        href={MS_FORMS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full py-[14px] px-4 mt-3 bg-[#E8A838] text-white font-bold rounded-[10px] text-[15px] active:opacity-80 text-center"
      >
        Submit to Official Form
      </a>

      <div className="flex gap-3 mt-3">
        <button
          onClick={() => onNavigate('info')}
          className="flex-1 py-[14px] px-4 bg-[#1F3864] text-white font-bold rounded-[10px] text-[15px] active:opacity-80"
        >
          New Observation
        </button>
        <button
          onClick={() => onNavigate('home')}
          className="flex-1 py-[14px] px-4 bg-white text-[#1F3864] font-bold rounded-[10px] text-[15px] border-[1.5px] border-[#1F3864] active:opacity-80"
        >
          Home
        </button>
      </div>
    </div>
  )
}
