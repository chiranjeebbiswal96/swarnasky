import React from 'react'

export default function ToggleView({ view, setView }) {
  return (
    <div className="view-toggle">
      <button
        className={view === 'grid' ? 'active' : ''}
        onClick={() => setView('grid')}
        title="Grid view"
      >
        <i className="fa fa-th" />
      </button>
      <button
        className={view === 'list' ? 'active' : ''}
        onClick={() => setView('list')}
        title="List view"
      >
        <i className="fa fa-list" />
      </button>
    </div>
  )
}
