import { useEffect, useRef, useState } from 'react'
import { STATS } from '../data.js'

function useCounter(target, isActive) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!isActive) return
    let current = 0
    const step = target / 80
    const timer = setInterval(() => {
      current += step
      if (current >= target) {
        current = target
        clearInterval(timer)
      }
      setValue(Math.floor(current))
    }, 20)
    return () => clearInterval(timer)
  }, [isActive, target])

  return value
}

function StatItem({ stat, isActive }) {
  const value = useCounter(stat.target, isActive)
  return (
    <div className="col-6 col-md-3 stat-item">
      <div className="stat-number">{value}+</div>
      <div className="stat-label">{stat.label}</div>
    </div>
  )
}

export default function StatsBar() {
  const [animated, setAnimated] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [animated])

  return (
    <div className="stats-bar" id="statsBar" ref={ref}>
      <div className="container">
        <div className="row text-center g-4">
          {STATS.map((stat) => (
            <StatItem key={stat.id} stat={stat} isActive={animated} />
          ))}
        </div>
      </div>
    </div>
  )
}
