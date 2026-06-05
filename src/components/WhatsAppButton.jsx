import styles from './WhatsAppButton.module.css';

export default function WhatsAppButton({ phone, companyName }) {
  const handleClick = () => {
    if (!phone) return;
    const message = encodeURIComponent(`Hola ${companyName || ''}, estoy interesado en sus servicios.`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <button 
      className={styles.button}
      onClick={handleClick}
      aria-label={`Contactar por WhatsApp ${companyName || ''}`}
      title={`Contactar por WhatsApp`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-9.88-3.07 19.4 19.4 0 0 0-6-6 19.4 19.4 0 0 1-3.09-9.9 2 2 0 0 1 2-2.18h3a2 2 0 0 1 2 2.18 15.6 15.6 0 0 0 .46 6.91 19.5 19.5 0 0 0 .6 3.29A19.7 19.7 0 0 0 22 16.92z"/>
      </svg>
      <span className={styles.text}>WhatsApp</span>
    </button>
  );
}