import { useState } from 'react'

export default function PropertyCard({ property }) {
  const [liked, setLiked] = useState(false)

  return (
    <div className="property-card">
      <div className="property-img-wrap">
        <img src={property.image} alt={property.alt} />
        <span
          className="property-badge"
          style={property.badgeColor ? { background: property.badgeColor } : {}}
        >
          {property.badge}
        </span>
        <button
          className={`property-like${liked ? ' liked' : ''}`}
          onClick={() => setLiked((prev) => !prev)}
          aria-label={liked ? 'Remove from favourites' : 'Add to favourites'}
        >
          <i className={liked ? 'bi bi-heart-fill' : 'bi bi-heart'}></i>
        </button>
      </div>
      <div className="property-body">
        <div className="property-location">
          <i className="bi bi-geo-alt-fill"></i>
          {property.area}
        </div>
        <div className="property-title">{property.title}</div>
        <div className="property-price">
          {property.priceDisplay} <span>{property.priceNote}</span>
        </div>
        <div className="property-features">
          <div className="feat">
            <i className="bi bi-door-open"></i> {property.beds}
          </div>
          <div className="feat">
            <i className="bi bi-droplet"></i> {property.baths}
          </div>
          <div className="feat">
            <i className="bi bi-arrows-fullscreen"></i> {property.size}
          </div>
        </div>
      </div>
    </div>
  )
}
