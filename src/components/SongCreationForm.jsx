import { useState } from 'react'

const MUSIC_STYLES = [
  { id: 'pop', label: 'Pop', emoji: '🎤' },
  { id: 'acoustic', label: 'Acoustic', emoji: '🎸' },
  { id: 'hiphop', label: 'Hip-Hop', emoji: '🎧' },
  { id: 'rnb', label: 'R&B', emoji: '🎷' },
  { id: 'classical', label: 'Classical', emoji: '🎻' },
  { id: 'country', label: 'Country', emoji: '🤠' },
  { id: 'bollywood', label: 'Bollywood', emoji: '🎬' },
  { id: 'jazz', label: 'Jazz', emoji: '🎺' },
]

const LANGUAGES = [
  'English', 'Hindi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Bengali', 'Spanish', 'French', 'Other'
]

const MOODS = [
  { id: 'happy', label: 'Happy & Upbeat', emoji: '😄' },
  { id: 'emotional', label: 'Emotional & Heartfelt', emoji: '🥹' },
  { id: 'romantic', label: 'Romantic & Sweet', emoji: '😍' },
  { id: 'funny', label: 'Fun & Playful', emoji: '😂' },
  { id: 'powerful', label: 'Powerful & Inspiring', emoji: '💪' },
]

const STEPS = [
  { id: 1, label: 'Recipient', icon: '👤' },
  { id: 2, label: 'Their Story', icon: '📖' },
  { id: 3, label: 'Music Style', icon: '🎵' },
  { id: 4, label: 'Review', icon: '✅' },
]

