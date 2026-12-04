import React from 'react';
import { forgeLogo } from '../data/content';
import './Footer.css';
import { SiGithub, SiInstagram } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand-info">
            <div className="footer-logo">
              <img
                src={forgeLogo}
                alt="Forge Logo"
                className="brand-logo-img"
              />
              <span>Forge</span>
            </div>

            <p className="footer-desc">
              Build. Track. Improve. Forge is your personal productivity
              companion to build habits, track goals, and improve every day.
            </p>
            <div className="footer-socials">
              <a href="https://github.com/Atharva1903"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="footer-social-link">
                <SiGithub />
              </a>

              <a href="YOUR_LINKEDIN_URL"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="footer-social-link"
              >
                <FaLinkedinIn />
              </a>

              <a href="YOUR_INSTAGRAM_URL"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social-link">
                <SiInstagram />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="footer-column">
            <h4 className="footer-col-title">Explore</h4>
            <ul className="footer-links">
              <li><a href="#features" className="footer-link">Features</a></li>
              <li><a href="#how-it-works" className="footer-link">How It Works</a></li>
              <li><a href="#preview" className="footer-link">Preview</a></li>
              <li><a href="#about" className="footer-link">About</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="footer-column">
            <h4 className="footer-col-title">Resources</h4>
            <ul className="footer-links">
              <li><a href="#documentation" className="footer-link">Documentation</a></li>
              <li><a href="#faq" className="footer-link">FAQ</a></li>
              <li><a href="#support" className="footer-link">Support</a></li>
              <li><a href="#changelog" className="footer-link">Changelog</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="footer-column">
            <h4 className="footer-col-title">Legal</h4>
            <ul className="footer-links">
              <li><a href="/privacy-policy" className="footer-link">Privacy Policy</a></li>
              <li><a href="/terms-of-use" className="footer-link">Terms of Use</a></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom-centered">
          <p>
            © {new Date().getFullYear()} Forge. Developed by{' '}
            <a
              href="https://github.com/Atharva1903"
              target="_blank"
              rel="noopener noreferrer"
              className="author-link"
            >
              Atharva Kakade
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
