import { useState, useCallback } from 'react'
import type { Screen, Shift, Observation } from './types'
import { checklistSections, TOTAL_ITEMS } from './data/checklist'
import HomeScreen from './components/HomeScreen'
import InfoForm from './components/InfoForm'
import Checklist from './components/Checklist'
import Summary from './components/Summary'
import DoneScreen from './components/DoneScreen'
import History from './components/History'

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [responses, setResponses] = useState<Record<string, boolean>>({})
  const [observerInfo, setObserverInfo] = useState<{
    date: string
    shift: Shift
    observerLogin: string
    station: string
    aaLogin: string
  } | null>(null)
  const [lastObservation, setLastObservation] = useState<Observation | null>(null)

  const passCount = Object.values(responses).filter(Boolean).length

  const handleInfoSubmit = (data: { date: string; shift: Shift; observerLogin: string; station: string; aaLogin: string }) => {
    setObserverInfo(data)
    setResponses({})
    setScreen('checklist')
  }

  const handleRespond = useCallback((itemId: string, pass: boolean) => {
    setResponses((prev) => ({ ...prev, [itemId]: pass }))
  }, [])

  const handleSubmit = () => {
    if (!observerInfo) return

    const sectionScores: Record<string, { pass: number; total: number }> = {}
    checklistSections.forEach((section) => {
      const sPass = section.items.filter((item) => responses[item.id] === true).length
      sectionScores[section.id] = { pass: sPass, total: section.items.length }
    })

    const totalPass = passCount
    const totalFail = TOTAL_ITEMS - passCount
    const compliancePct = Math.round((totalPass / TOTAL_ITEMS) * 1000) / 10

    const observation: Observation = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      date: observerInfo.date,
      shift: observerInfo.shift,
      observerLogin: observerInfo.observerLogin,
      station: observerInfo.station,
      aaLogin: observerInfo.aaLogin,
      responses,
      sectionScores,
      totalPass,
      totalFail,
      totalItems: TOTAL_ITEMS,
      compliancePct,
    }

    // Save to localStorage
    const stored = localStorage.getItem('uis-observations')
    const history: Observation[] = stored ? JSON.parse(stored) : []
    history.push(observation)
    localStorage.setItem('uis-observations', JSON.stringify(history))

    // Copy to clipboard
    const resultText = formatResultText(observation)
    navigator.clipboard.writeText(resultText).catch(() => {})

    setLastObservation(observation)
    setScreen('done')
  }

  const navigate = (s: Screen) => {
    if (s === 'info') {
      setResponses({})
      setObserverInfo(null)
    }
    setScreen(s)
  }

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      {/* Sticky header */}
      <header className="sticky top-0 z-50 bg-[#1F3864] text-white px-4 py-3 shadow-md">
        <div className="max-w-[600px] mx-auto flex items-center justify-between">
          <h1 className="text-sm font-bold">UIS Tote Wrangler</h1>
          <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded-full">
            {passCount}/{TOTAL_ITEMS}
          </span>
        </div>
      </header>

      {/* Screens */}
      {screen === 'home' && <HomeScreen onNavigate={navigate} />}
      {screen === 'info' && <InfoForm onSubmit={handleInfoSubmit} onNavigate={navigate} />}
      {screen === 'checklist' && <Checklist responses={responses} onRespond={handleRespond} onNavigate={navigate} />}
      {screen === 'summary' && <Summary responses={responses} onNavigate={navigate} onSubmit={handleSubmit} />}
      {screen === 'done' && lastObservation && <DoneScreen observation={lastObservation} onNavigate={navigate} />}
      {screen === 'history' && <History onNavigate={navigate} />}
    </div>
  )
}

function formatResultText(obs: Observation): string {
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

export default App
