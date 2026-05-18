export default function AgentCard({ agent }) {
  return (
    <div className="agent-card">
      <div
        className="agent-initial-icon"
        style={{ background: agent.gradient }}
      >
        {agent.initial}
      </div>
      <div className="agent-name">{agent.name}</div>
      <div className="agent-role">{agent.role}</div>

      <div className="agent-info-list">
        <div className="agent-info-item">
          <i className="bi bi-geo-alt-fill"></i> {agent.area}
        </div>
        <div className="agent-info-item">
          <i className="bi bi-translate"></i> {agent.languages}
        </div>
        <div className="agent-info-item">
          <i className="bi bi-patch-check-fill"></i> {agent.license}
        </div>
        <div className="agent-info-item">
          <i className="bi bi-telephone-fill"></i> {agent.phone}
        </div>
        <div className="agent-info-item">
          <i className="bi bi-envelope-fill"></i> {agent.email}
        </div>
      </div>

      <div className="agent-stats">
        <div className="agent-stat">
          <div className="agent-stat-num">{agent.sales}</div>
          <div className="agent-stat-label">Sales</div>
        </div>
        <div className="agent-stat">
          <div className="agent-stat-num">{agent.exp}</div>
          <div className="agent-stat-label">Exp</div>
        </div>
        <div className="agent-stat">
          <div className="agent-stat-num">{agent.rating}</div>
          <div className="agent-stat-label">Rating</div>
        </div>
      </div>

      <div className="agent-contact">
        <a className="contact-btn" href={`tel:${agent.phoneHref}`} title="Call">
          <i className="bi bi-telephone"></i>
        </a>
        <a
          className="contact-btn"
          href={`https://wa.me/${agent.wa}`}
          target="_blank"
          rel="noreferrer"
          title="WhatsApp"
        >
          <i className="bi bi-whatsapp"></i>
        </a>
        <a className="contact-btn" href={`mailto:${agent.email}`} title="Email">
          <i className="bi bi-envelope"></i>
        </a>
      </div>
    </div>
  )
}
