import React from 'react';
import { Camera, Compass, Award, Heart } from 'lucide-react';

const Philosophy = () => {
  return (
    <div className="philosophy-page page-container animate-fade-up">
      <h1 className="section-title">The Philosophy</h1>
      <p className="section-subtitle">Crafting the perfect balance of physical reflection and absolute silence.</p>

      {/* Hero Quote */}
      <section className="philosophy-quote-sec glass-panel">
        <blockquote className="luxury-quote">
          "Design is not merely what is visible. It is the manner in which light wraps around the contours of a material, casting controlled rim reflections that elevate a space into a silent sanctuary."
        </blockquote>
        <div className="quote-author">— Soren Ravn, Founder & Head of Design</div>
      </section>

      {/* Core Chapters */}
      <section className="philosophy-chapters">
        <div className="chapter-block">
          <div className="chapter-visual">
            <div className="chapter-glow red-glow"></div>
            <img src="/assets/hero_chair.png" alt="Obsidian Armchair rim lighting details" className="chapter-img" />
          </div>
          <div className="chapter-text">
            <span className="chapter-num text-gold">CHAPTER 01</span>
            <h2>The Science of Specular Light</h2>
            <p>
              In our design studio, light is a primary material. We study the behavior of specular reflection across different grains of leather, bouclé textiles, and metallurgies. Every curve of our furniture is engineered to outline perfect rim highlights under soft ambient backlighting.
            </p>
            <p>
              By controlling reflections and contrasting them against ultra-deep black backgrounds, we create furniture that feels dramatic, luxury tech, and incredibly alive in modern residential environments.
            </p>
          </div>
        </div>

        <div className="chapter-block reverse">
          <div className="chapter-visual">
            <div className="chapter-glow gold-glow"></div>
            <img src="/assets/luxury_credenza.png" alt="Credenza craftsmanship fluting detail" className="chapter-img" />
          </div>
          <div className="chapter-text">
            <span className="chapter-num text-gold">CHAPTER 02</span>
            <h2>Sartorial Engineering</h2>
            <p>
              We merge the tailoring precision of high fashion with structural engineering. The stitching lines on our armchairs are hand-punched and sewn using high-tensile threads that carry a gentle specular sheen.
            </p>
            <p>
              Our metal structures are cold-rolled, custom-welded, and coated using vacuum electroplating to ensure gold, brass, and titanium finishes remain flawless for generations.
            </p>
          </div>
        </div>

        <div className="chapter-block">
          <div className="chapter-visual">
            <div className="chapter-glow silver-glow"></div>
            <img src="/assets/curved_sofa.png" alt="Curved sofa textile acoustic detail" className="chapter-img" />
          </div>
          <div className="chapter-text">
            <span className="chapter-num text-gold">CHAPTER 03</span>
            <h2>Acoustic Silence</h2>
            <p>
              A luxurious room should look beautiful and feel tranquil. Modern architectural spaces with concrete, steel, and glass suffer from high sound reflections.
            </p>
            <p>
              Our curved sofas and fluted credenzas are built with acoustic-absorbing backing paneling. The high-density bouclé fabric and fluted oak block high-frequency echoes, acting as elegant acoustic diffusers that silence your home.
            </p>
          </div>
        </div>
      </section>

      {/* Quality commitment */}
      <section className="philosophy-specs-grid">
        <div className="spec-card glass-panel">
          <Camera className="spec-icon text-gold" size={24} />
          <h4>85mm Lens Vision</h4>
          <p>Every piece looks as breathtaking in physical life as it does in cinematic f/1.8 shallow depth of field captures.</p>
        </div>
        <div className="spec-card glass-panel">
          <Compass className="spec-icon text-gold" size={24} />
          <h4>Bespoke Customization</h4>
          <p>A bespoke curation engine that coordinates leather, metals, and accents according to your specific environment.</p>
        </div>
        <div className="spec-card glass-panel">
          <Award className="spec-icon text-gold" size={24} />
          <h4>Heirloom Longevity</h4>
          <p>Structural elements carry an absolute lifetime guarantee, backed by structural carbon steel and oak cores.</p>
        </div>
        <div className="spec-card glass-panel">
          <Heart className="spec-icon text-gold" size={24} />
          <h4>Zero Harm Leather</h4>
          <p>All leather hides are ethically sourced byproducts of organic agriculture, treated with natural vegetable tannins.</p>
        </div>
      </section>
    </div>
  );
};

export default Philosophy;
