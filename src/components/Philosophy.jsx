import React from 'react';
import { motion } from 'framer-motion';

export default function Philosophy() {
  const pillars = [
    {
      num: '01',
      title: 'Explainable & Interpretable AI',
      desc: 'Black-box predictions undermine clinical trust. My research combines attention architectures, SHAP, and LIME to make deep learning models transparent and verifiable in healthcare.',
    },
    {
      num: '02',
      title: 'Human-Centered Design & HCI',
      desc: 'Drawing from real-world UX engineering, I shape intelligent systems around accessibility (WCAG), cognitive clarity, and the practical workflows of clinicians and everyday users.',
    },
    {
      num: '03',
      title: 'Scalable Information Systems',
      desc: 'From national e-governance portals to RESTful risk-mapping APIs, I translate rigorous research and design systems into dependable platforms built for scale.',
    },
  ];

  return (
    <section id="philosophy" className="band band-dark">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow eyebrow-dark">Approach &amp; Philosophy</div>
          <p className="philosophy-quote" style={{ marginTop: '1rem' }}>
            Intelligent systems earn trust when people can <em>see how they reason</em>, interact with them effortlessly, and rely on them in critical contexts.
          </p>

          <div className="pillars-grid">
            {pillars.map((p) => (
              <div className="pillar" key={p.num}>
                <span className="pillar-num">{p.num}</span>
                <h3 className="pillar-title">{p.title}</h3>
                <p className="pillar-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
