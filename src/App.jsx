import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Collections from './pages/Collections';
import Customizer from './pages/Customizer';
import Philosophy from './pages/Philosophy';
import Consultation from './pages/Consultation';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        {/* Preloader overlay */}
        <Preloader />

        {/* Ambient custom cursor rim lighting effects */}
        <CustomCursor />

        {/* Luxury Glassmorphic Header */}
        <Navbar />

        {/* Dynamic Route Pages */}
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/customizer" element={<Customizer />} />
            <Route path="/philosophy" element={<Philosophy />} />
            <Route path="/consultation" element={<Consultation />} />
          </Routes>
        </main>

        {/* Dark Structured Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
