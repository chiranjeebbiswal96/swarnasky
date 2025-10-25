import React, { useState, useMemo } from 'react'
import propertiesData from './data/properties'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import ToggleView from './components/ToggleView'
import PropertyCard from './components/PropertyCard'
import PropertyList from './components/PropertyList'

export default function App() {
  const [view, setView] = useState('grid')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({ priceBelow300: false, withPool: false })

  const filtered = useMemo(() => {
    let list = propertiesData
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
      )
    }
    if (filters.priceBelow300) {
      list = list.filter((p) => {
        const num = Number(p.price.replace(/[^0-9]/g, ''))
        return num <= 300000
      })
    }
    if (filters.withPool) {
      list = list.filter((p) => Number(p.price.replace(/[^0-9]/g, '')) > 900000)
    }
    return list
  }, [query, filters])

  const handleFilterChange = (key, val) => setFilters((s) => ({ ...s, [key]: val }))

  return (
    <div className="app-root">
      <Header onToggleSidebar={() => setSidebarCollapsed((s) => !s)} />
      <div className="layout">
        <Sidebar
          collapsed={sidebarCollapsed}
          onSearch={setQuery}
          filters={filters}
          onFilterChange={handleFilterChange}
        />
        <main className={`main ${sidebarCollapsed ? 'full' : ''}`}>
          <div className="toolbar">
            <h2>Properties</h2>
            <div className="toolbar-right">
              <ToggleView view={view} setView={setView} />
            </div>
          </div>

          <section className={`listings ${view}`}>
            {filtered.length === 0 && <p className="no-results">No properties found.</p>}

            {view === 'grid' && (
              <div className="grid">
                {filtered.map((p) => (
                  <PropertyCard property={p} key={p.id} />
                ))}
              </div>
            )}

            {view === 'list' && (
              <div className="list">
                {filtered.map((p) => (
                  <PropertyList property={p} key={p.id} />
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}
