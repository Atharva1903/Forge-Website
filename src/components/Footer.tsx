
import React from 'react';
import { forgeLogo } from '../data/content';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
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
          </div>

          <div className="links-tab">
            <h4 className="footer-col-title">Product</h4>
            <ul className="footer-links">
              <li><a href="#how-it-works" className="footer-link">Daily Habits</a></li>
              <li><a href="#how-it-works" className="footer-link">Goal Tracker</a></li>
              <li><a href="#features" className="footer-link">Discipline Score</a></li>
              <li><a href="#features" className="footer-link">Monthly Heatmaps</a></li>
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
