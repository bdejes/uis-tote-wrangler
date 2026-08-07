import type { Screen } from '../types'

interface Props {
  onNavigate: (screen: Screen) => void
}

export default function HomeScreen({ onNavigate }: Props) {
  return (
    <div className="p-4 max-w-[600px] mx-auto">
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-[#1F3864] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
            <path d="M9 12l2 2 4-4" />
          </svg>
        </div>
        <h1 className="text-xl font-bold text-[#1F3864] mb-2">UIS Tote Wrangler Observation</h1>
        <p className="text-sm text-[#666666] leading-relaxed px-4">
          Standard work observation tool for OM/AM floor walks. 24 checkpoints across 6 sections.
        </p>
      </div>

      <div className="space-y-3 mt-6">
        <button
          onClick={() => onNavigate('info')}
          className="w-full py-[14px] px-4 bg-[#1F3864] text-white font-bold rounded-[10px] text-[15px] active:opacity-80 transition-opacity"
        >
          New Observation
        </button>
        <button
          onClick={() => onNavigate('history')}
          className="w-full py-[14px] px-4 bg-white text-[#1F3864] font-bold rounded-[10px] text-[15px] border-[1.5px] border-[#1F3864] active:opacity-80 transition-opacity"
        >
          View History
        </button>
      </div>
    </div>
  )
}
