import React from 'react';
import publications from '@site/src/data/publications.json';
import styles from './Publications.module.css';

const ME = 'Samuele Burattini';

// Extra material for a paper, keyed by its exact title.
const EXTRAS = {
  'Concurrency Model of BDI Programming Frameworks: Why Should We Control It?': {
    Poster: '/posters/poster AAMAS 24.png',
  },
  'JaKtA: Closing the Tooling Gap for Mainstream BDI': {
    Slides: '/talks/EUMAS 2024 - JaKtA.pdf',
  },
  'Towards Framing the Agents & Artifacts Conceptual Model at the Knowledge Level: First Ideas and Experiments': {
    Slides: '/talks/EMAS_2023_Live_Presentation.pdf',
  },
  'Domain-Expert Configuration of Hypermedia Multi-Agent Systems in Industrial Use Cases': {
    Poster: '/posters/poster AAMAS 23.pdf',
  },
  'Supporting Adaptive Multi-Agent Systems with Digital Twins Environments': {
    Slides: '/talks/EUMAS 2023 PhD Day.pdf',
    Poster: '/posters/Poster EUMAS 23.png',
  },
  'Towards Linked Data for Ecosystems of Digital Twins': {
    Slides: '/talks/_EDTConf____Slides_Linked_Data.pdf',
  },
  'The Two Faces of Interoperability: Bridging Cyber and Physical Spaces with Digital Twins': {
    Slides: '/talks/DCOSS-IoTI5 - Interoperability.pdf',
  },
  'The Gap Between BDI Agents and Semantic Hypermedia and What We Can Do About It': {
    Slides: '/talks/Hyperagents 2025 slides.pdf',
  },
};

function byYear(pubs) {
  const groups = new Map();
  for (const p of pubs) {
    const key = p.year || 'In preparation';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(p);
  }
  return [...groups.entries()];
}

function Authors({names}) {
  return (
    <span className={styles.authors}>
      {names.map((n, i) => (
        <React.Fragment key={n + i}>
          {i > 0 && ', '}
          {n === ME ? <strong>{n}</strong> : n}
        </React.Fragment>
      ))}
    </span>
  );
}

export default function Publications({filter}) {
  const pubs = filter ? publications.filter(filter) : publications;
  return (
    <div>
      {byYear(pubs).map(([year, items]) => (
        <section key={year}>
          <h2 className={styles.year}>{year}</h2>
          <ol className={styles.list}>
            {items.map((p) => (
              <li key={p.title}>
                <span className={styles.title}>{p.title}</span>
                <Authors names={p.authors} />
                <span className={styles.venue}>{p.venue}</span>
                <span className={styles.tags}>
                  {p.inPress ? (
                    <span className={styles.press}>In press / submitted</span>
                  ) : (
                    <span className={`${styles.badge} ${styles[p.type]}`}>
                      {{journal: 'Journal', chapter: 'Book chapter'}[p.type] || 'Conference'}
                    </span>
                  )}
                  {p.doi && (
                    <a className={styles.doi} href={`https://doi.org/${p.doi}`}>
                      DOI
                    </a>
                  )}
                  {Object.entries(EXTRAS[p.title] || {}).map(([label, href]) => (
                    <a key={label} className={styles.doi} href={encodeURI(href)} target="_blank" rel="noopener noreferrer">
                      {label}
                    </a>
                  ))}
                </span>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
