import { useState } from 'react';
import { EDUCATION, ORGANIZATIONS } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

export function EducationOrgSection() {
  const [showSchools, setShowSchools] = useState(false);
  const { ref, visible } = useReveal<HTMLElement>();

  const higher = EDUCATION.find((item) => item.level === 'higher')!;
  const schools = EDUCATION.filter((item) => item.level === 'school');

  return (
    <section
      id="pendidikan"
      ref={ref}
      className={`section-band section-stone reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="edu-org-grid">
          <div className="edu-panel surface-light">
            <div className="section-index section-index-light">
              <span>04A</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>PENDIDIKAN</span>
            </div>
            <h2 className="section-heading">Latar Akademik</h2>

            <div className="degree-highlight">
              <span className="degree-period">{higher.period}</span>
              <h3 className="degree-program">{higher.program}</h3>
              <p className="degree-school">{higher.institution}</p>

              <div className="gpa-line">
                <span className="gpa-label">IPK AKHIR</span>
                <span className="gpa-value">{higher.gpa}</span>
              </div>

              <div>
                <button
                  type="button"
                  className="ledger-toggle"
                  aria-expanded={showSchools}
                  onClick={() => setShowSchools((prev) => !prev)}
                >
                  {showSchools
                    ? 'Sembunyikan riwayat sekolah (1999 - 2011)'
                    : 'Tampilkan riwayat sekolah (1999 - 2011)'}
                </button>
              </div>

              {showSchools && (
                <ul className="school-list">
                  {schools.map((item) => (
                    <li key={item.period} className="school-item">
                      <span className="school-period">{item.period}</span>
                      <span>{item.institution}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="org-panel">
            <span className="corner-tick corner-tl" aria-hidden="true" />
            <span className="corner-tick corner-br" aria-hidden="true" />

            <div className="section-index section-index-dark">
              <span>04B</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>ORGANISASI</span>
            </div>
            <h2 className="section-heading">Peran Organisasi</h2>

            <ul className="org-list">
              {ORGANIZATIONS.map((org) => (
                <li key={org.organization} className="org-item">
                  <span className="org-period">{org.period}</span>
                  <h3 className="org-name">{org.organization}</h3>
                  <p className="org-pos">Jabatan: {org.position}</p>
                  <p className="org-focus">{org.focus}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
