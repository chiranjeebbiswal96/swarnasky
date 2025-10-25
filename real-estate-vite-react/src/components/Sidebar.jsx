import React from 'react'

export default function Sidebar({ collapsed, onSearch, filters, onFilterChange }) {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="filter-section">
        <h3>Search</h3>
        <input
          placeholder="Search title or location..."
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="filter-section">
        <h3>Filters</h3>
        <label>
          <input
            type="checkbox"
            checked={filters.priceBelow300}
            onChange={(e) => onFilterChange('priceBelow300', e.target.checked)}
          />
          Price below $300k
        </label>
        <label>
          <input
            type="checkbox"
            checked={filters.withPool}
            onChange={(e) => onFilterChange('withPool', e.target.checked)}
          />
          With pool (mock)
        </label>
      </div>
    </aside>
  )
}
