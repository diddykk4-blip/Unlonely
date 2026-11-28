import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="/logo.png" alt="Unlonely logo" className="footer-logo-img" />
              <span>Unlonely</span>
            </Link>
            <p className="footer-desc">
              Building meaningful human connections through trusted, professional companionship. You are not alone.
            </p>
            <div className="social-links">
              <a href="https://x.com/unlonelyuk" target="_blank" rel="noopener noreferrer" aria-label="X (formerly Twitter)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/unlonelyuk" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a href="https://www.tiktok.com/@unlonelyuk" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.3 6.3 0 0 0 1.96-4.51V8.04a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.96.53z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="footer-links">
            <h3>Company</h3>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/recovery">Post-Op Recovery</Link>
            <Link to="/become-a-companion">Become a Companion</Link>
            <Link to="/blog">Blog & Resources</Link>
          </div>

          <div className="footer-links">
            <h3>Support & Safety</h3>
            <Link to="/safety">Safety & Safeguarding</Link>
            <Link to="/faqs">FAQs</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-service">Terms of Service</Link>
          </div>

          <div className="footer-contact">
            <h3>Get in Touch</h3>
            <div className="contact-item">
              <Phone size={18} />
              <a href="tel:+442046520388" style={{ color: 'inherit', textDecoration: 'none' }}>+44 20 4652 0388</a>
            </div>
            <div className="contact-item">
              <Mail size={18} />
              <a href="mailto:support@unlonely.uk" style={{ color: 'inherit', textDecoration: 'none' }}>support@unlonely.uk</a>
            </div>
            <div className="contact-item">
              <MapPin size={18} />
              <span>London, United Kingdom</span>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Unlonely. All rights reserved. A trusted companionship platform.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
