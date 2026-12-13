import React, { useEffect, useState } from 'react';
import type { ServiceFilter } from './Services';
import type { PersonalInfo } from '../types';

interface ContactProps {
  personal: PersonalInfo;
  serviceFilter?: ServiceFilter;
}

const tracks = ['Custom Website / Web App', 'SQA & Testing Audit', 'Full-Stack Build + QA Package'] as const;
const scopes = ['Business / Agency Website', 'SaaS MVP / Dashboard', 'E-Commerce Platform', 'Manual + Selenium QA Audit', 'Custom Solution'] as const;
const timelines = ['Urgent (< 1 Week)', 'Standard (2–3 Weeks)', 'Flexible / Ongoing'] as const;
const whatsappNumber = '923094801684';

export const Contact: React.FC<ContactProps> = ({ personal, serviceFilter = 'all' }) => {
  const [track, setTrack] = useState<typeof tracks[number]>(tracks[0]);
  const [scope, setScope] = useState<typeof scopes[number]>(scopes[0]);
  const [timeline, setTimeline] = useState<typeof timelines[number]>(timelines[1]);
  const [summary, setSummary] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  const selectTrack = (next: typeof tracks[number]) => {
    setTrack(next);
    setScope(current => next === tracks[1] ? scopes[3] : current === scopes[3] ? scopes[0] : current);
  };

  useEffect(() => {
    if (serviceFilter === 'website') selectTrack(tracks[0]);
    if (serviceFilter === 'qa') selectTrack(tracks[1]);
  }, [serviceFilter]);

  const brief = [
    'Hi Awais, I would like to discuss a project.',
    '',
    '*Project Brief*',
    'Service Track: ' + track,
    'Project Type / Scope: ' + scope,
    'Estimated Timeline: ' + timeline,
    'Brief Summary: ' + (summary.trim() || 'To be discussed'),
  ].join('\n');
  const whatsappUrl = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(brief);
  const emailUrl = 'mailto:' + personal.contact.email + '?subject=' + encodeURIComponent('Project inquiry: ' + track) + '&body=' + encodeURIComponent(brief.replace('*Project Brief*', 'Project Brief'));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.contact.email);
      setCopyStatus('Email copied!');
    } catch {
      setCopyStatus('Copy unavailable. Select the email address to copy it manually.');
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="sec-header">
          <p className="sec-tag">START YOUR PROJECT</p>
          <h2 className="sec-title" id="contact-title">Let&#39;s Discuss Your Project</h2>
          <p className="sec-subtitle">Have a website idea or an application that needs thorough QA testing? Let's discuss your project scope, timeline, and deliverables.</p>
        </div>
        <div className="quote-builder-grid">
          <aside className="quote-info tactile-surface">
            <p className="sec-tag">DIRECT CONNECT</p>
            <h3>Awais Mumtaz Studio</h3>
            <p>Web development &amp; software quality assurance · {personal.location}</p>
            <span className="quote-response"><span className="status-dot-pulse" aria-hidden="true" /> Avg. Response Time: &lt; 2 Hours</span>
            <a className="quote-direct-card" href={'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent("Hi Awais, I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer">
              <strong>Message on WhatsApp ↗</strong><span>Start a direct conversation about your project</span>
            </a>
            <div className="quote-direct-card">
              <strong>Email</strong>
              <a href={'mailto:' + personal.contact.email}>{personal.contact.email}</a>
              <button type="button" className="btn btn-outline" onClick={copyEmail}>Copy Email</button>
              <span role="status" aria-live="polite">{copyStatus}</span>
            </div>
            <div className="quote-socials">
              {personal.socials.filter((social) => social.label === 'LinkedIn' || social.label === 'GitHub').map((social) => (
                <a key={social.label} href={social.url} className="btn btn-outline" target="_blank" rel="noopener noreferrer">{social.label}</a>
              ))}
            </div>
          </aside>
          <form className="quote-form tactile-surface" onSubmit={(event) => { event.preventDefault(); window.open(whatsappUrl, '_blank', 'noopener,noreferrer'); }}>
            <p className="sec-tag">PROJECT BRIEF</p>
            <h3>Build your project brief</h3>
            <label htmlFor="quote-track">Service Track</label>
            <select id="quote-track" value={track} onChange={(event) => selectTrack(event.target.value as typeof tracks[number])}>
              {tracks.map((item) => <option key={item}>{item}</option>)}
            </select>
            <label htmlFor="quote-scope">Project Type / Scope</label>
            <select id="quote-scope" value={scope} onChange={(event) => setScope(event.target.value as typeof scopes[number])}>
              {scopes.map((item) => <option key={item}>{item}</option>)}
            </select>
            <label htmlFor="quote-timeline">Estimated Timeline</label>
            <select id="quote-timeline" value={timeline} onChange={(event) => setTimeline(event.target.value as typeof timelines[number])}>
              {timelines.map((item) => <option key={item}>{item}</option>)}
            </select>
            <label htmlFor="quote-summary">Brief Summary</label>
            <textarea id="quote-summary" value={summary} onChange={(event) => setSummary(event.target.value)} rows={4} maxLength={1000} placeholder="Tell me about your goals or share a website URL to audit." />
            <span className="quote-hint">{summary.length}/1000 · Your brief will open in WhatsApp or your email app for review before sending.</span>
            <div className="quote-actions">
              <button className="btn btn-primary btn-lg" type="submit">Send Brief via WhatsApp ↗</button>
              <a className="btn btn-outline btn-lg" href={emailUrl}>Send via Email</a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
