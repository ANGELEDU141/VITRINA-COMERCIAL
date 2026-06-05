import { useMemo, useState } from 'react';
import CompanyCard from '../components/CompanyCard';
import Sidebar from '../components/Sidebar';
import Modal from '../components/Modal';
import WhatsAppButton from '../components/WhatsAppButton';
import styles from './Home.module.css';

import companiesData from '../data/companies.json';

export default function Home({ searchTerm }) {
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Calcular conteos por categoría
  const categoryCounts = useMemo(() => {
    const counts = {};
    companiesData.forEach(c => {
      const cat = c.category?.toLowerCase() || 'otros';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtrar empresas
  const filteredCompanies = useMemo(() => {
    let result = companiesData;
    
    if (activeCategory !== 'all') {
      result = result.filter(c => 
        c.category?.toLowerCase() === activeCategory
      );
    }
    
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(c => 
        c.name?.toLowerCase().includes(term) ||
        c.summary?.toLowerCase().includes(term) ||
        c.category?.toLowerCase().includes(term)
      );
    }
    
    return result;
  }, [companiesData, activeCategory, searchTerm]);

  return (
    <div className={styles.home}>
      <Sidebar 
        activeCategory={activeCategory}
        onCategoryChange={(value) => {
          setActiveCategory(value);
          setMobileMenuOpen(false);
        }}
        companyCounts={categoryCounts}
        mobileOpen={mobileMenuOpen}
        onMobileToggle={setMobileMenuOpen}
      />
      
      <main className={styles.main}>
        <div className={styles.header}>
          <div className={styles.headerTop}>
            <button
              type="button"
              className={styles.mobileCategoryButton}
              onClick={() => setMobileMenuOpen(true)}
            >
              Categorías
            </button>
            <h2 className={styles.title}>Directorio Empresarial</h2>
          </div>
          <p className={styles.subtitle}>
            {filteredCompanies.length} empresa{filteredCompanies.length !== 1 ? 's' : ''} encontrada{filteredCompanies.length !== 1 ? 's' : ''}
          </p>
        </div>
        
        <div className={styles.grid}>
          {filteredCompanies.map(company => (
            <CompanyCard 
              key={company.id}
              company={company}
              onClick={setSelectedCompany}
            />
          ))}
        </div>
        
        {filteredCompanies.length === 0 && (
          <div className={styles.empty}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4-4"/>
            </svg>
            <h3>No se encontraron resultados</h3>
            <p>Intenta con otros términos de búsqueda</p>
          </div>
        )}
      </main>
      
      <Modal 
        company={selectedCompany} 
        onClose={() => setSelectedCompany(null)}
        open={Boolean(selectedCompany)}
      >
        {selectedCompany && (
          <WhatsAppButton 
            phone={selectedCompany.phone}
            companyName={selectedCompany.name}
          />
        )}
      </Modal>
    </div>
  );
}