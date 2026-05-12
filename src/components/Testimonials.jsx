const REVIEWS = [
  {
    name: 'Meera Krishnan',
    role: 'Gifted for her husband\'s birthday',
    avatar: '👩‍🦱',
    occasion: 'Birthday',
    rating: 5,
    review:
      'I was skeptical at first, but the song was absolutely beautiful. My husband cried — and he never cries! The lyrics captured everything about us perfectly. This is hands down the most thoughtful gift I\'ve ever given.',
    color: 'from-orange-50 to-pink-50',
  },
  {
    name: 'Arjun Sharma',
    role: 'Gifted for his parents\' anniversary',
    avatar: '👨‍💼',
    occasion: 'Anniversary',
    rating: 5,
    review:
      'My parents\' 30th anniversary deserved something special. Adhyafy created a song that told their entire love story in 3 minutes. My mom framed the lyrics and plays it every morning. Worth every rupee.',
    color: 'from-pink-50 to-purple-50',
  },
  {
    name: 'Sneha Patel',
    role: 'Gifted for her best friend\'s graduation',
    avatar: '👩‍🎓',
    occasion: 'Graduation',
    rating: 5,
    review:
      'Literally the coolest thing I\'ve done. My bestie\'s graduation song had all our inside jokes, our hostel memories, everything. She played it at her graduation party and everyone wanted to know how to get one.',
    color: 'from-purple-50 to-orange-50',
  },
  {
    name: 'Rahul Menon',
    role: 'Gifted for his girlfriend on Valentine\'s',
    avatar: '👨‍❤️‍💋‍👨',
    occasion: 'Valentine\'s Day',
    rating: 5,
    review:
      'Forget boring cards and flowers — I got her a song. She said it was the most romantic thing anyone had ever done for her. The acoustic style I chose was perfect. 10/10 would recommend for any occasion.',
    color: 'from-rose-50 to-orange-50',
  },
  {
    name: 'Divya Nair',
    role: 'Gifted for a farewell party',
    avatar: '👩‍💻',
    occasion: 'Farewell',
    rating: 5,
    review:
      'My whole team clubbed together to get a farewell song for our manager who was retiring. The song was so touching and personal — it referenced projects we worked on, team jokes, everything. He was in tears.',
    color: 'from-violet-50 to-pink-50',
  },
  {
    name: 'Karthik Reddy',
    role: 'Gifted for his daughter\'s 1st birthday',
    avatar: '👨‍👧',
    occasion: 'Birthday',
    rating: 5,
    review:
      'As a new dad, I wanted something she could listen to when she grows up. Adhyafy made a lullaby about her birth story and our family. It\'s a time capsule in music form. Absolutely magical.',
    color: 'from-orange-50 to-violet-50',
  },
]

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-full px-4 py-2 mb-6">
            <span className="text-yellow-500">⭐</span>
            <span className="text-sm font-semibold text-yellow-700">Loved by Thousands</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Real Stories,{' '}
            <span className="gradient-text">Real Emotions</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Don't take our word for it — here's what gifters are saying.
          </p>
          {/* Aggregate rating */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <StarRating />
            <span className="font-bold text-gray-900">4.9 / 5</span>
            <span className="text-gray-400 text-sm">from 2,400+ reviews</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <div
              key={i}
              className={`rounded-3xl bg-gradient-to-br ${review.color} p-6 flex flex-col gap-4 border border-white shadow-md hover:shadow-lg transition-shadow`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-xl">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">{review.name}</div>
                    <div className="text-xs text-gray-500">{review.role}</div>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/70 text-pink-600">
                  {review.occasion}
                </span>
              </div>
              <StarRating count={review.rating} />
              <p className="text-sm text-gray-700 leading-relaxed">"{review.review}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
