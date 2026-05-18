import { useState, useCallback } from 'react'
import PropertyCard from './PropertyCard.jsx'
import { PROPERTIES, BUDGET_RANGES } from '../data.js'

const FILTERS = [
  { label: 'All',        value: 'all'        },
  { label: 'Apartments', value: 'apartment'  },
  { label: 'Villas',     value: 'villa'      },
  { label: 'Penthouses', value: 'penthouse'  },
  { label: 'Townhouses', value: 'townhouse'  },
]

export default function PropertiesSection({ searchFilters }) {
  const [activeFilter, setActiveFilter] = useState('all')

  // Determine which properties to show based on filter tab OR search
  const visibleProperties = PROPERTIES.filter((p) => {
    // If search filters are active, use those
    if (searchFilters) {
      const { type, area, budget } = searchFilters
      const typeMatch   = !type   || p.type === type
      const areaMatch   = !area   || p.area === area
      let budgetMatch   = !budget
      if (budget && BUDGET_RANGES[budget]) {
        const [min, max] = BUDGET_RANGES[budget]
        budgetMatch = p.price >= min && p.price <= max
      }
      return typeMatch && areaMatch && budgetMatch
    }
    // Otherwise use the filter tab
    return activeFilter === 'all' || p.type === activeFilter
  })

  const handleFilter = (value) => {
    setActiveFilter(value)
  }

  return (
    <section id="properties" style={{ background: 'var(--dark)' }}>
      <div className="container">
        {/* Header */}
        <div className="row align-items-end mb-4 fade-up">
          <div className="col-md-7">
            <div className="section-label">Featured Listings</div>
            <h2 className="section-title">
              Premium <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Properties</em>
            </h2>
            <p className="section-subtitle">
              Hand-picked luxury homes in Dubai's most sought-after communities.
            </p>
          </div>
          <div className="col-md-5 text-md-end mt-3 mt-md-0">
            <a href="#" className="gold" style={{ fontSize: '0.9rem' }}>
              View All Properties <i className="bi bi-arrow-right ms-1"></i>
            </a>
          </div>
        </div>

        {/* Filter Tabs — hidden when a search is active */}
        {!searchFilters && (
          <div className="filter-tabs fade-up">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                className={`filter-btn${activeFilter === f.value ? ' active' : ''}`}
                onClick={() => handleFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {/* Cards Grid */}
        <div className="row g-4">
          {visibleProperties.map((property) => (
            <div
              key={property.id}
              className="col-md-6 col-lg-4 property-item fade-up"
            >
              <PropertyCard property={property} />
            </div>
          ))}

          {visibleProperties.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)', width: '100%' }}>
              <i
                className="bi bi-search"
                style={{ fontSize: '2rem', color: 'var(--gold)', display: 'block', marginBottom: '12px' }}
              ></i>
              No properties found matching your criteria. Try adjusting your filters.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
