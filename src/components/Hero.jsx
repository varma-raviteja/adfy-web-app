export default function Hero({ onCreateSong }) {
  const stats = [
    { value: '10,000+', label: 'Songs Created' },
    { value: '98%', label: 'Happy Gifters' },
    { value: '48hr', label: 'Avg Delivery' },
    { value: '15+', label: 'Occasions' },
  ]

  const floatingEmojis = [
    { emoji: '🎵', style: 'top-24 left-10 text-3xl', delay: '0s' },
    { emoji: '🎸', style: 'top-40 right-16 text-2xl', delay: '0.8s' },
    { emoji: '🎤', style: 'bottom-32 left-20 text-2xl', delay: '1.6s' },
    { emoji: '🎹', style: 'bottom-20 right-24 text-2xl', delay: '0.4s' },
    { emoji: '🎶', style: 'top-64 left-1/3 text-xl', delay: '1.2s' },
    { emoji: '💝', style: 'top-32 right-1/3 text-2xl', delay: '2s' },
  ]

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(247,148,29,0.15) 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, rgba(233,30,140,0.15) 0%, transparent 50%),
                            radial-gradient(circle at 60% 80%, rgba(107,63,160,0.15) 0%, transparent 50%)`
        }}
      />

      {/* Floating music emojis */}
      {floatingEmojis.map((item, i) => (
        <div
          key={i}
          className={`absolute ${item.style} select-none pointer-events-none`}
          style={{ animation: `float 4s ease-in-out infinite`, animationDelay: item.delay }}
        >
          {item.emoji}
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-pink-200 rounded-full px-4 py-2 mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full gradient-bg animate-pulse" />
          <span className="text-sm font-medium text-gray-600">AI-Powered Personalized Songs for Every Occasion</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 text-gray-900">
          Turn Your{' '}
          <span className="gradient-text">Memories</span>
          <br />
          Into a{' '}
          <span className="gradient-text">Musical Gift</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-gray-500 mb-10 max-w-3xl mx-auto leading-relaxed">
          Share their story with us and we'll craft a one-of-a-kind, AI-generated song that captures every emotion — delivered in 48 hours.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            onClick={onCreateSong}
            className="btn-gradient rounded-full px-10 py-4 text-lg font-bold shadow-2xl shadow-pink-300/40 pulse-glow"
          >
            <span>🎵 Create My Song</span>
          </button>
          <a
            href="#samples"
            className="flex items-center gap-3 bg-white rounded-full px-8 py-4 text-gray-700 font-semibold border-2 border-gray-100 hover:border-pink-200 transition-all shadow-lg hover:shadow-pink-100 text-lg"
          >
            <span className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center shadow-md">
              <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </span>
            Listen to Samples
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {stats.map(stat => (
            <div key={stat.label} className="clay-card p-5 text-center">
              <div className="text-2xl md:text-3xl font-extrabold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 40C360 80 1080 0 1440 40V80H0V40Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
