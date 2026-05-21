import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, SlidersHorizontal, X, ArrowUpRight } from 'lucide-react';

const Collections = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = ['All', 'Seating', 'Lighting', 'Tables', 'Storage'];

  const products = [
    {
      id: 'chair',
      name: 'The Obsidian Lounge Chair',
      price: '$4,900',
      category: 'Seating',
      image: '/assets/hero_chair.png',
      desc: 'An iconic low-slung lounge armchair tailored with double-stitched leather and curved rim-light metals.',
      specs: {
        dimensions: '82cm W x 94cm D x 74cm H',
        materials: 'Top-grain aniline leather, 1.5-inch gauge steel core, brushed titanium coating',
        finish: 'Matte black leather, warm brass frame',
        weight: '34kg',
        designer: 'Soren Ravn'
      }
    },
    {
      id: 'sofa',
      name: 'The Sovereign Curved Sofa',
      price: '$12,500',
      category: 'Seating',
      image: '/assets/curved_sofa.png',
      desc: 'An organic sweeping architectural sofa enveloped in luxury high-density charcoal bouclé fabric.',
      specs: {
        dimensions: '260cm W x 110cm D x 68cm H',
        materials: 'Premium Belgian bouclé fabric, structural multi-density pine, walnut plinth',
        finish: 'Charcoal grey texturized, matte walnut',
        weight: '112kg',
        designer: 'Elisa Bianchi'
      }
    },
    {
      id: 'lamp',
      name: 'Obsidian Smoked Floor Lamp',
      price: '$2,800',
      category: 'Lighting',
      image: '/assets/sculptural_lamp.png',
      desc: 'A heavy sculptural illumination columns casting high-contrast rim glows across polished contours.',
      specs: {
        dimensions: '35cm Diameter x 165cm H',
        materials: 'Hand-blown smoked borosilicate glass, nickel-plated copper alloy base',
        finish: 'Translucent smoke, mirror-finish silver',
        weight: '18kg',
        designer: 'Kenji Sato'
      }
    },
    {
      id: 'table',
      name: 'Nero Marquina Dining Table',
      price: '$9,500',
      category: 'Tables',
      image: '/assets/dining_table.png',
      desc: 'A monolithic statement piece utilizing deep Spanish marble slab supported by geometric matte struts.',
      specs: {
        dimensions: '220cm W x 100cm D x 75cm H',
        materials: 'Nero Marquina marble, resin polished seal, structural cold-rolled steel base',
        finish: 'High-gloss black marble with white veins, matte carbon black framework',
        weight: '145kg',
        designer: 'Lucas Moreau'
      }
    },
    {
      id: 'credenza',
      name: 'Fluted Obsidian Oak Credenza',
      price: '$6,800',
      category: 'Storage',
      image: '/assets/luxury_credenza.png',
      desc: 'An elegant low credenza showing detailed fluted patterns with solid gold latch accents.',
      specs: {
        dimensions: '180cm W x 48cm D x 72cm H',
        materials: 'Fluted black forest oak, engineered core paneling, satin brass hardware',
        finish: 'Carbon fluted grain, 24k satin gold accents',
        weight: '75kg',
        designer: 'Soren Ravn'
      }
    }
  ];

  const filteredProducts = activeFilter === 'All'
    ? products
    : products.filter(p => p.category === activeFilter);

  const handleCustomizeRedirect = (productId) => {
    // Pass selected product state to customizer
    navigate('/customizer', { state: { initialProduct: productId } });
  };

  return (
    <div className="collections-page page-container animate-fade-up">
      <h1 className="section-title">The Collections</h1>
      <p className="section-subtitle">A curated catalog of luxury tech and high-contrast elegant furnishings.</p>

      {/* Filter Menu */}
      <div className="filter-bar">
        <div className="filter-options">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="filter-icon-summary">
          <SlidersHorizontal size={18} />
          <span>Filters</span>
        </div>
      </div>

      {/* Product Grid */}
      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card glass-panel interactive-card">
            <div className="product-image-box" onClick={() => setSelectedProduct(product)}>
              <div className="product-card-glow"></div>
              <img src={product.image} alt={product.name} className="product-img" />
              <div className="product-hover-overlay">
                <button className="btn-circle" aria-label="Quick View Details">
                  <Eye size={20} />
                </button>
              </div>
            </div>
            <div className="product-details">
              <span className="product-tag">{product.category.toUpperCase()}</span>
              <h3 className="product-name" onClick={() => setSelectedProduct(product)}>{product.name}</h3>
              <div className="product-meta-row">
                <span className="product-price">{product.price}</span>
                <button 
                  className="product-custom-link"
                  onClick={() => handleCustomizeRedirect(product.id)}
                >
                  Tailor <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick View Drawer Panel */}
      <div className={`quickview-drawer ${selectedProduct ? 'open' : ''}`}>
        <div className="quickview-backdrop" onClick={() => setSelectedProduct(null)}></div>
        <div className="quickview-content glass-panel">
          {selectedProduct && (
            <>
              <div className="drawer-header">
                <span className="drawer-tag">{selectedProduct.category}</span>
                <button className="drawer-close-btn" onClick={() => setSelectedProduct(null)}>
                  <X size={24} />
                </button>
              </div>

              <div className="drawer-body">
                <div className="drawer-image-container">
                  <div className="drawer-image-rim"></div>
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="drawer-img" />
                </div>

                <h2 className="drawer-title">{selectedProduct.name}</h2>
                <span className="drawer-price text-gold">{selectedProduct.price}</span>
                <p className="drawer-desc">{selectedProduct.desc}</p>

                <div className="drawer-specs-section">
                  <h4>Specifications</h4>
                  <ul className="drawer-specs-list">
                    <li>
                      <span className="spec-label">Dimensions</span>
                      <span className="spec-val">{selectedProduct.specs.dimensions}</span>
                    </li>
                    <li>
                      <span className="spec-label">Materials</span>
                      <span className="spec-val">{selectedProduct.specs.materials}</span>
                    </li>
                    <li>
                      <span className="spec-label">Finishing</span>
                      <span className="spec-val">{selectedProduct.specs.finish}</span>
                    </li>
                    <li>
                      <span className="spec-label">Net Weight</span>
                      <span className="spec-val">{selectedProduct.specs.weight}</span>
                    </li>
                    <li>
                      <span className="spec-label">Lead Architect</span>
                      <span className="spec-val">{selectedProduct.specs.designer}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="drawer-actions">
                <button 
                  className="btn-premium-filled" 
                  style={{ width: '100%' }}
                  onClick={() => handleCustomizeRedirect(selectedProduct.id)}
                >
                  Customize Materials & Metals
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Collections;
