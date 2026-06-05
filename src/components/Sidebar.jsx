import { useState } from 'react';
import styles from './Sidebar.module.css';

const CATEGORIES = [
  { id: 'all', name: 'Todo', count: 0 },
  { id: 'empresas', name: 'Empresas', count: 0 },
  { id: 'personas', name: 'Personas', count: 0 },
  { id: 'restaurantes', name: 'Restaurantes', count: 0 },
];

export default function Sidebar({ activeCategory, onCategoryChange, companyCounts, mobileOpen, onMobileToggle }) {
  const [expanded, setExpanded] = useState(true);
  const isMobileMenuOpen = Boolean(mobileOpen);

  const handleCategoryClick = (categoryId) => {
    onCategoryChange?.(categoryId);
    onMobileToggle?.(false);
  };

  return (
    <>
      <button
        type="button"
        className={styles.mobileButton}
        onClick={() => onMobileToggle?.(true)}
      >
        Categorías
      </button>

      {isMobileMenuOpen && <div className={styles.backdrop} onClick={() => onMobileToggle?.(false)} />}

      <aside className={`${styles.sidebar} ${expanded ? styles.expanded : styles.collapsed} ${isMobileMenuOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Categorías</h2>
          <div className={styles.controls}>
            <button
              className={styles.toggle}
              onClick={() => setExpanded(!expanded)}
              aria-label={expanded ? 'Colapsar menú' : 'Expandir menú'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {expanded ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
            <button
              type="button"
              className={styles.closeMobile}
              onClick={() => onMobileToggle?.(false)}
              aria-label="Cerrar menú de categorías"
            >
              ×
            </button>
          </div>
        </div>

        <nav className={styles.nav}>
          <ul className={styles.list}>
            {CATEGORIES.map((cat) => {
              const count = companyCounts?.[cat.id] || cat.count || 0;
              const isActive = activeCategory === cat.id;

              return (
                <li key={cat.id}>
                  <button
                    className={`${styles.item} ${isActive ? styles.active : ''}`}
                    onClick={() => handleCategoryClick(cat.id)}
                  >
                    <span className={styles.name}>{cat.name}</span>
                    {count > 0 && (
                      <span className={styles.count}>{count}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}