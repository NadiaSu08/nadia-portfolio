import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Copy, Check } from 'lucide-react';

export default function References({ data }) {
  const [copiedEmail, setCopiedEmail] = useState(null);
  if (!data || data.length === 0) return null;

  const handleCopy = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="references" className="band band-ruled">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          {data.map((ref) => (
            <div className="reference-strip" key={ref.email || ref.name}>
              <div>
                <span className="eyebrow">Academic Reference</span>
                <h2 className="reference-name">{ref.name}</h2>
                <p className="reference-role">
                  {ref.title}, {ref.department}
                </p>
                <p className="reference-inst">{ref.institution}</p>
                {ref.additional && <p className="reference-note">{ref.additional}</p>}
              </div>

              <div className="reference-contacts">
                {ref.email && (
                  <div className="ref-contact-row">
                    <a href={`mailto:${ref.email}`} className="ref-contact-link">
                      <Mail size={16} color="var(--accent)" />
                      <span>{ref.email}</span>
                    </a>
                    <button
                      type="button"
                      className="copy-mini-btn"
                      onClick={() => handleCopy(ref.email)}
                      aria-label={`Copy ${ref.email}`}
                    >
                      {copiedEmail === ref.email ? (
                        <>
                          <Check size={12} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {ref.phone && (
                  <div className="ref-contact-row">
                    <a href={`tel:${ref.phone.replace(/\s+/g, '')}`} className="ref-contact-link tabular">
                      <Phone size={16} color="var(--accent)" />
                      <span>{ref.phone}</span>
                    </a>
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
