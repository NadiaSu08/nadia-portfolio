import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Projects({ data }) {
  const [filter, setFilter] = useState('all');

  const allProjects = useMemo(() => {
    const research = data?.research || [];
    const engineering = data?.engineering || [];
    return [...research, ...engineering];
  }, [data]);

  const visible = useMemo(() => {
    if (filter === 'research') return data?.research || [];
    if (filter === 'engineering') return data?.engineering || [];
    return allProjects;
  }, [allProjects, data, filter]);

  const tabs = [
    { id: 'all', label: 'All Work', count: allProjects.length },
    { id: 'research', label: 'Research & ML', count: data?.research?.length || 0 },
    { id: 'engineering', label: 'UX & Systems', count: data?.engineering?.length || 0 },
  ];

  return (
    <section id="projects" className="band band-alt">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-header">
            <div>
              <span className="eyebrow">Applied Work</span>
              <h2 className="section-header-title">
                Selected <em>Projects</em>
              </h2>
            </div>
            <p className="section-header-note">
              Implementations spanning interpretable ML, clinical risk modeling, accessible design systems, and full-stack architecture.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={filter === tab.id}
                className={`filter-tab ${filter === tab.id ? 'is-active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                <span>{tab.label}</span>
                <span className="filter-count tabular">{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {visible.map((project, idx) => {
              const hasLink = project.link && project.link !== '#';
              return (
                <article className="project-item" key={project.title}>
                  <div className="project-meta-top">
                    <span className="project-num tabular">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="project-cat">{project.category}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-footer">
                    <span className="project-stack">{project.stack}</span>
                    {hasLink ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <span>{project.link.includes('github') ? 'GitHub' : 'View'}</span>
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      <span className="project-internal">Institutional Work</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
