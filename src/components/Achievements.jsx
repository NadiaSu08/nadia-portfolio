import React from 'react';
import { motion } from 'framer-motion';

export default function Achievements({ featured = [], archive = [] }) {
  if ((!featured || featured.length === 0) && (!archive || archive.length === 0)) return null;

  return (
    <section id="achievements" className="band band-alt">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-header">
            <div>
              <span className="eyebrow">Recognition</span>
              <h2 className="section-header-title">
                Grants, Honors &amp; <em>Awards</em>
              </h2>
            </div>
            <p className="section-header-note">
              National research funding, academic merit scholarships, and national entrepreneurship recognitions.
            </p>
          </div>

          {featured.length > 0 && (
            <div className="spotlight-grid">
              {featured.map((item, idx) => (
                <article
                  key={item.title}
                  className={`spotlight-panel ${idx === 0 ? 'spotlight-panel--highlight' : ''}`}
                >
                  <div>
                    <div className="spotlight-top">
                      <span className="eyebrow">{item.label}</span>
                      <span className="archive-year tabular">{item.period}</span>
                    </div>
                    <h3 className="spotlight-title">{item.title}</h3>
                    <p className="spotlight-org">{item.organization}</p>
                    <p className="spotlight-desc" style={{ marginTop: '0.75rem' }}>
                      {item.description}
                    </p>
                  </div>

                  <div className="spotlight-footer">
                    <span className="spotlight-caption">{item.highlightCaption}</span>
                    <span className="spotlight-figure tabular">{item.highlightValue}</span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {archive.length > 0 && (
            <div>
              <div className="archive-heading">Additional Competitions &amp; Incubation</div>
              <div>
                {archive.map((item) => (
                  <div className="archive-row" key={item.title}>
                    <span className="archive-year tabular">{item.period}</span>
                    <div>
                      <div className="archive-title">{item.title}</div>
                      <div className="archive-org">{item.organization}</div>
                    </div>
                    <span className="archive-cat">{item.category}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
