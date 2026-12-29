import { useMemo, useState } from 'react';
import { TRAININGS, type TrainingCourse } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

type DomainFilter = 'Semua' | TrainingCourse['domain'];

const DOMAINS: DomainFilter[] = [
  'Semua',
  'Automasi & Proteksi',
  'Predictive Maintenance & Mesin',
  'K3 & SOP',
];

export function TrainingsSection() {
  const [domain, setDomain] = useState<DomainFilter>('Semua');
  const [query, setQuery] = useState('');
  const { ref, visible } = useReveal<HTMLElement>();

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return TRAININGS.filter((item) => {
      const matchesDomain = domain === 'Semua' || item.domain === domain;
      if (!matchesDomain) return false;
      if (!normalized) return true;
      return (
        item.title.toLowerCase().includes(normalized) ||
        item.place.toLowerCase().includes(normalized) ||
        item.year.includes(normalized) ||
        item.domain.toLowerCase().includes(normalized)
      );
    });
  }, [domain, query]);

  const resetFilters = () => {
    setDomain('Semua');
    setQuery('');
  };

  return (
    <section
      id="pelatihan"
      ref={ref}
      className={`section-band section-white section-light reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-index section-index-light">
          <span>03</span>
          <span className="section-index-rule" aria-hidden="true" />
          <span>PELATIHAN, SEMINAR &amp; KURSUS</span>
        </div>
        <h2 className="section-heading">Indeks Pelatihan Teknis (2016 - 2023)</h2>
        <p className="section-intro section-intro-light">
          Empat belas program pelatihan, workshop, dan diskusi teknis lintas bidang automasi PLC,
          proteksi instalasi, predictive maintenance, serta keselamatan kerja.
        </p>

        <div className="training-controls">
          <div className="filter-group" style={{ marginTop: 0 }} role="group" aria-label="Filter bidang pelatihan">
            {DOMAINS.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-btn ${domain === item ? 'is-active' : ''}`}
                aria-pressed={domain === item}
                onClick={() => setDomain(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="search-wrap">
            <label htmlFor="training-search" className="skip-link">
              Cari pelatihan berdasarkan judul, lokasi, atau tahun
            </label>
            <input
              id="training-search"
              type="search"
              className="search-input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari PLC, CMMS, Surabaya, 2023..."
            />
            {(query || domain !== 'Semua') && (
              <button type="button" className="search-clear" onClick={resetFilters}>
                Reset
              </button>
            )}
          </div>
        </div>

        <p className="training-status" aria-live="polite">
          Menampilkan {results.length} dari {TRAININGS.length} pelatihan
        </p>

        {results.length === 0 ? (
          <div className="empty-state" role="status">
            <h3 className="empty-state-title">Tidak ada pelatihan yang cocok</h3>
            <p className="empty-state-text">
              Pencarian &quot;{query}&quot; pada kategori {domain} tidak menemukan catatan
              pelatihan. Ubah kata kunci atau kembalikan ke seluruh daftar.
            </p>
            <button type="button" className="btn btn-dark-solid" onClick={resetFilters}>
              Reset Pencarian
            </button>
          </div>
        ) : (
          <>
            <div className="training-table-head" aria-hidden="true">
              <span>TAHUN</span>
              <span>PROGRAM PELATIHAN / SEMINAR</span>
              <span>LOKASI</span>
              <span>BIDANG</span>
            </div>
            <ul className="training-list">
              {results.map((item) => (
                <li key={item.id} className="training-row">
                  <span className="training-year">{item.year}</span>
                  <span className="training-title">{item.title}</span>
                  <div className="training-meta-mobile">
                    <span className="training-place">{item.place}</span>
                    <span className="training-domain">{item.domain}</span>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
