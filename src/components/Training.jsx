import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function Training({ data }) {
  const [showAdditional, setShowAdditional] = useState(false);
  if (!data || data.length === 0) return null;

  const coreItems = data.filter((item) => item.core !== false);
  const extraItems = data.filter((item) => item.core === false);
  const visibleItems = showAdditional ? [...coreItems, ...extraItems] : coreItems;

  return (
    <section id="training" className="band band-ruled">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-header">
            <div>
              <span className="eyebrow">Professional Development</span>
              <h2 className="section-header-title">
                Training &amp; <em>Certification</em>
              </h2>
            </div>
            <p className="section-header-note">
              Intensive institutional programs under JICA, BCC, BASIS, and ICT Division covering architecture, agile delivery, and QA.
            </p>
          </div>

          <div className="training-list">
            {visibleItems.map((item) => (
              <div className="training-row" key={item.title}>
                <div>
                  <div className="training-period tabular">{item.period}</div>
                  <div className="training-org">{item.organization}</div>
                </div>
                <div>
                  <h3 className="training-title">{item.title}</h3>
                  <p className="training-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {extraItems.length > 0 && (
            <button
              type="button"
              className="toggle-more-btn"
              onClick={() => setShowAdditional((prev) => !prev)}
              aria-expanded={showAdditional}
            >
              {showAdditional ? (
                <>
                  <span>Hide additional online courses</span>
                  <ChevronUp size={16} />
                </>
              ) : (
                <>
                  <span>Show {extraItems.length} additional online courses</span>
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
