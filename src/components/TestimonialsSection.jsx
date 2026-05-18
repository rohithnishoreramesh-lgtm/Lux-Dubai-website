import { TESTIMONIALS } from '../data.js'

export default function TestimonialsSection() {
  return (
    <section className="testimonial-section">
      <div className="container">
        <div className="text-center mb-5 fade-up">
          <div className="section-label">Client Stories</div>
          <h2 className="section-title">
            What Our Clients{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Say</em>
          </h2>
        </div>
        <div className="row g-4">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="col-md-4 fade-up">
              <div className="testimonial-card">
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <img src={t.image} alt={t.name} />
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-location">{t.location}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
