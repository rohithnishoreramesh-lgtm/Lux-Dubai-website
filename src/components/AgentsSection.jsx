import AgentCard from './AgentCard.jsx'
import { AGENTS } from '../data.js'

export default function AgentsSection() {
  return (
    <section className="agent-section" id="agents">
      <div className="container">
        <div className="text-center mb-5 fade-up">
          <div className="section-label">Our Experts</div>
          <h2 className="section-title">
            Meet Our <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Agents</em>
          </h2>
          <p className="section-subtitle mx-auto mt-2">
            Our team of certified real estate professionals is ready to help you
            find your perfect home.
          </p>
        </div>
        <div className="row g-4">
          {AGENTS.map((agent) => (
            <div key={agent.id} className="col-md-6 col-lg-3 fade-up">
              <AgentCard agent={agent} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
