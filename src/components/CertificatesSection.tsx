import { useEffect, useState } from 'react';
import { CERTIFICATES, type CompetencyCertificate } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

export function CertificatesSection() {
  const [selected, setSelected] = useState<CompetencyCertificate | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { ref, visible } = useReveal<HTMLElement>();

  const featured = CERTIFICATES[0];
  const secondary = CERTIFICATES.slice(1);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const handleCopyReg = async (cert: CompetencyCertificate) => {
    try {
      await navigator.clipboard.writeText(cert.registrationNumber);
      setCopiedId(cert.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === cert.id ? null : current));
      }, 2200);
    } catch {
      setCopiedId(cert.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    }
  };

  return (
    <section
      id="sertifikasi"
      ref={ref}
      className={`section-band section-black reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="cert-header">
          <div>
            <div className="section-index section-index-dark">
              <span>02</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>SERTIFIKASI KOMPETENSI</span>
            </div>
            <h2 className="section-heading">Kredensial Resmi Terdaftar</h2>
          </div>
          <p className="section-intro section-intro-dark">
            Tiga sertifikasi kompetensi ketenagalistrikan dan manajemen risiko dengan nomor
            registrasi resmi yang dapat diperiksa dan disalin langsung.
          </p>
        </div>

        <div className="cert-grid">
          <article className="cert-plate cert-plate-featured">
            <span className="corner-tick corner-tl" aria-hidden="true" />
            <span className="corner-tick corner-br" aria-hidden="true" />
            <div>
              <span className="cert-reg">REG. {featured.registrationNumber}</span>
              <h3 className="cert-title">{featured.title}</h3>
              <p className="cert-note">{featured.scopeNote}</p>
            </div>

            <div>
              <div className="cert-meta">
                <div>
                  <span className="cert-meta-label">Lembaga (LSK/LSP)</span>
                  <span className="cert-meta-value">{featured.issuer}</span>
                </div>
                <div>
                  <span className="cert-meta-label">Tanggal Terbit</span>
                  <span className="cert-meta-value">{featured.issueDate}</span>
                </div>
                <div>
                  <span className="cert-meta-label">Masa Berlaku</span>
                  <span className="cert-meta-value">{featured.validity}</span>
                </div>
                <div>
                  <span className="cert-meta-label">Nomor Registrasi</span>
                  <span className="cert-meta-value">{featured.registrationNumber}</span>
                </div>
              </div>

              <div className="cert-actions">
                <button
                  type="button"
                  className="btn-plate btn-plate-primary"
                  onClick={() => setSelected(featured)}
                >
                  Buka Detail Sertifikat
                </button>
                <button
                  type="button"
                  className="btn-plate"
                  onClick={() => handleCopyReg(featured)}
                >
                  {copiedId === featured.id ? 'Nomor Tersalin' : 'Salin No. Registrasi'}
                </button>
              </div>
            </div>
          </article>

          <div className="cert-stack">
            {secondary.map((cert) => (
              <article key={cert.id} className="cert-plate cert-plate-compact">
                <div>
                  <span className="cert-reg">REG. {cert.registrationNumber}</span>
                  <h3 className="cert-title">{cert.title}</h3>
                  <div className="cert-meta">
                    <div>
                      <span className="cert-meta-label">Lembaga (LSK/LSP)</span>
                      <span className="cert-meta-value">{cert.issuer}</span>
                    </div>
                    <div>
                      <span className="cert-meta-label">Terbit / Berlaku</span>
                      <span className="cert-meta-value">
                        {cert.issueDate} ({cert.validity})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="cert-actions">
                  <button
                    type="button"
                    className="btn-plate"
                    onClick={() => setSelected(cert)}
                  >
                    Buka Detail
                  </button>
                  <button
                    type="button"
                    className="btn-plate"
                    onClick={() => handleCopyReg(cert)}
                  >
                    {copiedId === cert.id ? 'Nomor Tersalin' : 'Salin No. Registrasi'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelected(null);
            }
          }}
        >
          <div className="modal-panel">
            <span className="corner-tick corner-tl" aria-hidden="true" />
            <span className="corner-tick corner-br" aria-hidden="true" />

            <div className="modal-top">
              <div>
                <span className="cert-reg">REG. {selected.registrationNumber}</span>
                <h3 id="cert-modal-title" className="cert-title">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Tutup detail sertifikat"
                onClick={() => setSelected(null)}
              >
                Tutup
              </button>
            </div>

            <p className="cert-note">{selected.scopeNote}</p>

            <dl className="modal-dl">
              <div>
                <dt>Nomor Registrasi</dt>
                <dd>{selected.registrationNumber}</dd>
              </div>
              <div>
                <dt>Lembaga Sertifikasi</dt>
                <dd>{selected.issuer}</dd>
              </div>
              <div>
                <dt>Tanggal Terbit</dt>
                <dd>{selected.issueDate}</dd>
              </div>
              <div>
                <dt>Masa Berlaku</dt>
                <dd>{selected.validity}</dd>
              </div>
            </dl>

            <div className="cert-actions">
              <button
                type="button"
                className="btn-plate btn-plate-primary"
                onClick={() => handleCopyReg(selected)}
              >
                {copiedId === selected.id ? 'Nomor Registrasi Tersalin' : 'Salin No. Registrasi'}
              </button>
              <button
                type="button"
                className="btn-plate"
                onClick={() => setSelected(null)}
              >
                Selesai
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
