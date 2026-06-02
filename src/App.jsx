import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './sections/Home';
import About from './sections/About';
import VisionMission from './sections/VisionMission';
import ProductsServices from './sections/ProductsServices';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <Home setActivePage={setActivePage} />;
      case 'about': return <About />;
      case 'vision-mission': return <VisionMission />;
      case 'services': return <ProductsServices />;
      default: return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh',
      backgroundColor: '#f8f9fa', /* Menjaga warna latar belakang global tetap bersih */
      position: 'relative'
    }}>
      {/* Navigation Bar Glassmorphism */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      {/* Main Content Area - Dioptimalkan agar animasi & background halaman terbaca sempurna */}
      <main style={{ 
        flexGrow: 1,
        width: '100%',
        position: 'relative',
        zIndex: 1,
        marginTop: '-15px' /* Menarik konten ke atas agar efek blur navbar transparan menyatu dengan background Hero Navy */
      }}>
        {renderPage()}
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;