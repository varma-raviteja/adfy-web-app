const PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    emoji: '🎵',
    price: 29,
    tagline: 'Perfect for a quick surprise',
    color: 'border-gray-200',
    badge: null,
    features: [
      { text: '1 custom AI-generated song', included: true },
      { text: 'Up to 2 minutes long', included: true },
      { text: 'MP3 download', included: true },
      { text: '48-hour delivery', included: true },
      { text: 'Choose music style', included: true },
      { text: '1 revision', included: true },
      { text: 'WAV high-quality audio', included: false },
      { text: 'Custom cover art', included: false },
      { text: 'Video slideshow', included: false },
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    emoji: '🎤',
    price: 59,
    tagline: 'Our most popular choice',
    color: 'border-pink-400',
    badge: 'Most Popular',
    features: [
      { text: '1 custom AI-generated song', included: true },
      { text: 'Up to 3.5 minutes long', included: true },
      { text: 'MP3 download', included: true },
      { text: '24-hour delivery', included: true },
      { text: 'Choose music style', included: true },
      { text: '3 revisions', included: true },
      { text: 'WAV high-quality audio', included: true },
      { text: 'Custom cover art', included: false },
      { text: 'Video slideshow', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    emoji: '👑',
    price: 99,
    tagline: 'The ultimate gift experience',
    color: 'border-purple-400',
    badge: 'Best Value',
    features: [
      { text: '1 custom AI-generated song', included: true },
      { text: 'Up to 5 minutes long', included: true },
      { text: 'MP3 download', included: true },
      { text: '12-hour priority delivery', included: true },
      { text: 'Choose music style', included: true },
      { text: 'Unlimited revisions', included: true },
      { text: 'WAV high-quality audio', included: true },
      { text: 'Custom cover art', included: true },
      { text: 'Video slideshow', included: true },
    ],
  },
]

export default function Pricing({ onSelectPlan }) {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-4 py-2 mb-6">
            <span className="text-orange-500">💎</span>
            <span className="text-sm font-semibold text-orange-600">Simple, Transparent Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Choose Your{' '}
            <span className="gradient-text">Plan</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Every plan includes a fully personalized, AI-composed song. No subscriptions — pay once, gift forever.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan) => {
            const isPopular = plan.id === 'standard'
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-3xl border-2 overflow-hidden transition-transform hover:-translate-y-1 ${
                  isPopular ? 'border-pink-400 shadow-2xl shadow-pink-200/40' : plan.color + ' shadow-lg'
                } bg-white`}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute top-4 right-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full text-white gradient-bg`}>
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Top gradient for popular */}
                {isPopular && (
                  <div className="h-1.5 gradient-bg w-full" />
                )}

                {/* Card content */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="text-3xl mb-3">{plan.emoji}</div>
                  <div className="text-xl font-bold text-gray-900 mb-1">{plan.name}</div>
                  <div className="text-sm text-gray-400 mb-5">{plan.tagline}</div>

                  {/* Price */}
                  <div className="flex items-end gap-1 mb-6">
                    <span className="text-5xl font-extrabold gradient-text">${plan.price}</span>
                    <span className="text-gray-400 mb-1.5 text-sm">/song</span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 flex-1 mb-8">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-3">
                        {feat.included ? (
                          <div className="w-5 h-5 rounded-full gradient-bg flex items-center justify-center flex-shrink-0">
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                            <svg className="w-3 h-3 text-gray-300" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </div>
                        )}
                        <span className={`text-sm ${feat.included ? 'text-gray-700' : 'text-gray-300'}`}>
                          {feat.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    onClick={() => onSelectPlan(plan.id)}
                    className={`w-full rounded-full py-4 text-sm font-bold transition-all ${
                      isPopular
                        ? 'btn-gradient shadow-lg shadow-pink-200/40'
                        : 'bg-gray-900 text-white hover:bg-gray-700'
                    }`}
                  >
                    <span>Choose {plan.name}</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Guarantee */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-md border border-green-100">
            <span className="text-2xl">🛡️</span>
            <div className="text-left">
              <div className="text-sm font-bold text-gray-900">100% Satisfaction Guarantee</div>
              <div className="text-xs text-gray-500">Not happy with your song? We'll revise it or give you a full refund.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
