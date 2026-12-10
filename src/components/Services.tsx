import React from 'react';

export const SERVICE_INQUIRIES = {
  website: "Hi Awais, I'd like to discuss building a custom website/web app.",
  qa: "Hi Awais, I'm interested in an SQA / testing audit for my application.",
  package: "Hi Awais, I'd like to discuss a full-stack development and QA package for my project.",
} as const;

export const whatsappInquiryUrl = (message: string): string =>
  `https://wa.me/923288421580?text=${encodeURIComponent(message)}`;

const services = [
  {
    id: 'website', number: '01', title: 'Custom Website & Web App Development',
    tagline: 'Any Website · Business · SaaS · E-Commerce · Custom Portals',
    description: 'Complete design, frontend/backend architecture, database integration, and cloud deployment tailored to your business goals.',
    deliverables: [
      'High-converting Business, Agency & Portfolio Websites',
      'Full-Stack Web Applications & SaaS MVPs (React 19, TypeScript, Node.js)',
      'Custom Dashboards, E-Commerce & AI/API Integrations',
      'Responsive Mobile-First UI, SEO Setup & Fast Cloud Deployment',
    ],
    cta: 'Request Website Quote ↗',
  },
  {
    id: 'qa', number: '02', title: 'Software Quality Assurance (SQA) & Testing Audits',
    tagline: 'Manual QA · Selenium Automation · Pre-Launch Audits',
    description: 'Comprehensive defect detection, cross-browser/mobile testing, and automated regression suites to ensure zero critical bugs in production.',
    deliverables: [
      'End-to-End Functional, Alpha/Beta & Regression Testing',
      'Automated Browser Test Scripts (Python & Selenium)',
      'Mobile App UI/UX Responsiveness & Edge-Case Audits',
      'Detailed Bug Reproduction Reports & QA Sign-Off Matrices',
    ],
    cta: 'Book QA Audit ↗',
  },
] as const;

export const Services: React.FC = () => (
  <section id="services" className="section" aria-labelledby="services-title">
    <div className="wrap">
      <div className="sec-header">
        <p className="sec-tag">CORE CAPABILITIES</p>
        <h2 id="services-title" className="sec-title">End-to-End Web Engineering &amp; Quality Assurance</h2>
        <p className="sec-subtitle">Whether you need a custom website built from scratch or an existing platform rigorously tested before launch, I deliver production-ready results.</p>
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <article key={service.id} className="service-card">
            <div className="service-number" aria-hidden="true">{service.number}</div>
            <h3>{service.title}</h3>
            <p className="service-tagline">{service.tagline}</p>
            <p className="service-description">{service.description}</p>
            <ul className="service-deliverables">
              {service.deliverables.map((item) => (
                <li key={item}><span aria-hidden="true">✓</span>{item}</li>
              ))}
            </ul>
            <a className="btn btn-primary service-cta" href={whatsappInquiryUrl(SERVICE_INQUIRIES[service.id])} target="_blank" rel="noopener noreferrer">{service.cta}</a>
          </article>
        ))}
      </div>
    </div>
  </section>
);
