export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="footer-brand">
              Lux<span>Dubai</span>
            </div>
            <p className="footer-desc">
              Dubai's most trusted luxury real estate agency. We match
              discerning buyers and investors with exceptional properties across
              the emirate.
            </p>
          </div>
          <div className="col-md-2">
            <div className="footer-title">Properties</div>
            <a className="footer-link" href="#">For Sale</a>
            <a className="footer-link" href="#">For Rent</a>
            <a className="footer-link" href="#">New Launch</a>
            <a className="footer-link" href="#">Off Plan</a>
          </div>
          <div className="col-md-2">
            <div className="footer-title">Areas</div>
            <a className="footer-link" href="#">Downtown</a>
            <a className="footer-link" href="#">Palm Jumeirah</a>
            <a className="footer-link" href="#">Marina</a>
            <a className="footer-link" href="#">Business Bay</a>
          </div>
          <div className="col-md-4">
            <div className="footer-title">Contact Us</div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <i className="bi bi-geo-alt gold me-2"></i>
              Office 4201, Burj Al Arab Tower, Dubai, UAE
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <i className="bi bi-telephone gold me-2"></i>+971 4 000 0000
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <i className="bi bi-envelope gold me-2"></i>
              <a href="mailto:hello@luxdubai.ae" className="footer-email-link">
                hello@luxdubai.ae
              </a>
            </p>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="d-flex flex-wrap justify-content-between align-items-center">
          <p className="footer-bottom mb-0">
            © 2026 LuxDubai Realty. All rights reserved.
          </p>
          <div className="social-icons">
            <a href="#" aria-label="Instagram">
              <i className="bi bi-instagram"></i>
            </a>
            <a href="#" aria-label="LinkedIn">
              <i className="bi bi-linkedin"></i>
            </a>
            <a href="#" aria-label="Facebook">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="#" aria-label="Twitter / X">
              <i className="bi bi-twitter-x"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
