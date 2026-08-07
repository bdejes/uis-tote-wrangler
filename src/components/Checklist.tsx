import { useState, useEffect, useRef } from 'react'
import { checklistSections, TOTAL_ITEMS } from '../data/checklist'
import type { Screen } from '../types'

interface Props {
  responses: Record<string, boolean>
  onRespond: (itemId: string, pass: boolean) => void
  onNavigate: (screen: Screen) => void
}

export default function Checklist({ responses, onRespond, onNavigate }: Props) {
  const [activeSection, setActiveSection] = useState(0)
  const answeredCount = Object.keys(responses).length
  const allAnswered = answeredCount === TOTAL_ITEMS
  const prevAnsweredRef = useRef(answeredCount)

  // Auto-advance when a section becomes complete
  useEffect(() => {
    if (answeredCount > prevAnsweredRef.current) {
      const section = checklistSections[activeSection]
      const sectionAnswered = section.items.filter((item) => item.id in responses).length
      if (sectionAnswered === section.items.length && activeSection < checklistSections.length - 1) {
        setTimeout(() => {
          setActiveSection((prev) => Math.min(prev + 1, checklistSections.length - 1))
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }, 350)
      }
    }
    prevAnsweredRef.current = answeredCount
  }, [answeredCount, activeSection, responses])

  const getSectionStatus = (sectionIdx: number) => {
    const section = checklistSections[sectionIdx]
    const answered = section.items.filter((item) => item.id in responses).length
    if (answered === section.items.length) return 'complete'
    if (answered > 0) return 'partial'
    return 'empty'
  }

  const section = checklistSections[activeSection]

  return (
    <div className="max-w-[600px] mx-auto pb-24">
      {/* Progress bar */}
      <div className="px-4 pt-3 pb-2">
        <div className="flex justify-between text-xs text-[#666666] mb-1">
          <span>{answeredCount}/{TOTAL_ITEMS} answered</span>
          <span>{Math.round((answeredCount / TOTAL_ITEMS) * 100)}%</span>
        </div>
        <div className="h-1 bg-[#dddddd] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#27ae60] rounded-full transition-all duration-300"
            style={{ width: `${(answeredCount / TOTAL_ITEMS) * 100}%` }}
          />
        </div>
      </div>

      {/* Section tabs */}
      <div className="flex gap-2 px-4 py-2 overflow-x-auto">
        {checklistSections.map((s, idx) => {
          const status = getSectionStatus(idx)
          let bgClass = 'bg-white border-[#dddddd] text-[#666666]'
          if (idx === activeSection) bgClass = 'bg-[#1F3864] border-[#1F3864] text-white'
          else if (status === 'complete') bgClass = 'bg-[#27ae60] border-[#27ae60] text-white'
          else if (status === 'partial') bgClass = 'bg-[#E8A838] border-[#E8A838] text-white'
          return (
            <button
              key={s.id}
              onClick={() => setActiveSection(idx)}
              className={`min-w-[44px] h-[44px] rounded-full border-[1.5px] text-sm font-bold flex-shrink-0 transition-colors ${bgClass}`}
            >
              {idx + 1}
            </button>
          )
        })}
      </div>

      {/* Section title */}
      <div className="px-4 py-2">
        <h3 className="text-[15px] font-bold text-[#1a1a1a]">{section.title}</h3>
      </div>

      {/* Items */}
      <div className="px-4 space-y-3">
        {section.items.map((item) => {
          const response = responses[item.id]
          return (
            <div key={item.id} className="bg-white rounded-[10px] p-4 shadow-sm border border-[#dddddd]">
              <div className="flex items-start gap-2 mb-3">
                <span className="text-xs text-[#888888] font-semibold mt-0.5">{item.id}</span>
                <p className="text-sm text-[#1a1a1a] leading-relaxed">{item.text}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onRespond(item.id, true)}
                  className={`flex-1 py-3 rounded-[10px] font-bold text-sm min-h-[48px] transition-colors ${
                    response === true
                      ? 'bg-[#27ae60] text-white'
                      : 'bg-[#f5f7fa] text-[#27ae60] border border-[#27ae60]'
                  }`}
                >
                  PASS
                </button>
                <button
                  onClick={() => onRespond(item.id, false)}
                  className={`flex-1 py-3 rounded-[10px] font-bold text-sm min-h-[48px] transition-colors ${
                    response === false
                      ? 'bg-[#C0392B] text-white'
                      : 'bg-[#f5f7fa] text-[#C0392B] border border-[#C0392B]'
                  }`}
                >
                  FAIL
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Finish button */}
      {allAnswered && (
        <div className="px-4 mt-6">
          <button
            onClick={() => onNavigate('summary')}
            className="w-full py-[14px] px-4 bg-[#27ae60] text-white font-bold rounded-[10px] text-[15px] active:opacity-80 transition-opacity"
          >
            Finish and Review
          </button>
        </div>
      )}
    </div>
  )
}
