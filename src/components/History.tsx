import { useEffect, useState } from 'react'
import type { Observation, Screen } from '../types'

interface Props {
  onNavigate: (screen: Screen) => void
}

export default function History({ onNavigate }: Props) {
  const [observations, setObservations] = useState<Observation[]>([])

  useEffect(() => {
    const stored = localStorage.getItem('uis-observations')
    if (stored) {
      try {
        setObservations(JSON.parse(stored))
      } catch {
        setObservations([])
      }
    }
  }, [])

  return (
    <div className="p-4 max-w-[600px] mx-auto pb-24">
      <button onClick={() => onNavigate('home')} className="text-[#1F3864] text-sm font-semibold mb-4 min-h-[48px] flex items-center">
        &larr; Back
      </button>
      <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Observation History</h2>

      {observations.length === 0 ? (
        <div className="text-center py-12 text-[#888888]">
          <p className="text-sm">No observations yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {observations.slice().reverse().map((obs) => {
            const scoreColor = obs.compliancePct >= 90 ? '#27ae60' : '#C0392B'
            return (
              <div key={obs.id} className="bg-white rounded-[10px] p-4 shadow-sm border border-[#dddddd]">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-bold text-[#1a1a1a]">{obs.station}</p>
                    <p className="text-xs text-[#666666]">AA: {obs.aaLogin}</p>
                    <p className="text-xs text-[#888888]">{obs.date} | {obs.shift}</p>
                  </div>
                  <span className="text-lg font-bold" style={{ color: scoreColor }}>
                    {obs.compliancePct}%
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