function toDateInputValue(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const today = new Date()
const tomorrow = new Date(today)
tomorrow.setDate(today.getDate() + 1)
const TODAY_INPUT_VALUE = toDateInputValue(today)
const TOMORROW_INPUT_VALUE = toDateInputValue(tomorrow)

export default function SongCreationForm({ initialOccasion, selectedPlan, onSubmit, onBack }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    recipientName: '',
    senderName: '',
    senderEmail: '',
    occasion: initialOccasion || '',
    relationship: '',
    story: '',
    favoriteMemory: '',
    traits: '',
    musicStyle: '',
    mood: '',
    language: 'English',
    plan: selectedPlan || 'standard',
    deliveryDate: '',
  })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }))

  const validate = (s) => {
    const e = {}
    if (s === 1) {
      if (!form.recipientName.trim()) e.recipientName = 'Recipient name is required'
      if (!form.senderName.trim()) e.senderName = 'Your name is required'
      if (!form.senderEmail.trim()) e.senderEmail = 'Email is required'
      else if (!/^\S+@\S+\.\S+$/.test(form.senderEmail)) e.senderEmail = 'Enter a valid email'
      if (!form.relationship.trim()) e.relationship = 'Relationship is required'
    }
    if (s === 2) {
      if (form.story.trim().length < 30) e.story = 'Please share at least 30 characters about them'
    }
    if (s === 3) {
      if (!form.musicStyle) e.musicStyle = 'Please select a music style'
      if (!form.mood) e.mood = 'Please select a mood'
    }
    if (s === 4) {
      if (!form.deliveryDate) e.deliveryDate = 'Please choose a delivery date'
      else if (form.deliveryDate <= TODAY_INPUT_VALUE) e.deliveryDate = 'Please choose a date after today'
    }
    return e
  }

  const next = async () => {
    const e = validate(step)
    if (Object.keys(e).length > 0) { setErrors(e); return }
    setErrors({})
    setSubmitError('')
    if (step < 4) setStep(s => s + 1)
    else {
      try {
        setIsSubmitting(true)
        await onSubmit(form)
      } catch (error) {
        setSubmitError(error.message || 'Could not create your order. Please try again.')
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  const back = () => {
    if (step === 1) onBack()
    else setStep(s => s - 1)
  }

  const inputClass = (field) =>
    `w-full border-2 rounded-2xl px-4 py-3 text-sm text-gray-800 transition-all placeholder:text-gray-400 ${
      errors[field] ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white focus:border-pink-400'
    }`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="gradient-bg p-6 rounded-t-3xl">
          <div className="flex items-center justify-between mb-4">
            <button onClick={back} className="text-white/80 hover:text-white flex items-center gap-1 text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <span className="text-white/80 text-xs font-medium">Step {step} of 4</span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1.5 bg-white/30 rounded-full mb-5">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>

          {/* Step indicators */}
          <div className="flex justify-between">
            {STEPS.map(s => (
              <div key={s.id} className={`flex flex-col items-center gap-1 ${s.id <= step ? 'opacity-100' : 'opacity-40'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm
                  ${s.id < step ? 'bg-white text-pink-500' : s.id === step ? 'bg-white/30 text-white border-2 border-white' : 'bg-white/20 text-white'}`}>
                  {s.id < step ? '✓' : s.icon}
                </div>
                <span className="text-white text-[10px] font-medium hidden sm:block">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8">
          {/* Step 1: Recipient */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-1">Who's the lucky recipient? 👤</h3>
                <p className="text-sm text-gray-500">Tell us who this song is for.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Recipient's Name *</label>
                  <input
                    className={inputClass('recipientName')}
                    placeholder="e.g. Priya, Arjun..."
                    value={form.recipientName}
                    onChange={e => set('recipientName', e.target.value)}
                  />
                  {errors.recipientName && <p className="text-red-500 text-xs mt-1">{errors.recipientName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Your Name *</label>
                  <input
                    className={inputClass('senderName')}
                    placeholder="e.g. Ravi, Anjali..."
                    value={form.senderName}
                    onChange={e => set('senderName', e.target.value)}
                  />
                  {errors.senderName && <p className="text-red-500 text-xs mt-1">{errors.senderName}</p>}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Your Email *</label>
                <input
                  className={inputClass('senderEmail')}
                  placeholder="e.g. ravi@example.com"
                  value={form.senderEmail}
                  onChange={e => set('senderEmail', e.target.value)}
                />
                {errors.senderEmail && <p className="text-red-500 text-xs mt-1">{errors.senderEmail}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Your Relationship *</label>
                <input
                  className={inputClass('relationship')}
                  placeholder="e.g. Best friend, Partner, Parent, Sibling..."
                  value={form.relationship}
                  onChange={e => set('relationship', e.target.value)}
                />
                {errors.relationship && <p className="text-red-500 text-xs mt-1">{errors.relationship}</p>}
              </div>
            </div>
          )}

          {/* Step 2: Story */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-1">Tell us their story 📖</h3>
                <p className="text-sm text-gray-500">The more you share, the more personal and powerful your song will be.</p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Their Story / Your Message *
                  <span className="text-gray-400 font-normal ml-1">({form.story.length} chars)</span>
                </label>
                <textarea
                  rows={5}
                  className={inputClass('story')}
                  placeholder="Share memories, inside jokes, what makes them special, what you want the song to say... The more details, the better!"
                  value={form.story}
                  onChange={e => set('story', e.target.value)}
                />
                {errors.story && <p className="text-red-500 text-xs mt-1">{errors.story}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">A Favorite Memory Together (optional)</label>
                <textarea
                  rows={3}
                  className={inputClass('favoriteMemory')}
                  placeholder="e.g. That road trip to Goa in 2021 where we got lost but it became our best adventure..."
                  value={form.favoriteMemory}
                  onChange={e => set('favoriteMemory', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">3 Words That Describe Them (optional)</label>
                <input
                  className={inputClass('traits')}
                  placeholder="e.g. Funny, caring, adventurous"
                  value={form.traits}
                  onChange={e => set('traits', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 3: Music Style */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-1">Choose the vibe 🎵</h3>
                <p className="text-sm text-gray-500">Pick a music style and mood that fits the moment.</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-3">Music Style *</label>
                <div className="grid grid-cols-4 gap-2">
                  {MUSIC_STYLES.map(style => (
                    <button
                      key={style.id}
                      onClick={() => set('musicStyle', style.id)}
                      className={`p-3 rounded-2xl border-2 text-center transition-all ${
                        form.musicStyle === style.id
                          ? 'border-pink-400 bg-pink-50'
                          : 'border-gray-100 hover:border-pink-200'
                      }`}
                    >
                      <div className="text-2xl mb-1">{style.emoji}</div>
                      <div className="text-xs font-semibold text-gray-700">{style.label}</div>
                    </button>
                  ))}
                </div>
                {errors.musicStyle && <p className="text-red-500 text-xs mt-2">{errors.musicStyle}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-3">Song Mood *</label>
                <div className="space-y-2">
                  {MOODS.map(mood => (
                    <button
                      key={mood.id}
                      onClick={() => set('mood', mood.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-2xl border-2 text-left transition-all ${
                        form.mood === mood.id
                          ? 'border-pink-400 bg-pink-50'
                          : 'border-gray-100 hover:border-pink-200'
                      }`}
                    >
                      <span className="text-xl">{mood.emoji}</span>
                      <span className="text-sm font-semibold text-gray-700">{mood.label}</span>
                      {form.mood === mood.id && (
                        <svg className="w-4 h-4 text-pink-500 ml-auto" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
                {errors.mood && <p className="text-red-500 text-xs mt-2">{errors.mood}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Preferred Language</label>
                <select
                  className={inputClass('language')}
                  value={form.language}
                  onChange={e => set('language', e.target.value)}
                >
                  {LANGUAGES.map(lang => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-1">Review Your Order ✅</h3>
                <p className="text-sm text-gray-500">Everything look good? Hit submit and we'll get composing!</p>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'For', value: form.recipientName },
                  { label: 'From', value: form.senderName },
                  { label: 'Email', value: form.senderEmail },
                  { label: 'Relationship', value: form.relationship },
                  { label: 'Occasion', value: form.occasion },
                  { label: 'Music Style', value: MUSIC_STYLES.find(s => s.id === form.musicStyle)?.label },
                  { label: 'Mood', value: MOODS.find(m => m.id === form.mood)?.label },
                  { label: 'Language', value: form.language },
                ].map(row => (
                  <div key={row.label} className="flex items-start justify-between py-2 border-b border-gray-100">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{row.label}</span>
                    <span className="text-sm font-semibold text-gray-800 text-right max-w-xs">{row.value || '—'}</span>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 rounded-2xl p-4">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Their Story</div>
                <p className="text-sm text-gray-700 leading-relaxed line-clamp-4">{form.story}</p>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-pink-50 border border-pink-200 rounded-2xl p-4 flex items-center gap-3">
                <span className="text-2xl">📅</span>
                <div className="flex-1">
                  <label className="block text-sm font-bold text-gray-800 mb-1.5" htmlFor="deliveryDate">
                    When do you want your song?
                  </label>
                  <input
                    id="deliveryDate"
                    type="date"
                    min={TOMORROW_INPUT_VALUE}
                    value={form.deliveryDate}
                    onChange={e => set('deliveryDate', e.target.value)}
                    className={inputClass('deliveryDate')}
                  />
                  <div className="text-xs text-gray-500 mt-1.5">Choose any date after today.</div>
                  {errors.deliveryDate && <p className="text-red-500 text-xs mt-1">{errors.deliveryDate}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Footer buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={back}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-800 font-medium text-sm transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              {step === 1 ? 'Cancel' : 'Back'}
            </button>
            <button
              onClick={next}
              disabled={isSubmitting}
              className="btn-gradient rounded-full px-8 py-3 text-sm font-bold shadow-lg shadow-pink-200/40"
            >
              <span>{isSubmitting ? 'Creating Order...' : step === 4 ? '🎵 Submit My Order' : 'Continue →'}</span>
            </button>
          </div>
          {submitError && (
            <p className="text-red-500 text-sm mt-4 text-right">{submitError}</p>
          )}
        </div>
      </div>
    </div>
  )
}
