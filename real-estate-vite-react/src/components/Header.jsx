import React from 'react'

export default function Header({ onToggleSidebar }) {
  return (
    <header className="site-header">
      <div className="logo">RealEstate<span>Pro</span></div>
      <nav className="nav-links">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>
      <button className="sidebar-toggle" onClick={onToggleSidebar} title="Toggle filters">
        <i className="fa fa-bars" />
      </button>
    </header>
  )
}
