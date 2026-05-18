import { useEffect } from 'react'

export default function Navbar({ onContactClick }) {
  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector('.navbar')
      if (!navbar) return
      navbar.style.boxShadow =
        window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,0.5)' : 'none'
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <a className="navbar-brand" href="#">
          Lux<span>Dubai</span>
        </a>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
          aria-controls="navMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list text-white fs-4"></i>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                style={{ border: 'none', background: 'none' }}
                onClick={() => scrollTo('properties')}
              >
                Properties
              </button>
            </li>
            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                style={{ border: 'none', background: 'none' }}
                onClick={() => scrollTo('areas')}
              >
                Areas
              </button>
            </li>
            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                style={{ border: 'none', background: 'none' }}
                onClick={() => scrollTo('agents')}
              >
                Agents
              </button>
            </li>
            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                style={{ border: 'none', background: 'none' }}
                onClick={() => scrollTo('about')}
              >
                About
              </button>
            </li>
            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <button className="nav-link btn-nav" onClick={onContactClick}>
                Contact Us
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
