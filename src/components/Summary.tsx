import { checklistSections, TOTAL_ITEMS } from '../data/checklist'
import type { Screen } from '../types'

interface Props {
  responses: Record<string, boolean>
  onNavigate: (screen: Screen) => void
  onSubmit: () => void
}

export default function Summary({ responses, onNavigate, onSubmit }: Props) {
  const answeredCount = Object.keys(responses).length
  const passCount = Object.values(responses).filter(Boolean).length
  const compliancePct = answeredCount > 0 ? Math.round((passCount / TOTAL_ITEMS) * 1000) / 10 : 0

  const scoreColor = compliancePct >= 90 ? '#27ae60' : '#C0392B'

  return (
    <div className="p-4 max-w-[600px] mx-auto pb-24">
      <button onClick={() => onNavigate('checklist')} className="text-[#1F3864] text-sm font-semibold mb-4 min-h-[48px] flex items-center">
        &larr; Back to Edit
      </button>

      <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Observation Summary</h2>

      {/* Overall score */}
      <div className="bg-white rounded-[10px] p-4 shadow-sm border border-[#dddddd] mb-4 text-center">
        <p className="text-sm text-[#666666] mb-1">Overall Score</p>
        <p className="text-3xl font-bold" style={{ color: scoreColor }}>
          {passCount}/{TOTAL_ITEMS}
        </p>
        <p className="text-lg font-semibold" style={{ color: scoreColor }}>
          {compliancePct}%
        </p>
      </div>

      {/* Section breakdown */}
      <div className="space-y-2 mb-6">
        {checklistSections.map((section) => {
          const sectionPass = section.items.filter((item) => responses[item.id] === true).length
          const sectionTotal = section.items.length
          const pct = Math.round((sectionPass / sectionTotal) * 100)
          const sColor = pct >= 90 ? '#27ae60' : pct > 0 ? '#C0392B' : '#888888'
          return (
            <div key={section.id} className="bg-white rounded-[10px] p-3 shadow-sm border border-[#dddddd] flex justify-between items-center">
              <span className="text-sm text-[#1a1a1a] font-semibold">{section.title}</span>
              <span className="text-sm font-bold" style={{ color: sColor }}>
                {sectionPass}/{sectionTotal} ({pct}%)
              </span>
            </div>
          )
        })}
      </div>

      <button
        onClick={onSubmit}
        className="w-full py-[14px] px-4 bg-[#27ae60] text-white font-bold rounded-[10px] text-[15px] active:opacity-80 transition-opacity"
      >
        Submit Observation
      </button>
    </div>
  )
}
