export default function Hero({ onContactClick }) {
  const scrollToProperties = () => {
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="home">
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="hero-badge">Dubai's Premier Real Estate</div>
            <h1>
              Find Your <em>Dream</em>
              <br />
              Home in Dubai
            </h1>
            <p>
              Discover luxury apartments, villas, and penthouses across Dubai's
              most iconic neighbourhoods — Downtown, Palm Jumeirah, and beyond.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button className="btn-gold" onClick={scrollToProperties}>
                Explore Properties
              </button>
              <button className="btn-outline-gold" onClick={onContactClick}>
                <i className="bi bi-telephone me-2"></i>Talk to an Agent
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
