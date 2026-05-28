import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, User, MessageSquare, CheckCircle, Sparkles } from 'lucide-react';

const Consultation = () => {
  const location = useLocation();

  // Selected customize specs
  const [customSpecs, setCustomSpecs] = useState(null);

  useEffect(() => {
    if (location.state && location.state.customizedProduct) {
      setCustomSpecs({
        product: location.state.customizedProduct,
        material: location.state.selections.material,
        metal: location.state.selections.metal,
        accent: location.state.selections.accent,
        lighting: location.state.selections.lighting
      });
    }
  }, [location]);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsSubmitting(true);
    
    // Simulate luxury API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      // Reset form
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 2000);
  };

  return (
    <div className="consultation-page page-container animate-fade-up">
      <h1 className="section-title">Bespoke Consultation</h1>
      <p className="section-subtitle">Coordinate directly with our architects to design a bespoke furniture item tailored for your space.</p>

      <div className="consultation-wrapper">
        {/* Left Side Spec Summary or Info */}
        <div className="consultation-info-panel glass-panel">
          {customSpecs ? (
            <div className="custom-spec-summary">
              <span className="spec-tag text-gold"><Sparkles size={12} /> TAILORED SPECIFICATIONS</span>
              <h3>Active Request</h3>
              <h4>{customSpecs.product}</h4>
              <ul className="active-custom-list">
                <li>
                  <span className="label">Upholstery:</span>
                  <span className="val">{customSpecs.material}</span>
                </li>
                <li>
                  <span className="label">Structure:</span>
                  <span className="val">{customSpecs.metal}</span>
                </li>
                <li>
                  <span className="label">Accents:</span>
                  <span className="val">{customSpecs.accent}</span>
                </li>
                <li>
                  <span className="label">Backlighting Mood:</span>
                  <span className="val" style={{ textTransform: 'capitalize' }}>{customSpecs.lighting} Studio</span>
                </li>
              </ul>
              <p className="spec-disclaimer">
                Our workshop will assemble a material swatch folder including physical samples of {customSpecs.material} and {customSpecs.metal} to ship to your residential address.
              </p>
            </div>
          ) : (
            <div className="general-info-summary">
              <h3>Private Showrooms</h3>
              <p>
                Our bespoke furniture is curated exclusively for private residence halls, luxury boardrooms, and executive offices.
              </p>
              <div className="info-block">
                <h5>BESPOKE SWATCHES</h5>
                <p>We provide complimentary tactile leather and metal plating folders to coordinate materials directly in your room lighting.</p>
              </div>
              <div className="info-block">
                <h5>WORLDWIDE LOGISTICS</h5>
                <p>All items are crated in bespoke padded wooden cases and shipped via climate-controlled white-glove transport.</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Side Form */}
        <div className="consultation-form-panel glass-panel">
          <h3>Bespoke Request</h3>
          <p className="form-intro">Provide your details to initiate contact with our engineering team.</p>

          <form onSubmit={handleSubmit} className="luxury-form">
            <div className="input-group">
              <label className="input-label" htmlFor="name">
                <User size={14} className="input-icon" /> Full Name *
              </label>
              <input 
                id="name"
                type="text" 
                required 
                className="luxury-input" 
                placeholder="Soren Ravn"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="email">
                <Mail size={14} className="input-icon" /> Professional Email *
              </label>
              <input 
                id="email"
                type="email" 
                required 
                className="luxury-input" 
                placeholder="soren@ravnarchitects.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="phone">
                <Phone size={14} className="input-icon" /> Contact Number *
              </label>
              <input 
                id="phone"
                type="tel" 
                required 
                className="luxury-input" 
                placeholder="+1 (555) 019-2834"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="message">
                <MessageSquare size={14} className="input-icon" /> Project Description / Notes
              </label>
              <textarea 
                id="message"
                className="luxury-input textarea" 
                rows="4" 
                placeholder="Tell us about your space, dimensions, or custom layout requests..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn-premium-filled" 
              style={{ width: '100%', marginTop: '10px' }}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Registering Proposal...' : 'Submit Bespoke Consultation'}
            </button>
          </form>
        </div>
      </div>

      {/* Success Modal Overlay */}
      {showSuccess && (
        <div className="success-overlay">
          <div className="success-modal glass-panel animate-fade-up">
            <CheckCircle className="success-check-icon text-gold" size={64} />
            <h2>Bespoke Request Initiated</h2>
            <p>
              Thank you for choosing Bespoke Furniture. Your project details have been securely logged in our bespoke coordination ledger.
            </p>
            <div className="success-specs-box">
              <p>
                <strong>Lead Architect Soren Ravn</strong> and a logistics concierge will contact you within 24 hours to schedule your video consultation and coordinate your physical leather swatch kit delivery.
              </p>
            </div>
            <button className="btn-premium" onClick={() => setShowSuccess(false)}>
              Acknowledge & Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Consultation;
