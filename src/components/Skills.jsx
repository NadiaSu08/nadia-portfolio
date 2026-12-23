import React from 'react';
import { motion } from 'framer-motion';

export default function Skills({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <section id="skills" className="band band-ruled">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-header">
            <div>
              <span className="eyebrow">Capabilities</span>
              <h2 className="section-header-title">
                Technical <em>Skills</em>
              </h2>
            </div>
            <p className="section-header-note">
              Methods, frameworks, explainability toolkits, and accessibility-focused engineering technologies.
            </p>
          </div>

          <div className="skills-matrix">
            {data.map((group) => (
              <div className="skill-row" key={group.category}>
                <h3 className="skill-category">{group.category}</h3>
                <ul className="skill-items" aria-label={group.category}>
                  {group.items.map((item) => (
                    <li className="skill-chip" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
