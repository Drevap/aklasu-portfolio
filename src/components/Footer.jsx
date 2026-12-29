import React from 'react';
import { site } from '../data.js';
import { ArrowUpIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a className="navbar__brand" href="#home">
            <span className="navbar__monogram" aria-hidden="true">{site.initials}</span>
            <span className="navbar__brand-text">
              <strong>{site.shortName}</strong>
              <small>{site.role}</small>
            </span>
          </a>
          <p>Built with React &amp; clean CSS. Designed mobile-first in Nsawam/Accra, Ghana.</p>
        </div>

        <div className="footer__socials" aria-label="Social links">
          <a href={`mailto:${site.email}`} aria-label="Email" title="Email">
            <MailIcon width={18} height={18} />
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <GithubIcon width={18} height={18} />
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <LinkedinIcon width={18} height={18} />
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <a href="#home" className="footer__top">
          Back to top <ArrowUpIcon width={16} height={16} />
        </a>
      </div>
    </footer>
  );
}
