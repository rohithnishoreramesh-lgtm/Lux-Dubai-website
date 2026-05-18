import { useEffect } from 'react'

/**
 * useFadeUp — attaches an IntersectionObserver that adds the .visible class
 * to every .fade-up element, triggering the CSS fade-up animation.
 * Must be called after the component mounts (runs on every render but
 * IntersectionObserver only fires once per element).
 */
export function useFadeUp() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  })
}
