import React from 'react';
import { timeline } from '../data.js';
import { SparkleIcon } from './Icons.jsx';

export default function Timeline() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">My Journey</span>
          <h2 className="section-title">Experience &amp; Education</h2>
          <p className="section-subtitle">
            Hands-on industry experience, formal computer science training, and modern
            AI-assisted development certifications.
          </p>
        </div>

        <ol className="timeline">
          {timeline.map((item) => (
            <li key={item.id} className="timeline__item">
              <div className="timeline__marker" aria-hidden="true">
                {item.type === 'Certifications' ? (
                  <SparkleIcon width={16} height={16} />
                ) : (
                  <span className="timeline__marker-dot" />
                )}
              </div>
              <article className="timeline__card">
                <div className="timeline__meta">
                  <span className={`timeline__type timeline__type--${item.type.toLowerCase()}`}>
                    {item.type}
                  </span>
                  <span className="timeline__period">{item.period}</span>
                </div>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__org">{item.organization}</p>
                <p className="timeline__description">{item.description}</p>
                <ul className="timeline__tags">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
