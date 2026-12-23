import React from 'react';
import { motion } from 'framer-motion';

export default function Leadership({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <section id="leadership" className="band band-alt">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-header">
            <div>
              <span className="eyebrow">Community &amp; Service</span>
              <h2 className="section-header-title">
                Academic Service &amp; <em>Leadership</em>
              </h2>
            </div>
            <p className="section-header-note">
              Mentoring creative teams, directing university IT initiatives, and supporting student communities.
            </p>
          </div>

          <div className="leadership-grid">
            {data.map((item) => (
              <article className="leadership-col" key={`${item.role}-${item.organization}`}>
                <div className="leadership-period tabular">{item.period}</div>
                <h3 className="leadership-role">{item.role}</h3>
                <p className="leadership-org">{item.organization}</p>
                <p className="leadership-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
