import styles from './Layout.module.css';
import img from '../assets/loossss.png'; 

export default function Layout({ children, onSearch }) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <img src= {img}  className={styles.logo} />
        </div>
        
        <div className={styles.searchWrapper}>
          <input 
            type="search" 
            placeholder="Buscar empresas..." 
            className={styles.search}
            onChange={(e) => onSearch && onSearch(e.target.value)}
          />
          <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4-4"/>
          </svg>
        </div>
        
        <div className={styles.actions}>
          <button className={styles.contactButton} aria-label="Contacto">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-9.88-3.07 19.4 19.4 0 0 0-6-6 19.4 19.4 0 0 1-3.09-9.9 2 2 0 0 1 2-2.18h3a2 2 0 0 1 2 2.18 15.6 15.6 0 0 0 .46 6.91 19.5 19.5 0 0 0 .6 3.29A19.7 19.7 0 0 0 22 16.92z"/>
            </svg>
          </button>
        </div>
      </header>
      
      <div className={styles.content}>
        {children}
      </div>
      
      <footer className={styles.footer}>
        <p>© 2025 IPEIS - Directorio Comercial. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}