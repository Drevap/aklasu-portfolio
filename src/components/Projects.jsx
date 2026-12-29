import React, { useMemo, useState } from 'react';
import { filters, projects } from '../data.js';
import { ArrowRightIcon, ExternalLinkIcon } from './Icons.jsx';

function ProjectArt({ variant }) {
  if (variant === 'todo') {
    return (
      <div className="art art--todo" aria-hidden="true">
        <div className="art-todo">
          <div className="art-todo__header">
            <span className="art-todo__title">Today&apos;s Tasks</span>
            <span className="art-todo__count">3 / 4</span>
          </div>
          <div className="art-todo__row is-done"><i /> Ship responsive navbar</div>
          <div className="art-todo__row is-done"><i /> Refactor React state</div>
          <div className="art-todo__row"><i /> Test mobile breakpoints</div>
          <div className="art-todo__row"><i /> Deploy portfolio</div>
        </div>
      </div>
    );
  }

  if (variant === 'traffic') {
    return (
      <div className="art art--traffic" aria-hidden="true">
        <div className="art-phone">
          <div className="art-phone__notch" />
          <div className="art-phone__map">
            <span className="art-phone__road art-phone__road--v" />
            <span className="art-phone__road art-phone__road--h" />
            <span className="art-phone__pin art-phone__pin--a" />
            <span className="art-phone__pin art-phone__pin--b" />
          </div>
          <div className="art-phone__card">
            <span className="art-phone__route" />
            <span className="art-phone__route art-phone__route--short" />
          </div>
        </div>
        <span className="art__label">ACCRA · LIVE ROUTES</span>
      </div>
    );
  }

  if (variant === 'blog') {
    return (
      <div className="art art--blog" aria-hidden="true">
        <div className="art-blog">
          <div className="art-blog__nav">
            <span className="art-blog__logo" />
            <span />
            <span />
            <span />
          </div>
          <div className="art-blog__hero">
            <span className="art-blog__line art-blog__line--title" />
            <span className="art-blog__line" />
            <span className="art-blog__line art-blog__line--short" />
          </div>
          <div className="art-blog__cards">
            <div className="art-blog__card"><i /><span /><span /></div>
            <div className="art-blog__card"><i /><span /><span /></div>
            <div className="art-blog__card"><i /><span /><span /></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="art art--css" aria-hidden="true">
      <div className="art-css">
        <div className="art-css__grid" />
        <div className="art-css__shape art-css__shape--one">&lt;/&gt;</div>
        <div className="art-css__shape art-css__shape--two">CSS3</div>
        <div className="art-css__orb" />
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter]
  );

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Selected Work</span>
          <h2 className="section-title">Projects I&apos;ve Built</h2>
          <p className="section-subtitle">
            A mix of front-end web builds, layout experiments, and a mobile project built for
            real-world mobility challenges in Accra.
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter projects by technology">
          {filters.map((filter) => {
            const count =
              filter === 'All'
                ? projects.length
                : projects.filter((project) => project.category === filter).length;
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                id={`tab-${filter.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`}
                aria-selected={isActive}
                aria-controls="projects-panel"
                className={`filter-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
                <span className="filter-tab__count">{count}</span>
              </button>
            );
          })}
        </div>

        <div
          id="projects-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeFilter.replace(/[^a-z0-9]/gi, '-').toLowerCase()}`}
          className="projects-grid"
        >
          {visibleProjects.map((project) => {
            const isExternal = project.link.startsWith('http');
            return (
              <article key={project.id} className="project-card">
                <div className="project-card__art">
                  <ProjectArt variant={project.art} />
                  <span className="project-card__badge">{project.category}</span>
                  {project.featured && (
                    <span className="project-card__flag">Final Year Project</span>
                  )}
                </div>

                <div className="project-card__body">
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__summary">{project.summary}</p>
                  <ul className="tag-list" aria-label="Technologies and features">
                    {project.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-card__footer">
                  <a
                    className="project-card__link"
                    href={project.link}
                    {...(isExternal
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {project.linkLabel}
                    {isExternal ? (
                      <ExternalLinkIcon width={16} height={16} />
                    ) : (
                      <ArrowRightIcon width={16} height={16} />
                    )}
                  </a>
                  {isExternal && <span className="project-card__host">github.com</span>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
