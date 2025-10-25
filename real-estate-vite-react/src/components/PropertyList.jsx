import React from 'react'

export default function PropertyList({ property }) {
  return (
    <article className="property-list-item">
      <img src={property.image} alt={property.title} />
      <div className="list-body">
        <h4>{property.title}</h4>
        <p className="location"><i className="fa fa-map-marker-alt" /> {property.location}</p>
        <p className="description">{property.description}</p>
        <div className="list-footer">
          <span className="price">{property.price}</span>
          <button className="btn-primary">View</button>
        </div>
      </div>
    </article>
  )
}
