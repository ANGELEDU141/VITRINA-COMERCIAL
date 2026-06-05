import styles from './CompanyCard.module.css';

export default function CompanyCard({ company, onClick }) {
  const hasLogo = Boolean(company.logo && company.logo.trim());
  
  return (
    <article 
      className={styles.card}
      onClick={() => onClick && onClick(company)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick && onClick(company)}
    >
      <div className={styles.logoArea}>
        {hasLogo ? (
          <img src={company.logo} alt={company.name} className={styles.logo} loading="lazy" />
        ) : (
          <div className={styles.logoPlaceholder}>
            <span className={styles.initial}>{company.name.charAt(0)}</span>
          </div>
        )}
      </div>
      
      <div className={styles.content}>
        <div className={styles.category}>{company.category}</div>
        <h3 className={styles.name}>{company.name}</h3>
        <p className={styles.summary}>{company.summary}</p>
        {company.subcategory && (
          <div className={styles.subcategory}>{company.subcategory}</div>
        )}
      </div>
      
      <div className={styles.arrow}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </div>
    </article>
  );
}