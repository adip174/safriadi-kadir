import { useState } from 'react';
import { WORK_EXPERIENCE } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

type FilterType = 'all' | 'power-plant' | 'field-practice';

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [expandedId, setExpandedId] = useState<string | null>('ic-suppa');
  const { ref, visible } = useReveal<HTMLElement>();

  const filtered =
    filter === 'all'
      ? WORK_EXPERIENCE
      : WORK_EXPERIENCE.filter((item) => item.category === filter);

  const countPowerPlant = WORK_EXPERIENCE.filter((i) => i.category === 'power-plant').length;
  const countField = WORK_EXPERIENCE.filter((i) => i.category === 'field-practice').length;

  return (
    <section
      id="pengalaman"
      ref={ref}
      className={`section-band section-stone section-light reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="experience-layout">
          <div className="experience-rail">
            <div className="section-index section-index-light">
              <span>01</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>REKAM KERJA</span>
            </div>
            <h2 className="section-heading">Pengalaman Pembangkit &amp; Lapangan</h2>
            <p className="section-intro section-intro-light">
              Perjalanan karir teknis dari praktik lapangan distribusi listrik di Makassar hingga
              penugasan berjenjang di Suppa Wartsila Diesel Power Plant 62,2 MW.
            </p>

            <div className="filter-group" role="group" aria-label="Filter pengalaman kerja">
              <button
                type="button"
                className={`filter-btn ${filter === 'all' ? 'is-active' : ''}`}
                aria-pressed={filter === 'all'}
                onClick={() => setFilter('all')}
              >
                <span>Semua</span>
                <span className="filter-count">({WORK_EXPERIENCE.length})</span>
              </button>
              <button
                type="button"
                className={`filter-btn ${filter === 'power-plant' ? 'is-active' : ''}`}
                aria-pressed={filter === 'power-plant'}
                onClick={() => setFilter('power-plant')}
              >
                <span>PLTD Suppa</span>
                <span className="filter-count">({countPowerPlant})</span>
              </button>
              <button
                type="button"
                className={`filter-btn ${filter === 'field-practice' ? 'is-active' : ''}`}
                aria-pressed={filter === 'field-practice'}
                onClick={() => setFilter('field-practice')}
              >
                <span>Praktik Lapangan</span>
                <span className="filter-count">({countField})</span>
              </button>
            </div>
          </div>

          <ol className="ledger-list">
            {filtered.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <li key={item.id} className="ledger-item">
                  <div className="ledger-row">
                    <div>
                      <span className="ledger-period">{item.period}</span>
                      <span className="ledger-cat">{item.categoryLabel}</span>
                    </div>

                    <div>
                      <h3 className="ledger-role">{item.role}</h3>
                      <p className="ledger-org">
                        {item.organization}{' '}
                        <span className="ledger-loc">/ {item.location}</span>
                      </p>
                      <p className="ledger-summary">{item.summary}</p>

                      <button
                        type="button"
                        className="ledger-toggle"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedId(isOpen ? null : item.id)}
                      >
                        {isOpen ? 'Tutup catatan periode' : 'Lihat catatan periode'}
                      </button>

                      {isOpen && (
                        <div className="ledger-related">
                          <p className="ledger-related-label">
                            Sertifikasi &amp; pelatihan pada rentang ini
                          </p>
                          <ul>
                            {item.relatedItems.map((note) => (
                              <li key={note}>{note}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
