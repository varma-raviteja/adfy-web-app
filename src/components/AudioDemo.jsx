import { useState, useRef } from 'react'

const WAVE_BARS = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  height: `${25 + ((i * 37) % 65)}%`,
  duration: `${0.6 + ((i * 13) % 8) / 10}s`,
  delay: `${i * 0.05}s`,
}))

const SAMPLES = [
  {
    id: 'birthday',
    occasion: 'Birthday',
    emoji: '🎂',
    title: 'Happy Birthday to You, Priya!',
    style: 'Pop',
    duration: '2:34',
    description: 'Upbeat and joyful — made for a 30th birthday surprise.',
    color: 'from-orange-400 to-pink-500',
    waveColor: '#F7941D',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 'anniversary',
    occasion: 'Anniversary',
    emoji: '💑',
    title: 'Ten Years of Us',
    style: 'Acoustic',
    duration: '3:10',
    description: 'Soft and romantic — capturing a decade of love.',
    color: 'from-pink-400 to-rose-500',
    waveColor: '#E91E8C',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 'graduation',
    occasion: 'Graduation',
    emoji: '🎓',
    title: 'You Made It, Arjun!',
    style: 'Hip-Hop',
    duration: '2:58',
    description: 'Bold and empowering — celebrating a huge milestone.',
    color: 'from-violet-400 to-purple-600',
    waveColor: '#6B3FA0',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
  {
    id: 'wedding',
    occasion: 'Wedding',
    emoji: '💍',
    title: 'A New Beginning',
    style: 'R&B',
    duration: '3:45',
    description: 'Soulful and cinematic — perfect for the big day.',
    color: 'from-rose-400 to-orange-400',
    waveColor: '#E91E8C',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  },
]

function WaveVisualizer({ isPlaying, color }) {
  return (
    <div className="flex items-center gap-[3px] h-8">
      {WAVE_BARS.map((bar) => (
        <div
          key={bar.id}
          className="w-1 rounded-full transition-all"
          style={{
            backgroundColor: color,
            height: isPlaying ? bar.height : '30%',
            animation: isPlaying ? `waveBar ${bar.duration} ease-in-out infinite alternate` : 'none',
            animationDelay: bar.delay,
          }}
        />
      ))}
      <style>{`
        @keyframes waveBar {
          from { transform: scaleY(0.3); }
          to { transform: scaleY(1); }
        }
      `}</style>
    </div>
  )
}

function SampleCard({ sample, isPlaying, onToggle }) {
  const audioRef = useRef(null)

  const handleToggle = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch(() => {})
      }
    }
    onToggle(sample.id)
  }

  return (
    <div className={`clay-card p-6 transition-all duration-300 hover:-translate-y-1 ${isPlaying ? 'ring-2 ring-pink-300' : ''}`}>
      {/* Header */}
      <div className={`w-full h-24 rounded-2xl bg-gradient-to-br ${sample.color} mb-4 flex items-center justify-center relative overflow-hidden`}>
        <span className="text-5xl">{sample.emoji}</span>
        <div className="absolute bottom-2 right-3 bg-white/20 backdrop-blur-sm rounded-full px-2 py-0.5 text-white text-xs font-medium">
          {sample.style}
        </div>
      </div>

      {/* Info */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-pink-500">{sample.occasion}</span>
          <span className="text-xs text-gray-400">{sample.duration}</span>
        </div>
        <h3 className="font-bold text-gray-800 text-sm leading-tight mb-1">{sample.title}</h3>
        <p className="text-xs text-gray-500">{sample.description}</p>
      </div>

      {/* Waveform */}
      <div className="mb-4">
        <WaveVisualizer isPlaying={isPlaying} color={sample.waveColor} />
      </div>

      {/* Player */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleToggle}
          className="w-10 h-10 rounded-full btn-gradient flex items-center justify-center shadow-md flex-shrink-0"
        >
          <span>
            {isPlaying ? (
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 4h3v12H5V4zm7 0h3v12h-3V4z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            )}
          </span>
        </button>
        <span className="text-sm text-gray-500 font-medium">
          {isPlaying ? 'Now Playing...' : 'Listen to Sample'}
        </span>
        <audio ref={audioRef} src={sample.src} onEnded={() => onToggle(null)} />
      </div>
    </div>
  )
}

export default function AudioDemo() {
  const [playingId, setPlayingId] = useState(null)

  const handleToggle = (id) => {
    setPlayingId(prev => prev === id ? null : id)
  }

  return (
    <section id="samples" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-pink-50 border border-pink-200 rounded-full px-4 py-2 mb-6">
            <span className="text-pink-500">🎧</span>
            <span className="text-sm font-semibold text-pink-600">Listen Before You Order</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Hear the{' '}
            <span className="gradient-text">Magic</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Real AI-generated songs created for real people. Each one crafted from a unique story — just like yours will be.
          </p>
        </div>

        {/* Sample cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SAMPLES.map(sample => (
            <SampleCard
              key={sample.id}
              sample={sample}
              isPlaying={playingId === sample.id}
              onToggle={handleToggle}
            />
          ))}
        </div>

        {/* Bottom note */}
        <div className="text-center mt-10">
          <p className="text-sm text-gray-400">
            Samples use placeholder audio. Your custom song will be uniquely composed from your story.
          </p>
        </div>
      </div>
    </section>
  )
}
