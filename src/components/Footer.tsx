import React from 'react';
import { whatsappInquiryUrl, type ServiceFilter } from './Services';

interface FooterProps {
  resumeUrl?: string;
  onSelectService: (filter: ServiceFilter) => void;
}

const serviceLinks = [
  { label: 'Custom Website Development', id: 'website' },
  { label: 'Full-Stack SaaS & Dashboards', id: 'website' },
  { label: 'Manual & Automated SQA', id: 'qa' },
  { label: 'Pre-Launch Bug Audits', id: 'qa' },
] as const;

export const Footer: React.FC<FooterProps> = ({ resumeUrl = '/resume.pdf', onSelectService }) => (
  <footer className="footer agency-footer">
    <div className="wrap">
      <div className="agency-footer-grid">
        <div className="agency-footer-brand">
          <a href="#hero" className="nav-brand"><span className="brand-name">Awais Mumtaz</span></a>
          <p>Custom Web Development &amp; Software Quality Assurance Studio. Engineering fast, scalable web applications and zero-defect user experiences.</p>
          <span className="footer-availability"><span className="status-dot-pulse" aria-hidden="true" /> Available for projects</span>
        </div>
        <nav aria-label="Footer services">
          <h3>Services</h3>
          <ul>{serviceLinks.map((link) => <li key={link.label}><a href="#services" onClick={() => onSelectService(link.id)}>{link.label}</a></li>)}</ul>
        </nav>
        <nav aria-label="Footer navigation">
          <h3>Navigation &amp; Proof</h3>
          <ul>
            <li><a href="#client-work">Client Deliverables</a></li>
            <li><a href="#projects">Flagship Systems</a></li>
            <li><a href="#experience">Industry Track Record</a></li>
            <li><a href="#certifications">Verified Credentials</a></li>
          </ul>
        </nav>
        <div>
          <h3>Direct Connect</h3>
          <ul>
            <li><a href={whatsappInquiryUrl("Hi Awais, I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></li>
            <li><a href="mailto:awaismumtaz1406@gmail.com">Email: awaismumtaz1406@gmail.com</a></li>
            <li><a href="https://www.linkedin.com/in/awaismumtaz1406/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com/awaismumtaz1406" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={resumeUrl} download>Download Resume (PDF)</a></li>
          </ul>
        </div>
      </div>
      <div className="agency-footer-bottom">
        <p className="footer-copy">&copy; 2026 Awais Mumtaz Studio. All rights reserved.</p>
        <a href="#hero">Back to Top ↑</a>
      </div>
    </div>
  </footer>
);
