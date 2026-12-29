import React from 'react';
import { site, skills } from '../data.js';
import { ArrowRightIcon, MapPinIcon, SparkleIcon } from './Icons.jsx';

const highlights = [
  { value: '4+', label: 'Featured Projects' },
  { value: '2+ yrs', label: 'Internship Experience' },
  { value: '3', label: 'Claude Academy Certs' },
];

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Available for freelance &amp; collaboration
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="text-gradient">{site.name}</span>
          </h1>

          <p className="hero__role">
            <span className="hero__role-line" aria-hidden="true" />
            {site.role}
          </p>

          <p className="hero__location">
            <MapPinIcon width={16} height={16} />
            {site.location}
          </p>

          <p className="hero__intro">
            I build fast, accessible, mobile-first web experiences with{' '}
            <strong>HTML5</strong>, <strong>CSS3</strong>, <strong>JavaScript (ES6+)</strong>, and{' '}
            <strong>React</strong> — paired with AI-assisted development workflows to take ideas
            from concept to shipped product.
          </p>

          <ul className="hero__skills" aria-label="Core skills">
            {skills.map((skill) => (
              <li key={skill} className="skill-chip">
                {skill}
              </li>
            ))}
          </ul>

          <div className="hero__ctas">
            <a href="#projects" className="btn btn--primary">
              View Projects
              <ArrowRightIcon width={17} height={17} />
            </a>
            <a href="#contact" className="btn btn--secondary">
              Hire Me
            </a>
          </div>

          <div className="hero__stats" aria-label="Highlights">
            {highlights.map((item) => (
              <div key={item.label} className="hero__stat">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="code-card">
            <div className="code-card__bar">
              <span className="code-card__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="code-card__filename">developer.profile.js</span>
              <span className="code-card__badge">online</span>
            </div>
            <pre className="code-card__body">
              <code>
                <span className="tok-comment">// Building for the web, from Accra</span>
                {'\n'}
                <span className="tok-keyword">const</span>{' '}
                <span className="tok-var">developer</span> = {'{'}
                {'\n'}  <span className="tok-prop">name</span>:{' '}
                <span className="tok-string">&apos;Kwesi Christopher&apos;</span>,
                {'\n'}  <span className="tok-prop">role</span>:{' '}
                <span className="tok-string">&apos;Frontend Web Developer&apos;</span>,
                {'\n'}  <span className="tok-prop">basedIn</span>:{' '}
                <span className="tok-string">&apos;Nsawam / Accra, GH&apos;</span>,
                {'\n'}  <span className="tok-prop">stack</span>: [
                {'\n'}    <span className="tok-string">&apos;HTML5&apos;</span>,{' '}
                <span className="tok-string">&apos;CSS3&apos;</span>,
                {'\n'}    <span className="tok-string">&apos;JavaScript ES6+&apos;</span>,
                {'\n'}    <span className="tok-string">&apos;React&apos;</span>,
                {'\n'}  ],
                {'\n'}  <span className="tok-prop">workflow</span>:{' '}
                <span className="tok-string">&apos;AI-assisted&apos;</span>,
                {'\n'}  <span className="tok-prop">availableForWork</span>:{' '}
                <span className="tok-bool">true</span>,
                {'\n'}{'}'};
              </code>
            </pre>
            <div className="code-card__footer">
              <span className="code-card__sparkle">
                <SparkleIcon width={15} height={15} />
                Claude Academy Certified
              </span>
              <span className="code-card__status">
                <i /> Ready to ship
              </span>
            </div>
          </div>
          <div className="hero__floating-tag hero__floating-tag--top">React · ES6+ · UI</div>
          <div className="hero__floating-tag hero__floating-tag--bottom">Mobile-first by default</div>
        </div>
      </div>
    </section>
  );
}
