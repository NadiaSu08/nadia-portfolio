import React from 'react';
import { motion } from 'framer-motion';

export default function Experience({ data }) {
  return (
    <section id="experience" className="band band-alt">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-header">
            <div>
              <span className="eyebrow">Practice &amp; Industry</span>
              <h2 className="section-header-title">
                Professional <em>Experience</em>
              </h2>
            </div>
            <p className="section-header-note">
              Leading UX design, accessibility compliance, and frontend delivery for high-traffic national citizen systems.
            </p>
          </div>

          {data.map((exp, idx) => (
            <div className="exp-spread" key={idx}>
              <div className="exp-sticky">
                <div className="exp-period tabular">{exp.period}</div>
                <h3 className="exp-role">{exp.role}</h3>
                <div className="exp-company">{exp.company}</div>
                <div className="exp-location">{exp.location}</div>

                {exp.metrics && (
                  <div className="exp-metrics">
                    {exp.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="exp-metric-val tabular">{m.value}</div>
                        <div className="exp-metric-lbl">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <ul className="exp-bullets">
                  {exp.responsibilities.map((res, i) => (
                    <li key={i}>{res}</li>
                  ))}
                </ul>

                {exp.keyInitiatives && exp.keyInitiatives.length > 0 && (
                  <div>
                    <div className="initiatives-heading">Key National E-Government Initiatives</div>
                    <div className="initiatives-grid">
                      {exp.keyInitiatives.map((init) => (
                        <div className="initiative-row" key={init.name}>
                          <span className="initiative-name">{init.name}</span>
                          <span className="initiative-agency">{init.agency}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
