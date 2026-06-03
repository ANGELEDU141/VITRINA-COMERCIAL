import { useMemo, useState } from 'react'
import companies from './data/companies.json'
import './App.css'

const categories = ['Todos', 'Empresas', 'Personas', 'Restaurantes']
const cartillaTabs = ['Perfil', 'Servicios', 'Galería', 'Ubicación', 'Contacto']

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

function App() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [query, setQuery] = useState('')
  const [selectedCompany, setSelectedCompany] = useState(null)

  const filteredCompanies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return companies.filter((company) => {
      const matchesCategory =
        activeCategory === 'Todos' || company.category === activeCategory
      const haystack = [
        company.name,
        company.category,
        company.subcategory,
        company.summary,
        company.specialty,
      ]
        .join(' ')
        .toLowerCase()

      return matchesCategory && (!normalizedQuery || haystack.includes(normalizedQuery))
    })
  }, [activeCategory, query])

  const categoryCounts = useMemo(
    () =>
      categories.reduce((accumulator, category) => {
        accumulator[category] =
          category === 'Todos'
            ? companies.length
            : companies.filter((company) => company.category === category).length
        return accumulator
      }, {}),
    [],
  )

  return (
    <div className="directory-app">
      <header className="topbar">
        <a className="brand" href="#catalogo" aria-label="Ir al catálogo IPEIS">
          <span className="brand-logo">IPEIS</span>
          <span>
            <strong>Vitrina Empresarial</strong>
            <small>Directorio comercial digital</small>
          </span>
        </a>

        <form className="search" role="search" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="directory-search">Buscar empresas, personas o restaurantes</label>
          <input
            id="directory-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por nombre, rubro o especialidad"
          />
        </form>
      </header>

      <main className="workspace" id="catalogo">
        <aside className="sidebar" aria-label="Categorías del directorio">
          <div className="sidebar-intro">
            <span className="eyebrow">Categorías</span>
            <h1>Encuentra aliados comerciales de IPEIS.</h1>
          </div>

          <nav className="category-nav">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? 'active' : ''}
                onClick={() => setActiveCategory(category)}
              >
                <span>{category}</span>
                <small>{categoryCounts[category]}</small>
              </button>
            ))}
          </nav>

          <div className="sidebar-note">
            <b>Presentación frontend</b>
            <span>Datos locales JSON · React + Vite · web y móvil</span>
          </div>
        </aside>

        <section className="content-panel" aria-labelledby="directory-title">
          <div className="content-heading">
            <div>
              <span className="eyebrow">Directorio activo</span>
              <h2 id="directory-title">{filteredCompanies.length} perfiles disponibles</h2>
            </div>
            <p>
              Selecciona una tarjeta para abrir la cartilla en documento o revisar los datos básicos del cliente.
            </p>
          </div>

          <div className="company-grid">
            {filteredCompanies.map((company) => (
              <article className="company-card" key={company.id}>
                <button type="button" onClick={() => setSelectedCompany(company)}>
                  <LogoBlock company={company} />
                  <span className="pill">{company.category}</span>
                  <h3>{company.name}</h3>
                  <p>{company.summary}</p>
                  <div className="card-footer">
                    <span>{company.subcategory}</span>
                    <strong>{company.hasCartilla ? 'Ver cartilla' : 'Ver datos'}</strong>
                  </div>
                </button>
              </article>
            ))}
          </div>

          {filteredCompanies.length === 0 && (
            <div className="empty-state" role="status">
              <b>No hay resultados para “{query}”.</b>
              <span>Prueba con otro rubro o limpia la búsqueda.</span>
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <span>Datos de la empresa IPEIS</span>
        <span>Implementación frontend: S/650 · Entrega estimada: 7 días</span>
      </footer>

      {selectedCompany && (
        <CompanyModal company={selectedCompany} onClose={() => setSelectedCompany(null)} />
      )}
    </div>
  )
}

function LogoBlock({ company }) {
  if (company.logo) {
    return <img className="logo-block image" src={company.logo} alt={`Logo de ${company.name}`} loading="lazy" />
  }

  return (
    <div className="logo-block" aria-label={`Espacio para logo de ${company.name}`}>
      <span>{getInitials(company.name)}</span>
    </div>
  )
}

function CompanyModal({ company, onClose }) {
  const whatsappMessage = encodeURIComponent(
    `Hola, vi el perfil de ${company.name} en la Vitrina Empresarial de IPEIS y deseo más información.`,
  )
  const whatsappUrl = `https://wa.me/${company.phone}?text=${whatsappMessage}`

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className={`modal ${company.hasCartilla ? 'document-modal' : 'profile-modal'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="close-button" type="button" onClick={onClose} aria-label="Cerrar perfil">
          ×
        </button>

        {company.hasCartilla ? (
          <>
            <div className="document-header">
              <span className="eyebrow">Cliente con cartilla</span>
              <h2 id="modal-title">{company.cartillaTitle}</h2>
            </div>
            <div className="document-frame">
              <iframe
                title={`Cartilla de ${company.name}`}
                srcDoc={company.cartillaHtml}
                loading="lazy"
              />
            </div>
            <nav className="document-tabs" aria-label="Navegación interna de cartilla">
              {cartillaTabs.map((tab, index) => (
                <button className={index === 0 ? 'active' : ''} type="button" key={tab}>
                  {tab}
                </button>
              ))}
            </nav>
          </>
        ) : (
          <>
            <div className="profile-details">
              <div>
                <span className="eyebrow">Cliente sin cartilla</span>
                <h2 id={modalTitleId}>{company.name}</h2>
                <p>{company.summary}</p>
              </div>
              <dl>
                <InfoItem label="Dirección" value={company.address} />
                <InfoItem label="Experiencia" value={company.experience} />
                <InfoItem label="Especialización" value={company.specialty} />
                <InfoItem label="Contacto" value={company.contact} />
                <InfoItem label="Locales" value={company.locales} />
                <InfoItem label="Horario" value={company.hours} />
              </dl>
            </div>
            <div className="reference-panel">
              <LogoBlock company={company} />
              <b>Logo empresa / persona</b>
              <span>Fotos referenciales configurables desde el JSON.</span>
            </div>
          </>
        )}

        <a className="whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </section>
    </div>
  )
}

function InfoItem({ label, value }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export default App
