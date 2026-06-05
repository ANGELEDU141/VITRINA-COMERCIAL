import { useEffect } from 'react';
import styles from './Modal.module.css';

export default function Modal({ company, onClose, open }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  const hasLogo = Boolean(company.logo && company.logo.trim());
  const hasCartilla = company.hasCartilla;

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Cerrar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>

        {hasCartilla ? (
          <div className={styles.cartillaContent}>
            <iframe 
              srcDoc={company.cartillaHtml || ''}
              className={styles.iframe}
              title={company.cartillaTitle || company.name}
              sandbox="allow-same-origin"
            />
            <div className={styles.tabs}>
              {['Inicio', 'Productos', 'Precios', 'Galería', 'Contacto'].map(tab => (
                <button key={tab} className={styles.tab}>{tab}</button>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.noCardContent}>
            <div className={styles.leftPanel}>
              <div className={styles.logoArea}>
                {hasLogo ? (
                  <img src={company.logo} alt={company.name} className={styles.logo} />
                ) : (
                  <div className={styles.logoPlaceholder}>
                    <span className={styles.initial}>{company.name.charAt(0)}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className={styles.rightPanel}>
              <h2 className={styles.name}>{company.name}</h2>
              
              <div className={styles.infoGrid}>
                <div className={styles.infoItem}>
                  <span className={styles.label}>Categoría</span>
                  <span className={styles.value}>{company.category}</span>
                </div>
                
                <div className={styles.infoItem}>
                  <span className={styles.label}>Dirección</span>
                  <span className={styles.value}>{company.address}</span>
                </div>
                
                <div className={styles.infoItem}>
                  <span className={styles.label}>Experiencia</span>
                  <span className={styles.value}>{company.experience}</span>
                </div>
                
                <div className={styles.infoItem}>
                  <span className={styles.label}>Especialización</span>
                  <span className={styles.value}>{company.specialty}</span>
                </div>
                
                <div className={styles.infoItem}>
                  <span className={styles.label}>Contacto</span>
                  <span className={styles.value}>{company.contact}</span>
                </div>
                
                <div className={styles.infoItem}>
                  <span className={styles.label}>Locales</span>
                  <span className={styles.value}>{company.locales}</span>
                </div>
                
                <div className={styles.infoItem}>
                  <span className={styles.label}>Horario</span>
                  <span className={styles.value}>{company.hours}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}