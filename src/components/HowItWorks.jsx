const STEPS = [
  {
    step: '01',
    emoji: '✍️',
    title: 'Share Their Story',
    description:
      'Tell us about the recipient — their name, your favorite memories together, the feelings you want to capture, and the occasion you\'re celebrating.',
    color: 'from-orange-100 to-orange-50',
    accent: '#F7941D',
  },
  {
    step: '02',
    emoji: '🎼',
    title: 'We Compose Your Song',
    description:
      'Our AI reads your story and crafts original lyrics, melody, and production in your chosen music style — completely unique to you.',
    color: 'from-pink-100 to-rose-50',
    accent: '#E91E8C',
  },
  {
    step: '03',
    emoji: '🎁',
    title: 'Gift & Surprise',
    description:
      'Receive your song within 48 hours as a high-quality audio file. Share it, play it at the party, or post it — the moment will be unforgettable.',
    color: 'from-purple-100 to-violet-50',
    accent: '#6B3FA0',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-4 py-2 mb-6">
            <span className="text-orange-500">✨</span>
            <span className="text-sm font-semibold text-orange-600">Simple 3-Step Process</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            How{' '}
            <span className="gradient-text">Adhyafy</span>
            {' '}Works
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            From your words to their ears — in 3 simple steps.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line on desktop */}
          <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-0.5"
            style={{ background: 'linear-gradient(90deg, #F7941D, #E91E8C, #6B3FA0)', left: '16.67%', right: '16.67%' }} />

          {STEPS.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center">
              {/* Step icon */}
              <div
                className={`w-32 h-32 rounded-3xl bg-gradient-to-br ${step.color} flex flex-col items-center justify-center mb-6 shadow-lg relative z-10`}
              >
                <span className="text-4xl mb-1">{step.emoji}</span>
                <span
                  className="text-xs font-black tracking-widest"
                  style={{ color: step.accent }}
                >
                  STEP {step.step}
                </span>
              </div>

              {/* Content */}
              <div className="clay-card p-6 w-full">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom callout */}
        <div className="mt-16 rounded-3xl gradient-bg p-1">
          <div className="bg-white rounded-[22px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">
                Ready to create something unforgettable?
              </h3>
              <p className="text-gray-500">Join thousands of thoughtful gifters who chose music over the ordinary.</p>
            </div>
            <a
              href="#occasions"
              className="btn-gradient rounded-full px-10 py-4 text-base font-bold whitespace-nowrap shadow-xl shadow-pink-200/50 flex-shrink-0"
            >
              <span>Start Creating</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
