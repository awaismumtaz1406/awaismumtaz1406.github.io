import React from 'react';
import { ClientWork as ClientWorkType } from '../types';

interface ClientWorkProps {
  data: ClientWorkType;
}

export const ClientWork: React.FC<ClientWorkProps> = ({ data }) => {
  return (
    <section id="client-work" className="section">
      <div className="wrap" id="client-deliverables">
        <div className="sec-header">
          <p className="sec-tag">Client Work</p>
          <h2 className="sec-title">Portfolio Website for a Machine Learning Engineer</h2>
          <p className="sec-subtitle">
            I built this website for {data.client}, PhD, to bring his engineering projects, research, and publications together in one place.
          </p>
        </div>

        <div className="client-section-card">
          {/* Left: Project Scope & Engineering Highlights */}
          <div className="client-work-info">
            <h3>{data.client}, PhD</h3>
            <p className="client-meta-line">
              Machine Learning Engineer · {data.period}
            </p>

            <ul className="client-work-bullets">
              <li>Featured projects give hiring teams a quick overview of Waseem’s engineering work.</li>
              <li>Dedicated sections let research collaborators explore his technical interests and publications.</li>
              <li>A separate learning page showcases certifications and professional development.</li>
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <a href="https://waseemraza844.github.io/portfolio/index.html"
                target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <span>View live portfolio &#x2197;</span>
              </a>
              <a href={data.liveUrl} target="_blank" rel="noopener noreferrer"
                style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
                View certifications &#x2197;
              </a>
            </div>
          </div>

          {/* Right: Authentic Testimonial Box */}
          <div className="client-quote-card">
            <div>
              <div className="quote-stars" aria-label="5 out of 5 stars client rating">
                &#x2605;&#x2605;&#x2605;&#x2605;&#x2605;
              </div>
              <p className="quote-text">
                &ldquo;{data.testimonial.quote}&rdquo;
              </p>
            </div>

            <div className="quote-author-block">
              <div className="quote-avatar" aria-hidden="true">
                WR
              </div>
              <div>
                <p className="quote-name">{data.testimonial.author}</p>
                <p className="quote-role">{data.testimonial.title}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
