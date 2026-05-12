import { useEffect, useState } from 'react'
import './index.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AudioDemo from './components/AudioDemo'
import HowItWorks from './components/HowItWorks'
import OccasionSelector from './components/OccasionSelector'
import SongCreationForm from './components/SongCreationForm'
import Pricing from './components/Pricing'
import OrderLookup from './components/OrderLookup'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import ConfirmationScreen from './components/ConfirmationScreen'
import AdminPortal from './components/AdminPortal'
import { createSongOrder } from './lib/api'

export default function App() {
  const [showForm, setShowForm] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [selectedOccasion, setSelectedOccasion] = useState(null)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [orderData, setOrderData] = useState(null)
  const [isAdminView, setIsAdminView] = useState(window.location.hash === '#admin')
  const [isOrdersView, setIsOrdersView] = useState(window.location.hash === '#orders')

  useEffect(() => {
    const onHashChange = () => {
      setIsAdminView(window.location.hash === '#admin')
      setIsOrdersView(window.location.hash === '#orders')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const handleCreateSong = () => {
    setShowForm(false)
    setShowConfirmation(false)
    window.requestAnimationFrame(() => {
      document.getElementById('occasions')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const handleSelectOccasion = (occasion) => {
    setSelectedOccasion(occasion)
    setShowForm(true)
  }

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan)
    setShowForm(true)
  }

  const handleFormSubmit = async (data) => {
    const { order } = await createSongOrder(data)

    setOrderData({
      ...data,
      ...order,
    })
    setShowForm(false)
    setShowConfirmation(true)
  }

  const handleReset = () => {
    setShowForm(false)
    setShowConfirmation(false)
    setSelectedOccasion(null)
    setSelectedPlan(null)
    setOrderData(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      {isAdminView ? (
        <AdminPortal />
      ) : isOrdersView ? (
        <>
          <Navbar onCreateSong={handleCreateSong} />
          <OrderLookup />
          <Footer />
        </>
      ) : (
        <>
      <Navbar onCreateSong={handleCreateSong} />

      <main>
        <Hero onCreateSong={handleCreateSong} />
        <AudioDemo />
        <HowItWorks />
        <OccasionSelector onSelectOccasion={handleSelectOccasion} />
        <Pricing onSelectPlan={handleSelectPlan} />
        <Testimonials />
      </main>

      <Footer />

      {showForm && !showConfirmation && (
        <SongCreationForm
          initialOccasion={selectedOccasion}
          selectedPlan={selectedPlan}
          onSubmit={handleFormSubmit}
          onBack={() => setShowForm(false)}
        />
      )}

      {showConfirmation && (
        <ConfirmationScreen
          orderData={orderData}
          onReset={handleReset}
        />
      )}
        </>
      )}
    </div>
  )
}
