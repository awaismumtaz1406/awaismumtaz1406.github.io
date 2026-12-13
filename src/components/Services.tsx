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

export type ServiceFilter = 'all' | 'website' | 'qa';

interface ServicePackage {
  title: string;
  timeline: string;
  description: string;
  stack: string;
}

const packages: Record<Exclude<ServiceFilter, 'all'>, ServicePackage[]> = {
  website: [
    { title: 'Business / Agency Sites', timeline: 'Est. 1–2 weeks', description: 'Responsive marketing pages, contact flows, SEO foundations and hosting setup.', stack: 'React · TypeScript · CSS · Vite' },
    { title: 'SaaS MVPs', timeline: 'Est. 3–6 weeks', description: 'Authentication, API integration, database-backed features and deployment for an initial product release.', stack: 'React · Node.js · TypeScript · SQL' },
    { title: 'E-Commerce & Dashboards', timeline: 'Est. 2–5 weeks', description: 'Product catalogues, checkout integrations or operational analytics, role-based screens and reporting.', stack: 'React · Node.js · SQL · REST APIs' },
  ],
  qa: [
    { title: 'Manual Functional Testing', timeline: 'Est. 3–7 days', description: 'Feature, edge-case, smoke and regression scenarios with reproducible defects and a test summary.', stack: 'Test cases · Exploratory testing · QA sign-off' },
    { title: 'Selenium Automation Suites', timeline: 'Est. 1–3 weeks', description: 'Maintainable browser scripts covering critical workflows with regression execution instructions.', stack: 'Python · Selenium · WebDriver' },
    { title: 'Mobile Responsiveness Audits', timeline: 'Est. 2–5 days', description: 'Cross-browser and viewport checks for layout, interaction, accessibility and usability defects.', stack: 'Browser DevTools · Responsive checks · QA matrix' },
  ],
};

interface ServicesProps {
  filter: ServiceFilter;
  onFilterChange: (filter: ServiceFilter) => void;
}

export const Services: React.FC<ServicesProps> = ({ filter, onFilterChange }) => (
  <section id="services" className="section" aria-labelledby="services-title">
    <div className="wrap">
      <div className="sec-header">
        <p className="sec-tag">CORE CAPABILITIES</p>
        <h2 id="services-title" className="sec-title">End-to-End Web Engineering &amp; Quality Assurance</h2>
        <p className="sec-subtitle">Whether you need a custom website built from scratch or an existing platform rigorously tested before launch, I deliver production-ready results.</p>
      </div>
      <div className="service-filter">
        <label htmlFor="service-filter">Select What You Need:</label>
        <select id="service-filter" value={filter} onChange={(event) => onFilterChange(event.target.value as ServiceFilter)}>
          <option value="all">All Services (Web Development &amp; SQA)</option>
          <option value="website">Custom Website &amp; Web App Development</option>
          <option value="qa">Software Quality Assurance (SQA) &amp; Testing</option>
        </select>
      </div>
      <div className={`services-grid${filter !== 'all' ? ' services-grid-detail' : ''}`} aria-live="polite">
        {services.filter((service) => filter === 'all' || service.id === filter).map((service) => (
          <article key={service.id} className="service-card tactile-tilt">
            <div className="service-number" aria-hidden="true">{service.number}</div>
            <h3>{service.title}</h3>
            <p className="service-tagline">{service.tagline}</p>
            <p className="service-description">{service.description}</p>
            <ul className="service-deliverables">
              {service.deliverables.map((item) => (
                <li key={item}><span aria-hidden="true">✓</span>{item}</li>
              ))}
            </ul>
            {filter !== 'all' && (
              <div className="service-package-detail">
                <h4>Service packages</h4>
                <div className="service-package-grid">
                  {packages[service.id].map((item) => (
                    <div key={item.title} className="service-package">
                      <span className="service-package-time">{item.timeline}</span>
                      <h5>{item.title}</h5>
                      <p>{item.description}</p>
                      <p className="service-package-stack">{item.stack}</p>
                    </div>
                  ))}
                </div>
                {service.id === 'qa' && (
                  <div className="sample-bug-report">
                    <h5>Sample bug report deliverable</h5>
                    <p><strong>Illustrative example:</strong> Checkout button unresponsive on a narrow viewport. Severity: High.</p>
                    <p><strong>Reproduction:</strong> Open cart at mobile width, tap checkout. Expected: checkout opens. Actual: no response.</p>
                    <p>Each report includes environment, steps, expected and actual results, severity, evidence and retest status.</p>
                  </div>
                )}
                <p className="service-estimate-note">Estimated turnaround depends on scope, integrations, content readiness and review cycles.</p>
              </div>
            )}
            <a className="btn btn-primary service-cta" href={whatsappInquiryUrl(SERVICE_INQUIRIES[service.id])} target="_blank" rel="noopener noreferrer">{filter === 'website' ? 'Get Website Quote ↗' : service.cta}</a>
          </article>
        ))}
      </div>
      <div className="delivery-process" aria-labelledby="process-title">
        <p className="sec-tag">HOW WE DELIVER</p>
        <h3 id="process-title">How We Deliver</h3>
        <ol className="process-grid">
          {[
            ['01', 'Discovery & Scope', 'Define goals, pages, or QA test coverage in a 15-min call.'],
            ['02', 'Architecture & Build', 'Rapid, modular development or automated Selenium test scripting.'],
            ['03', 'Rigorous QA Sign-Off', 'Cross-device responsiveness, edge-case testing, and speed optimization.'],
            ['04', 'Launch & Handoff', 'Production cloud deployment, documentation, and post-launch support.'],
          ].map(([number, title, description]) => (
            <li className="process-step" key={number}>
              <span className="process-number">{number}</span>
              <h4>{title}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
