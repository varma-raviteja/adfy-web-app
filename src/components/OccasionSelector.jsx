import { useState } from 'react'

const OCCASIONS = [
  { id: 'birthday', emoji: '🎂', label: 'Birthday', desc: 'Celebrate their special day' },
  { id: 'anniversary', emoji: '💑', label: 'Anniversary', desc: 'Honor your love story' },
  { id: 'wedding', emoji: '💍', label: 'Wedding', desc: 'Mark the beginning of forever' },
  { id: 'graduation', emoji: '🎓', label: 'Graduation', desc: 'Celebrate an achievement' },
  { id: 'babyshower', emoji: '🍼', label: 'Baby Shower', desc: 'Welcome the newest member' },
  { id: 'farewell', emoji: '✈️', label: 'Farewell', desc: 'A heartfelt goodbye' },
  { id: 'mothers-day', emoji: '🌷', label: "Mother's Day", desc: 'Say thank you, Mom' },
  { id: 'fathers-day', emoji: '👔', label: "Father's Day", desc: 'Celebrate your hero' },
  { id: 'valentines', emoji: '❤️', label: "Valentine's Day", desc: 'Express your love' },
  { id: 'friendship', emoji: '🤝', label: 'Friendship', desc: 'Celebrate your bond' },
  { id: 'retirement', emoji: '🏖️', label: 'Retirement', desc: 'Cheers to new beginnings' },
  { id: 'custom', emoji: '🎵', label: 'Custom', desc: 'Any moment that matters' },
]

export default function OccasionSelector({ onSelectOccasion }) {
  const [selected, setSelected] = useState(null)

  const handleSelect = (id) => {
    setSelected(id)
  }

  const handleContinue = () => {
    if (selected) {
      onSelectOccasion(selected)
    }
  }

  return (
    <section id="occasions" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-full px-4 py-2 mb-6">
            <span className="text-purple-500">🎉</span>
            <span className="text-sm font-semibold text-purple-600">What Are You Celebrating?</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Choose Your{' '}
            <span className="gradient-text">Occasion</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Every moment deserves a song. Pick what you're celebrating and we'll tailor everything to match.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10">
          {OCCASIONS.map((occ) => {
            const isSelected = selected === occ.id
            return (
              <button
                key={occ.id}
                onClick={() => handleSelect(occ.id)}
                className={`relative group p-5 rounded-2xl border-2 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                  isSelected
                    ? 'border-pink-400 bg-pink-50 shadow-lg shadow-pink-100'
                    : 'border-gray-100 bg-white hover:border-pink-200'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full gradient-bg flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                <span className="text-3xl mb-3 block">{occ.emoji}</span>
                <div className={`text-sm font-bold mb-0.5 ${isSelected ? 'text-pink-600' : 'text-gray-800'}`}>
                  {occ.label}
                </div>
                <div className="text-xs text-gray-400">{occ.desc}</div>
              </button>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={handleContinue}
            disabled={!selected}
            className={`rounded-full px-12 py-4 text-base font-bold transition-all duration-300 shadow-xl ${
              selected
                ? 'btn-gradient shadow-pink-200/50 scale-100'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span>
              {selected
                ? `Continue with ${OCCASIONS.find(o => o.id === selected)?.label} →`
                : 'Select an Occasion to Continue'}
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
