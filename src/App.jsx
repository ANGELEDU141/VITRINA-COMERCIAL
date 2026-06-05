import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import './index.css';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <Layout onSearch={setSearchTerm}>
      <Home searchTerm={searchTerm} />
    </Layout>
  );
}