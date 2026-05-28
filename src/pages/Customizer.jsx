import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, Sun, Palette, Compass, ArrowRight, Save, Trash2, FolderOpen } from 'lucide-react';

const Customizer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Selected product
  const [selectedProduct, setSelectedProduct] = useState('chair');

  // Pre-load from state if navigated from collections page
  useEffect(() => {
    if (location.state && location.state.initialProduct) {
      const initProd = location.state.initialProduct;
      if (initProd === 'chair' || initProd === 'credenza') {
        setSelectedProduct(initProd);
      }
    }
  }, [location]);

  // Configurations
  const [material, setMaterial] = useState('nubuck');
  const [metal, setMetal] = useState('brass');
  const [accent, setAccent] = useState('gold');
  const [studioLight, setStudioLight] = useState('obsidian'); // obsidian, gold-rim, chrome

  // Saved Configurations Ledger (Bespoke Vault)
  const [vaultItems, setVaultItems] = useState(() => {
    const saved = localStorage.getItem('bespoke_vault');
    return saved ? JSON.parse(saved) : [];
  });

  const productsData = {
    chair: {
      name: 'The Obsidian Lounge Chair',
      baseImage: '/assets/hero_chair.png',
      desc: 'Our flagship low lounge armchair. Tailor the rich leather wraps and structural framing.',
    },
    credenza: {
      name: 'Fluted Obsidian Oak Credenza',
      baseImage: '/assets/luxury_credenza.png',
      desc: 'Elegant architectural sideboard. Customize the wood finish tones and satin metallic hardware.',
    }
  };

  const materialsData = {
    nubuck: {
      name: 'Charcoal Nubuck Leather',
      desc: 'Premium Italian calfskin velvet-finished leather with a high-end matte luxury feel.',
      spec: 'Grade-A thickness, acoustic absorption 0.24'
    },
    aniline: {
      name: 'Cognac Aniline Leather',
      desc: 'Deep warm brown aniline dyed leather showing natural grain textures and beautiful aging properties.',
      spec: 'Naturally tumbled, zero pigment coating'
    },
    velvet: {
      name: 'Royal Emerald Velvet',
      desc: 'Rich deep green velvet, highly dense textile reflecting ambient studio light elegantly.',
      spec: '100,000 double rubs, plush pile'
    }
  };

  const metalsData = {
    brass: {
      name: 'Brushed Brass',
      desc: 'A gorgeous warm champagne golden metal accent, brushed manually for a smooth satin sheen.',
      spec: 'Satin sealed brass, reflection index 0.65'
    },
    titanium: {
      name: 'Brushed Titanium',
      desc: 'Deep silver grey metal alloy, incredibly rigid, durable, and highly corrosion resistant.',
      spec: 'Aero-grade titanium, reflection index 0.42'
    },
    carbon: {
      name: 'Matte Carbon Fiber',
      desc: 'Ultra-lightweight dark composite showing sleek tech weaves with high tensile support.',
      spec: 'Structured composite, zero specular glare'
    }
  };

  const accentsData = {
    gold: {
      name: 'Gold Hand-Stitched Threads',
      desc: 'A gorgeous micro-detail utilizing premium golden silk threads tracing structural seams.'
    },
    grey: {
      name: 'Sartorial Monochromatic Stitches',
      desc: 'A stealthy clean finish using dark carbon grey heavy gauge nylon threading.'
    },
    seamless: {
      name: 'Seamless Silver Trim',
      desc: 'No exposed stitching; edges are vacuum-sealed with thin platinum rim-lines.'
    }
  };

  // Actions
  const handleSaveToVault = () => {
    const isChairAniline = selectedProduct === 'chair' && material === 'aniline';
    const newItem = {
      id: Date.now(),
      productName: productsData[selectedProduct].name,
      productKey: selectedProduct,
      material: materialsData[material].name,
      metal: metalsData[metal].name,
      accent: accentsData[accent].name,
      materialKey: material,
      metalKey: metal,
      accentKey: accent,
      lighting: studioLight,
      image: isChairAniline ? '/assets/hero_chair_cognac.png' : productsData[selectedProduct].baseImage
    };

    const updated = [newItem, ...vaultItems];
    setVaultItems(updated);
    localStorage.setItem('bespoke_vault', JSON.stringify(updated));
  };

  const handleDeleteVaultItem = (id) => {
    const updated = vaultItems.filter(item => item.id !== id);
    setVaultItems(updated);
    localStorage.setItem('bespoke_vault', JSON.stringify(updated));
  };

  const handleLoadVaultItem = (item) => {
    setSelectedProduct(item.productKey);
    setMaterial(item.materialKey);
    setMetal(item.metalKey);
    setAccent(item.accentKey);
    setStudioLight(item.lighting);
  };

  const handleConsultationRedirect = () => {
    navigate('/consultation', {
      state: {
        customizedProduct: productsData[selectedProduct].name,
        selections: {
          material: materialsData[material].name,
          metal: metalsData[metal].name,
          accent: accentsData[accent].name,
          lighting: studioLight
        }
      }
    });
  };

  // Get dynamic studio glow style
  const getStudioBgStyle = () => {
    if (studioLight === 'gold-rim') {
      return {
        background: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.16) 0%, #080809 70%)',
        borderColor: 'rgba(212, 175, 55, 0.25)'
      };
    }
    if (studioLight === 'chrome') {
      return {
        background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.1) 0%, #080809 70%)',
        borderColor: 'rgba(255, 255, 255, 0.15)'
      };
    }
    return {
      background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.02) 0%, #080809 70%)',
      borderColor: 'rgba(255, 255, 255, 0.05)'
    };
  };

  const isChairAniline = selectedProduct === 'chair' && material === 'aniline';

  return (
    <div className="customizer-page page-container animate-fade-up">
      <h1 className="section-title">The Customizer</h1>
      <p className="section-subtitle">Tailor the physical composition and observe specular light reflections in real time.</p>

      {/* Product Swapper Tabs */}
      <div className="customizer-product-tabs">
        <button 
          className={`customizer-tab-btn ${selectedProduct === 'chair' ? 'active' : ''}`}
          onClick={() => { setSelectedProduct('chair'); setMaterial('nubuck'); }}
        >
          Obsidian Armchair
        </button>
        <button 
          className={`customizer-tab-btn ${selectedProduct === 'credenza' ? 'active' : ''}`}
          onClick={() => { setSelectedProduct('credenza'); setMaterial('nubuck'); }}
        >
          Oak Credenza
        </button>
      </div>

      <div className="configurator-wrapper">
        {/* Visualizer Studio Backboard */}
        <div className="visualizer-studio" style={getStudioBgStyle()}>
          <div className="studio-specular-highlights"></div>
          
          {/* Dynamic Lighting Highlights on item */}
          <div className={`studio-light-reflection ${studioLight}`}></div>
          
          {/* Dynamic image swap with color-tints overlays */}
          <div className="furniture-image-wrapper" style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img 
              src={isChairAniline ? '/assets/hero_chair_cognac.png' : productsData[selectedProduct].baseImage} 
              alt={productsData[selectedProduct].name} 
              className="visualizer-furniture-img"
              style={{ position: 'relative', zIndex: 1 }}
            />
            
            {/* Customizer speculative overlays */}
            {selectedProduct === 'chair' && material === 'velvet' && (
              <div 
                className="material-color-tint-overlay" 
                style={{ 
                  backgroundColor: 'rgba(4, 99, 7, 0.28)', // Emerald velvet glow
                  mixBlendMode: 'color', 
                  position: 'absolute', 
                  top: '12%', 
                  left: '12%', 
                  width: '76%', 
                  height: '76%', 
                  pointerEvents: 'none', 
                  zIndex: 2,
                  borderRadius: '30px'
                }}
              />
            )}
            
            {selectedProduct === 'credenza' && material === 'aniline' && (
              <div 
                className="material-color-tint-overlay" 
                style={{ 
                  backgroundColor: 'rgba(139, 69, 19, 0.25)', // Cognac wood burn tint
                  mixBlendMode: 'color-burn', 
                  position: 'absolute', 
                  top: '12%', 
                  left: '12%', 
                  width: '76%', 
                  height: '76%', 
                  pointerEvents: 'none', 
                  zIndex: 2,
                  borderRadius: '30px'
                }}
              />
            )}
            
            {selectedProduct === 'credenza' && material === 'velvet' && (
              <div 
                className="material-color-tint-overlay" 
                style={{ 
                  backgroundColor: 'rgba(4, 99, 7, 0.28)', // Emerald wood lacquer
                  mixBlendMode: 'color', 
                  position: 'absolute', 
                  top: '12%', 
                  left: '12%', 
                  width: '76%', 
                  height: '76%', 
                  pointerEvents: 'none', 
                  zIndex: 2,
                  borderRadius: '30px'
                }}
              />
            )}
          </div>

          {/* Active Spec Sheet floating */}
          <div className="visualizer-floating-spec glass-panel">
            <h5>ACTIVE SPECIFICATIONS</h5>
            <ul>
              <li><span>Finish:</span> {materialsData[material].name}</li>
              <li><span>Frame:</span> {metalsData[metal].name}</li>
              <li><span>Accent:</span> {accentsData[accent].name}</li>
            </ul>
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="configuration-controls">
          {/* Studio Lighting Toggles */}
          <div className="control-group glass-panel">
            <h4 className="control-group-title">
              <Sun size={16} className="text-gold" /> Studio Specular Light
            </h4>
            <div className="lighting-options">
              <button 
                className={`lighting-btn ${studioLight === 'obsidian' ? 'active' : ''}`}
                onClick={() => setStudioLight('obsidian')}
              >
                Obsidian Night
              </button>
              <button 
                className={`lighting-btn ${studioLight === 'gold-rim' ? 'active' : ''}`}
                onClick={() => setStudioLight('gold-rim')}
              >
                Golden Rim
              </button>
              <button 
                className={`lighting-btn ${studioLight === 'chrome' ? 'active' : ''}`}
                onClick={() => setStudioLight('chrome')}
              >
                Minimal Specular
              </button>
            </div>
          </div>

          {/* Material Options */}
          <div className="control-group glass-panel">
            <h4 className="control-group-title">
              <Palette size={16} className="text-gold" /> Body Material / Leather
            </h4>
            <div className="customizer-options-grid">
              <button 
                className={`customizer-option ${material === 'nubuck' ? 'active' : ''}`}
                onClick={() => setMaterial('nubuck')}
              >
                Charcoal Nubuck
              </button>
              <button 
                className={`customizer-option ${material === 'aniline' ? 'active' : ''}`}
                onClick={() => setMaterial('aniline')}
              >
                Cognac Aniline
              </button>
              <button 
                className={`customizer-option ${material === 'velvet' ? 'active' : ''}`}
                onClick={() => setMaterial('velvet')}
              >
                Royal Emerald
              </button>
            </div>
            <div className="option-descriptor">
              <h5>{materialsData[material].name}</h5>
              <p>{materialsData[material].desc}</p>
              <span className="descriptor-spec text-gold">{materialsData[material].spec}</span>
            </div>
          </div>

          {/* Metal Options */}
          <div className="control-group glass-panel">
            <h4 className="control-group-title">
              <Compass size={16} className="text-gold" /> Frame Metallurgy / Metals
            </h4>
            <div className="customizer-options-grid">
              <button 
                className={`customizer-option ${metal === 'brass' ? 'active' : ''}`}
                onClick={() => setMetal('brass')}
              >
                Brushed Brass
              </button>
              <button 
                className={`customizer-option ${metal === 'titanium' ? 'active' : ''}`}
                onClick={() => setMetal('titanium')}
              >
                Brushed Titanium
              </button>
              <button 
                className={`customizer-option ${metal === 'carbon' ? 'active' : ''}`}
                onClick={() => setMetal('carbon')}
              >
                Carbon Fiber
              </button>
            </div>
            <div className="option-descriptor">
              <h5>{metalsData[metal].name}</h5>
              <p>{metalsData[metal].desc}</p>
              <span className="descriptor-spec text-gold">{metalsData[metal].spec}</span>
            </div>
          </div>

          {/* Accents/Stitches Options */}
          <div className="control-group glass-panel">
            <h4 className="control-group-title">
              <Sparkles size={16} className="text-gold" /> Specular Accents
            </h4>
            <div className="customizer-options-grid">
              <button 
                className={`customizer-option ${accent === 'gold' ? 'active' : ''}`}
                onClick={() => setAccent('gold')}
              >
                Gold Stitches
              </button>
              <button 
                className={`customizer-option ${accent === 'grey' ? 'active' : ''}`}
                onClick={() => setAccent('grey')}
              >
                Monotone Nylon
              </button>
              <button 
                className={`customizer-option ${accent === 'seamless' ? 'active' : ''}`}
                onClick={() => setAccent('seamless')}
              >
                Vacuum Rim
              </button>
            </div>
            <div className="option-descriptor">
              <h5>{accentsData[accent].name}</h5>
              <p>{accentsData[accent].desc}</p>
            </div>
          </div>

          {/* Configuration Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <button 
              className="btn-premium" 
              style={{ width: '100%' }}
              onClick={handleSaveToVault}
            >
              <Save size={16} style={{ marginRight: '8px' }} /> Save to Vault
            </button>
            <button 
              className="btn-premium-filled" 
              style={{ width: '100%' }}
              onClick={handleConsultationRedirect}
            >
              Request Proposal <ArrowRight size={16} style={{ marginLeft: '8px' }} />
            </button>
          </div>
        </div>
      </div>

      {/* Bespoke Vault ledger grid at the bottom */}
      {vaultItems.length > 0 && (
        <section className="bespoke-vault-section" style={{ marginTop: '80px', borderTop: '1px solid var(--border-glow)', paddingTop: '40px' }}>
          <h2 className="section-title" style={{ fontSize: '2.2rem', marginBottom: '15px' }}>
            <FolderOpen className="text-gold" size={24} style={{ display: 'inline-block', marginRight: '10px', verticalAlign: 'middle' }} />
            Your Bespoke Vault
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '40px' }}>A secure local ledger of your saved luxury configurations.</p>
          
          <div className="vault-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {vaultItems.map(item => (
              <div key={item.id} className="vault-card glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                <button 
                  style={{ position: 'absolute', top: '15px', right: '15px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                  onClick={() => handleDeleteVaultItem(item.id)}
                  title="Remove saved layout"
                >
                  <Trash2 size={16} />
                </button>
                <div style={{ width: '100%', height: '140px', background: 'rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--border-radius-md)', marginBottom: '15px' }}>
                  <img src={item.image} alt={item.productName} style={{ maxHeight: '80%', maxWidth: '80%', objectFit: 'contain' }} />
                </div>
                <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '10px', textAlign: 'left' }}>{item.productName}</h4>
                <ul style={{ listStyle: 'none', fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'left', flexGrow: 1 }}>
                  <li style={{ marginBottom: '4px' }}><span style={{ color: 'var(--accent-gold)' }}>Upholstery:</span> {item.material}</li>
                  <li style={{ marginBottom: '4px' }}><span style={{ color: 'var(--accent-gold)' }}>Metal:</span> {item.metal}</li>
                  <li style={{ marginBottom: '4px' }}><span style={{ color: 'var(--accent-gold)' }}>Accents:</span> {item.accent}</li>
                </ul>
                <button 
                  className="btn-premium" 
                  style={{ padding: '8px 12px', fontSize: '0.7rem', marginTop: '15px', width: '100%' }}
                  onClick={() => handleLoadVaultItem(item)}
                >
                  Recall Configuration
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Customizer;
