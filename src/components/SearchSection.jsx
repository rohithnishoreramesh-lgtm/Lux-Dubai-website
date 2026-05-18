import { useState } from 'react'
import { BUDGET_RANGES } from '../data.js'

export default function SearchSection({ onSearch }) {
  const [type, setType]     = useState('')
  const [area, setArea]     = useState('')
  const [budget, setBudget] = useState('')
  const [msg, setMsg]       = useState('')

  const handleSearch = () => {
    if (!type && !area && !budget) {
      setMsg('⚠️ Please select at least one filter to search.')
      return
    }

    const budgetLabel = budget
      ? document.getElementById('searchBudget').options[
          document.getElementById('searchBudget').selectedIndex
        ].text + ' AED'
      : ''

    const results = onSearch({ type, area, budget })

    let message = `🔍 Found ${results} propert${results === 1 ? 'y' : 'ies'}`
    if (type)   message += ` · Type: ${type}`
    if (area)   message += ` · Area: ${area}`
    if (budget) message += ` · Budget: ${budgetLabel}`
    setMsg(message)

    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="search-section">
      <div className="container">
        <div className="search-box">
          <h4>
            <i className="bi bi-search me-2 gold"></i>Search Properties
          </h4>
          <div className="row g-3">
            <div className="col-md-3">
              <select
                className="form-select"
                id="searchType"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="">Property Type</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="penthouse">Penthouse</option>
                <option value="townhouse">Townhouse</option>
              </select>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              >
                <option value="">Area / Location</option>
                <option value="Downtown Dubai">Downtown Dubai</option>
                <option value="Palm Jumeirah">Palm Jumeirah</option>
                <option value="Dubai Marina">Dubai Marina</option>
                <option value="Business Bay">Business Bay</option>
                <option value="Jumeirah">Jumeirah</option>
              </select>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                id="searchBudget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              >
                <option value="">Budget (AED)</option>
                <option value="under1m">Under 1M</option>
                <option value="1m-3m">1M – 3M</option>
                <option value="3m-5m">3M – 5M</option>
                <option value="5m-10m">5M – 10M</option>
                <option value="10m+">10M+</option>
              </select>
            </div>
            <div className="col-md-3">
              <button
                className="btn-gold w-100"
                style={{ padding: '12px' }}
                onClick={handleSearch}
              >
                <i className="bi bi-search me-2"></i>Search Now
              </button>
            </div>
          </div>
          {msg && (
            <div className="mt-3" style={{ fontSize: '0.9rem', color: 'var(--gold)' }}>
              {msg}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export { BUDGET_RANGES }
