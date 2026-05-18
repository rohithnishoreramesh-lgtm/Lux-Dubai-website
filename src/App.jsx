import { useState, useCallback } from 'react'
import Navbar              from './components/Navbar.jsx'
import Hero                from './components/Hero.jsx'
import StatsBar            from './components/StatsBar.jsx'
import SearchSection       from './components/SearchSection.jsx'
import PropertiesSection   from './components/PropertiesSection.jsx'
import AreasSection        from './components/AreasSection.jsx'
import AgentsSection       from './components/AgentsSection.jsx'
import TestimonialsSection from './components/TestimonialsSection.jsx'
import CTASection          from './components/CTASection.jsx'
import Footer              from './components/Footer.jsx'
import ContactModal        from './components/ContactModal.jsx'
import { useFadeUp }       from './hooks/useFadeUp.js'
import { PROPERTIES, BUDGET_RANGES } from './data.js'

export default function App() {
  const [modalOpen,     setModalOpen]     = useState(false)
  const [searchFilters, setSearchFilters] = useState(null)

  // Re-run fade-up observer after every render so newly rendered cards animate
  useFadeUp()

  // Called by SearchSection; returns the match count so the search box can
  // show the result summary message.
  const handleSearch = useCallback(({ type, area, budget }) => {
    const filters = { type, area, budget }
    setSearchFilters(filters)

    return PROPERTIES.filter((p) => {
      const typeMatch   = !type   || p.type === type
      const areaMatch   = !area   || p.area === area
      let budgetMatch   = !budget
      if (budget && BUDGET_RANGES[budget]) {
        const [min, max] = BUDGET_RANGES[budget]
        budgetMatch = p.price >= min && p.price <= max
      }
      return typeMatch && areaMatch && budgetMatch
    }).length
  }, [])

  return (
    <>
      <Navbar onContactClick={() => setModalOpen(true)} />
      <Hero   onContactClick={() => setModalOpen(true)} />
      <StatsBar />
      <SearchSection onSearch={handleSearch} />
      <PropertiesSection searchFilters={searchFilters} />
      <AreasSection />
      <AgentsSection />
      <TestimonialsSection />
      <CTASection onContactClick={() => setModalOpen(true)} />
      <Footer />
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
