import { useState } from 'react'
import type { Shift, Screen } from '../types'

interface Props {
  onSubmit: (data: { date: string; shift: Shift; observerLogin: string; station: string; aaLogin: string }) => void
  onNavigate: (screen: Screen) => void
}

const SHIFTS: Shift[] = ['FHN', 'BHN', 'FHD', 'BHD']
const STATIONS = Array.from({ length: 35 }, (_, i) => i + 1)

export default function InfoForm({ onSubmit, onNavigate }: Props) {
  const today = new Date().toISOString().split('T')[0]
  const [date, setDate] = useState(today)
  const [shift, setShift] = useState<Shift | ''>('')
  const [observerLogin, setObserverLogin] = useState('')
  const [station, setStation] = useState<number | null>(null)
  const [aaLogin, setAaLogin] = useState('')

  const isValid = date && shift && observerLogin.trim() && station !== null && aaLogin.trim()

  const handleSubmit = () => {
    if (!isValid || !shift || station === null) return
    onSubmit({
      date,
      shift,
      observerLogin: observerLogin.trim(),
      station: `OPEX${station}`,
      aaLogin: aaLogin.trim(),
    })
  }

  return (
    <div className="p-4 max-w-[600px] mx-auto pb-24">
      <button onClick={() => onNavigate('home')} className="text-[#1F3864] text-sm font-semibold mb-4 min-h-[48px] flex items-center">
        &larr; Back
      </button>
      <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Observer Info</h2>

      {/* Date */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-[#666666] mb-1">Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-3 border border-[#dddddd] rounded-[10px] bg-white text-[16px]"
        />
      </div>

      {/* Shift */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-[#666666] mb-2">Shift</label>
        <div className="flex flex-wrap gap-2">
          {SHIFTS.map((s) => (
            <button
              key={s}
              onClick={() => setShift(s)}
              className={`py-2 px-[14px] rounded-[20px] border-[1.5px] text-sm font-semibold min-h-[48px] transition-colors ${
                shift === s
                  ? 'bg-[#1F3864] text-white border-[#1F3864]'
                  : 'bg-white text-[#1a1a1a] border-[#dddddd]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Observer */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-[#666666] mb-1">Observer Name/Login</label>
        <input
          type="text"
          value={observerLogin}
          onChange={(e) => setObserverLogin(e.target.value)}
          placeholder="Enter your login"
          className="w-full p-3 border border-[#dddddd] rounded-[10px] bg-white text-[16px]"
        />
      </div>

      {/* Station */}
      <div className="mb-4">
        <label className="block text-sm font-semibold text-[#666666] mb-2">Station</label>
        <div className="flex flex-wrap gap-2">
          {STATIONS.map((n) => (
            <button
              key={n}
              onClick={() => setStation(n)}
              className={`w-[48px] h-[48px] rounded-[20px] border-[1.5px] text-sm font-semibold transition-colors ${
                station === n
                  ? 'bg-[#1F3864] text-white border-[#1F3864]'
                  : 'bg-white text-[#1a1a1a] border-[#dddddd]'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* AA Login */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[#666666] mb-1">AA Name/Login</label>
        <input
          type="text"
          value={aaLogin}
          onChange={(e) => setAaLogin(e.target.value)}
          placeholder="Enter associate login"
          className="w-full p-3 border border-[#dddddd] rounded-[10px] bg-white text-[16px]"
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={!isValid}
        className={`w-full py-[14px] px-4 font-bold rounded-[10px] text-[15px] transition-opacity ${
          isValid
            ? 'bg-[#1F3864] text-white active:opacity-80'
            : 'bg-[#dddddd] text-[#888888] cursor-not-allowed'
        }`}
      >
        Begin Observation
      </button>
    </div>
  )
}
