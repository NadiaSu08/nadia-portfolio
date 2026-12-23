import React from 'react';
import { motion } from 'framer-motion';

export default function Education({ data }) {
  return (
    <section id="education" className="band band-ruled">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-header">
            <div>
              <span className="eyebrow">Academic Record</span>
              <h2 className="section-header-title">
                <em>Education</em>
              </h2>
            </div>
            <p className="section-header-note">
              Graduate and undergraduate degrees in Information and Communication Technology from Jahangirnagar University.
            </p>
          </div>

          <div className="transcript-list">
            {data.map((edu) => (
              <div className="transcript-row" key={edu.degree}>
                <div className="transcript-period tabular">{edu.period}</div>

                <div>
                  <h3 className="transcript-degree">{edu.degree}</h3>
                  <p className="transcript-inst">{edu.institution}</p>
                  {(edu.note || edu.honors) && (
                    <p className="transcript-note">{edu.note || edu.honors}</p>
                  )}
                </div>

                <div className="transcript-gpa">
                  <div>
                    <span className="transcript-gpa-val tabular">{edu.gpa}</span>
                    {edu.scale && <span className="transcript-gpa-scale tabular">/{edu.scale}</span>}
                  </div>
                  <div className="transcript-gpa-lbl">CGPA</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
