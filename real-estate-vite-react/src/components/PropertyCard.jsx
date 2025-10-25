import React from 'react'

export default function PropertyCard({ property }) {
  return (
    <article className="property-card">
      <div className="img-wrap">
        <img src={property.image} alt={property.title} />
      </div>
      <div className="card-body">
        <h4>{property.title}</h4>
        <p className="location"><i className="fa fa-map-marker-alt"></i> {property.location}</p>
        <p className="price">{property.price}</p>
      </div>
    </article>
  )
}
