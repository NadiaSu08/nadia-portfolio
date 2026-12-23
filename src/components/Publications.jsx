import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

function highlightAuthor(authors) {
  const parts = authors.split(/(Nadia Sultana)/g);
  return parts.map((part, idx) =>
    part === 'Nadia Sultana' ? (
      <span key={idx} className="pub-author-me">
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export default function Publications({ data }) {
  const [filter, setFilter] = useState('all');

  const allEntries = useMemo(() => {
    const journals = (data.journals || []).map((p) => ({ ...p, kind: 'Q1 Journal', isJournal: true }));
    const conferences = (data.conferences || []).map((p) => ({ ...p, kind: 'Conference', isJournal: false }));
    return [...journals, ...conferences].sort((a, b) => (b.sortDate || '').localeCompare(a.sortDate || ''));
  }, [data]);

  const counts = useMemo(
    () => ({
      all: allEntries.length,
      journal: allEntries.filter((p) => p.isJournal).length,
      conference: allEntries.filter((p) => !p.isJournal).length,
      first: allEntries.filter((p) => p.firstAuthor).length,
    }),
    [allEntries]
  );

  const visible = useMemo(() => {
    switch (filter) {
      case 'journal':
        return allEntries.filter((p) => p.isJournal);
      case 'conference':
        return allEntries.filter((p) => !p.isJournal);
      case 'first':
        return allEntries.filter((p) => p.firstAuthor);
      default:
        return allEntries;
    }
  }, [allEntries, filter]);

  const tabs = [
    { id: 'all', label: 'All Publications', count: counts.all },
    { id: 'journal', label: 'Q1 Journals', count: counts.journal },
    { id: 'conference', label: 'Conferences', count: counts.conference },
    { id: 'first', label: 'First Author', count: counts.first },
  ];

  return (
    <section id="publications" className="band">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-header">
            <div>
              <span className="eyebrow">Selected Bibliography</span>
              <h2 className="section-header-title">
                Research <em>Publications</em>
              </h2>
            </div>
            <p className="section-header-note">
              Peer-reviewed articles in Q1 journals and international IEEE &amp; federated learning conferences. All six works are published.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter publications">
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

          <div className="pub-list" role="region" aria-live="polite">
            {visible.map((pub) => (
              <article className="pub-row" key={pub.title}>
                <div className="pub-aside">
                  <span className="pub-year tabular">{pub.year}</span>
                  <span className="pub-type">{pub.kind}</span>
                  <span className="pub-status">
                    <span className="pub-status-dot" aria-hidden="true" />
                    {pub.status}
                  </span>
                </div>

                <div>
                  <h3 className="pub-title">{pub.title}</h3>
                  <p className="pub-authors">{highlightAuthor(pub.authors)}</p>

                  <div className="pub-venue-line">
                    <span className="pub-venue">{pub.venue}</span>
                    {(pub.volume || pub.pages) && (
                      <span className="pub-volume">
                        {pub.volume || ''}
                        {pub.volume && pub.pages ? ', ' : ''}
                        {pub.pages || ''}
                      </span>
                    )}
                    {pub.firstAuthor && (
                      <span className="pub-inline-badge">First Author</span>
                    )}
                    {pub.tags?.map((tag) => {
                      const isQ1 = tag.toLowerCase().includes('q1');
                      const isThesis = tag.toLowerCase().includes('thesis');
                      return (
                        <span
                          key={tag}
                          className={`pub-inline-badge ${isQ1 ? 'pub-inline-badge--q1' : isThesis ? 'pub-inline-badge--accent' : ''}`}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
