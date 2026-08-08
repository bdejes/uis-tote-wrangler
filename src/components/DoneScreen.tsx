import { useState } from 'react'
import type { Observation, Screen } from '../types'
import { checklistSections } from '../data/checklist'

interface Props {
  observation: Observation
  onNavigate: (screen: Screen) => void
}

const BASE_FORM_URL = 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=ShCAUi1HOEWczx4dDv6LGyPpTS_DwydCow6vISdH4f1UQUxTQTAzRFhERTBXTkVaRjJMOFFMQkpGTC4u'

// MS Forms field IDs mapped to our data
const FIELD_IDS = {
  date: 'r27278e56636e41fd86eb58db5ca5a832',
  shift: 'r207b20dc911e4753b9f09e409bce7830',
  observer: 'r7b7655b3fc424477a3b42eac042d0fef',
  station: 'r3c005d4089a14928b8d8b4a300ff9975',
  aaLogin: 'r966968b5aef31da34b7d70261bb094cd',
}

// 31 checklist items mapped to MS Forms field IDs in exact form order
const ITEM_FIELD_IDS: Record<string, string> = {
  '1.1': 'rbc79149b60abcd273089840e6639a5e0',
  '1.2': 'r3feab74915b10e566e9c5fb5416addff',
  '1.3': 'r5607b18a71ca08dcac95dc50561b0ba6',
  '1.4': 'rf44f0da2ba399c3cf7e56ba3f319d3c8',
  '1.5': 'r0cc50ac98136fe87d6b5085ceee51379',
  '1.6': 'raf10129dc26c35eebdf46e7785997d41',
  '1.7': 'rb13654095cb9e1c35c3fcaa3c4b79b87',
  '2.1': 'rfa449fe897eb9248ee32d564f6c496b8',
  '2.2': 'rb9e6c83e7495d65e0d71c15b0f715201',
  '2.3': 'rfe22bcd4c4421a495294a995563acd3e',
  '2.4': 'r2a99d2cc41b646cd7ea0663305a004bf',
  '3.1': 'r0003aa9a05c3434e51bc859ba49b1044',
  '3.2': 'rf6b5a4a25b09b29c8d5dcbb5582de932',
  '3.3': 'r25e9d0552d2b9e1bfd8d61e3efeb5f8c',
  '3.4': 'rad4373022db60c1a47d710515ca57ba0',
  '3.5': 'r327ea41f7368818c56495deb34933c46',
  '3.6': 'r280f7ca8a043693e8ae1df7d8edb5dce',
  '4.1': 'r75aadf9b0763aa2b7050cb1191e8c5f9',
  '4.2': 'rd54c8c6b6387161bbf18578f28636cbc',
  '4.3': 'rbe6658b5417e35419a12e7116eb609fd',
  '4.4': 'rf3876e993deee65ccfdfd3d02215cb0e',
  '5.1': 'r425b8ffa6c8cc9ed70b38fdd3cb9b578',
  '5.2': 'r84833ee7abdaddc0166f49e53efa6425',
  '5.3': 'r29eed4361c9af39c69da99e3f70d64ff',
  '5.4': 'r2c6b39cc45847dfcc4f33799de334556',
  '5.5': 'r15a025b51782ea02a85e47499ca9b9c8',
  '5.6': 'r104b1eb489b760c66804234ba82d1cc9',
  '6.1': 'r231ca7bc3e7d3b25332cd409744e2e1c',
  '6.2': 'r9b497c7c568a8f8afa1db54bcf1f4b48',
  '6.3': 'r5b2fea251370cee62c38c7a38ecbc931',
  '6.4': 'rd1ceddabfd19c0b65e645eaa87bfa29e',
}

// Encode a choice value exactly as MS Forms expects
function encodeChoice(value: string): string {
  return encodeURIComponent(JSON.stringify(JSON.stringify([value])))
}

// Encode a date value
function encodeDate(value: string): string {
  return encodeURIComponent(JSON.stringify(value))
}

function buildFormUrl(obs: Observation): string {
  const parts: string[] = []

  // Date (quoted string)
  parts.push(`${FIELD_IDS.date}=${encodeDate(obs.date)}`)

  // Shift (choice array)
  parts.push(`${FIELD_IDS.shift}=${encodeChoice(obs.shift)}`)

  // Observer (plain text)
  parts.push(`${FIELD_IDS.observer}=${encodeURIComponent(obs.observerLogin)}`)

  // Station (choice array)
  parts.push(`${FIELD_IDS.station}=${encodeChoice(obs.station)}`)

  // AA Login (plain text)
  parts.push(`${FIELD_IDS.aaLogin}=${encodeURIComponent(obs.aaLogin)}`)

  // Checklist items (choice arrays: PASS or FAIL)
  Object.entries(ITEM_FIELD_IDS).forEach(([itemId, fieldId]) => {
    const passed = obs.responses[itemId]
    const value = passed ? 'PASS' : 'FAIL'
    parts.push(`${fieldId}=${encodeChoice(value)}`)
  })

  return `${BASE_FORM_URL}&${parts.join('&')}`
}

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
  const formUrl = buildFormUrl(observation)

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
        href={formUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full py-[14px] px-4 mt-3 bg-[#E8A838] text-white font-bold rounded-[10px] text-[15px] active:opacity-80 text-center"
      >
        Submit to Official Form (Pre-filled)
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
