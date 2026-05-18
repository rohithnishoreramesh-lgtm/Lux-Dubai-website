export default function CTASection({ onContactClick }) {
  return (
    <div className="cta-section" id="about">
      <div className="container fade-up">
        <h2>
          Ready to Find Your{' '}
          <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>
            Perfect Home?
          </em>
        </h2>
        <p>
          Whether you're buying, selling, or investing — our experts are
          available 7 days a week to guide you through every step.
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-3">
          <button className="btn-gold" onClick={onContactClick}>
            <i className="bi bi-envelope me-2"></i>Get in Touch
          </button>
          <a className="btn-outline-gold" href="tel:+97140000000">
            <i className="bi bi-telephone me-2"></i>+971 4 000 0000
          </a>
        </div>
      </div>
    </div>
  )
}
