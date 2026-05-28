import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Award, Layers, ShieldCheck } from 'lucide-react';

const Home = () => {
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const hotspots = [
    {
      id: 1,
      x: '35%',
      y: '45%',
      title: 'Premium Nubuck Leather',
      desc: 'Selected hand-treated leather with a velvety touch and matte finish.'
    },
    {
      id: 2,
      x: '65%',
      y: '58%',
      title: 'Brushed Brass Rim',
      desc: 'Precision gold rim frame providing structural rigidity and elegant contrast.'
    },
    {
      id: 3,
      x: '48%',
      y: '78%',
      title: 'Ergonomic Support',
      desc: 'Molded dual-density memory foam tailored for zero-gravity lounge alignment.'
    }
  ];

  const showcaseSlides = [
    {
      title: "The Sovereign Sofa",
      subtitle: "Luxurious Sculptural Bouclé",
      image: "/assets/curved_sofa.png",
      tag: "SEATING",
      desc: "An organic flowing curved sofa designed to serve as the aesthetic centerpiece of modern living environments."
    },
    {
      title: "Obsidian Smoked Lamp",
      subtitle: "Polished Smoked Glass & Steel",
      image: "/assets/sculptural_lamp.png",
      tag: "LIGHTING",
      desc: "Artistic illumination combining fine metallurgy with hand-blown glass to create perfect ambient rim highlights."
    },
    {
      title: "Nero Marquina Table",
      subtitle: "Geometric Marble Architecture",
      image: "/assets/dining_table.png",
      tag: "TABLES",
      desc: "A bold statement of natural materials and angular structure, hosting memorable gatherings in clean luxury."
    }
  ];

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % showcaseSlides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + showcaseSlides.length) % showcaseSlides.length);
  };

  return (
    <div className="home-page page-container animate-fade-up">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">BESPOKE LUXURY</span>
          <h1 className="hero-title">
            The Essence of <br />
            <span className="text-gold glow-text">Cinematic Space</span>
          </h1>
          <p className="hero-desc">
            Where photorealistic lighting meets physical engineering. Every piece is a controlled reflection of luxury material, smooth leather, and hand-finished metallurgy.
          </p>
          <div className="hero-actions">
            <Link to="/collections" className="btn-premium-filled">
              View Catalog
            </Link>
            <Link to="/customizer" className="btn-premium" style={{ marginLeft: '16px' }}>
              Configure Now
            </Link>
          </div>
        </div>

        {/* Interactive Showcase Image */}
        <div className="hero-image-container">
          <div className="hero-glow-backdrop"></div>
          <img 
            src="/assets/hero_chair.png" 
            alt="Obsidian Premium Lounge Chair" 
            className="hero-furniture-img"
          />

          {/* Hotspots */}
          {hotspots.map((spot) => (
            <div 
              key={spot.id} 
              className="hotspot" 
              style={{ left: spot.x, top: spot.y }}
              onMouseEnter={() => setActiveHotspot(spot.id)}
              onMouseLeave={() => setActiveHotspot(null)}
            >
              <span className="hotspot-trigger"></span>
              {activeHotspot === spot.id && (
                <div className="hotspot-popover glass-panel">
                  <h5>{spot.title}</h5>
                  <p>{spot.desc}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Brand Pillars / Philosophies */}
      <section className="pillars-section">
        <h2 className="section-title">Foundational Ideals</h2>
        <p className="section-subtitle">Crafted without compromise to elevate your architectural environment.</p>

        <div className="pillars-grid">
          <div className="pillar-card glass-panel interactive-card">
            <Award className="pillar-icon text-gold" size={32} />
            <h3>Sartorial Leather</h3>
            <p>Every skin is selected by hand, inspected for perfect uniformity, and stitched with ultra-high precision leather threads to create a luxurious touch.</p>
          </div>

          <div className="pillar-card glass-panel interactive-card">
            <Layers className="pillar-icon text-gold" size={32} />
            <h3>Metallurgy Specs</h3>
            <p>Satin gold accents, brushed carbon steel, and cold titanium elements outlining controlled light reflections and soft golden rim borders.</p>
          </div>

          <div className="pillar-card glass-panel interactive-card">
            <ShieldCheck className="pillar-icon text-gold" size={32} />
            <h3>Acoustic Alignment</h3>
            <p>Our designs don't just fit the body; they absorb resonance. High-density bouclé and fluted oak block reverb, creating high acoustic luxury.</p>
          </div>
        </div>
      </section>

      {/* Spotlight Slider Showcase */}
      <section className="spotlight-section">
        <div className="spotlight-header">
          <div>
            <span className="text-gold">FEATURED DESIGNS</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginTop: '10px' }}>The Spotlight</h2>
          </div>
          <div className="slider-controls">
            <button className="slider-arrow-btn" onClick={handlePrevSlide} aria-label="Previous Design">
              <ChevronLeft size={24} />
            </button>
            <button className="slider-arrow-btn" onClick={handleNextSlide} aria-label="Next Design">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="spotlight-slider-container glass-panel">
          <div className="spotlight-slide-content">
            <span className="slide-tag">{showcaseSlides[currentSlide].tag}</span>
            <h3>{showcaseSlides[currentSlide].title}</h3>
            <h4>{showcaseSlides[currentSlide].subtitle}</h4>
            <p>{showcaseSlides[currentSlide].desc}</p>
            <Link to="/collections" className="slide-link">
              Explore Specifications <ArrowRight size={16} />
            </Link>
          </div>
          <div className="spotlight-slide-image">
            <div className="slide-rim-glow"></div>
            <img 
              src={showcaseSlides[currentSlide].image} 
              alt={showcaseSlides[currentSlide].title}
              className="slide-furniture-img" 
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
