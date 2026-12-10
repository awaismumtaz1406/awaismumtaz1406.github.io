import React from 'react';

export const Footer: React.FC<{ resumeUrl?: string }> = ({ resumeUrl = '/resume.pdf' }) => {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="footer-copy">&copy; 2026 Awais Mumtaz. All rights reserved.</p>
        <div className="footer-social-icons">
          <a href={resumeUrl} download className="footer-resume-link">Resume (PDF)</a>
          <a
            href="https://www.linkedin.com/in/awaismumtaz1406/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-btn"
            aria-label="LinkedIn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
          <a
            href="https://github.com/awaismumtaz1406"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-btn"
            aria-label="GitHub"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>
          <a
            href="https://wa.me/923288421580?text=Hi%20Awais,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-btn footer-icon-wa"
            aria-label="WhatsApp"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.59 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.96 7.42C8.74 7.42 8.52 7.43 8.33 7.78C8.11 8.18 7.47 8.78 7.47 10.01C7.47 11.24 8.37 12.43 8.49 12.6C8.62 12.77 10.22 15.39 12.75 16.37C14.86 17.18 15.29 17.02 15.75 16.98C16.21 16.94 17.23 16.38 17.44 15.79C17.65 15.2 17.65 14.69 17.59 14.59C17.53 14.49 17.36 14.43 17.1 14.3C16.84 14.17 15.54 13.53 15.3 13.44C15.06 13.35 14.89 13.31 14.72 13.57C14.55 13.83 14.07 14.4 13.92 14.57C13.78 14.74 13.63 14.76 13.37 14.63C13.11 14.5 12.28 14.23 11.29 13.35C10.52 12.67 10 11.83 9.85 11.57C9.7 11.31 9.83 11.17 9.96 11.04C10.08 10.92 10.23 10.73 10.36 10.58C10.49 10.43 10.54 10.32 10.63 10.15C10.72 9.98 10.67 9.83 10.61 9.7C10.55 9.57 10.03 8.3 9.81 7.78C9.6 7.27 9.39 7.34 9.23 7.33L8.96 7.42Z" />
            </svg>
          </a>
          <a
            href="mailto:awaismumtaz1406@gmail.com"
            className="footer-icon-btn"
            aria-label="Email"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};
