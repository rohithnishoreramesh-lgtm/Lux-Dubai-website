import { AREAS } from '../data.js'

export default function AreasSection() {
  return (
    <section className="areas-section" id="areas">
      <div className="container">
        <div className="text-center mb-5 fade-up">
          <div className="section-label">Explore by Location</div>
          <h2 className="section-title">
            Popular <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Areas</em>
          </h2>
        </div>
        <div className="row g-4">
          {AREAS.map((area) => (
            <div key={area.id} className={`${area.colClass} fade-up`}>
              <div className="area-card" style={area.height ? { height: area.height } : {}}>
                <img src={area.image} alt={area.name} />
                <div className="area-overlay">
                  <div className="area-name">{area.name}</div>
                  <div className="area-count">{area.count}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
