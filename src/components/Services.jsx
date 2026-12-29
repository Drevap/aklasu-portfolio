import React from 'react';
import { services } from '../data.js';
import { ArrowRightIcon, CheckIcon, LayoutIcon, NetworkIcon, WrenchIcon } from './Icons.jsx';

const icons = {
  layout: LayoutIcon,
  wrench: WrenchIcon,
  network: NetworkIcon,
};

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">What I Can Do</span>
          <h2 className="section-title">Services I Offer</h2>
          <p className="section-subtitle">
            From building a brand-new site to keeping your existing systems running smoothly —
            reliable, clear communication from start to finish.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = icons[service.icon] || LayoutIcon;
            return (
              <article key={service.id} className="service-card">
                <div className="service-card__top">
                  <span className="service-card__icon">
                    <Icon width={24} height={24} />
                  </span>
                  <span className="service-card__number">{service.number}</span>
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">{service.description}</p>
                <ul className="service-card__list">
                  {service.points.map((point) => (
                    <li key={point}>
                      <CheckIcon width={16} height={16} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="service-card__link">
                  Discuss this service
                  <ArrowRightIcon width={16} height={16} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
