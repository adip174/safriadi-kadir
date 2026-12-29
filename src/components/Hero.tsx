import { PROFILE } from '../data/profile';

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-kicker">
              {PROFILE.facility} / {PROFILE.city}
            </p>
            <h1 className="hero-title">{PROFILE.fullName}</h1>
            <p className="hero-role">{PROFILE.role}</p>
            <p className="hero-lead">{PROFILE.headlineIntro}</p>

            <div className="hero-actions">
              <a href="#kontak" className="btn btn-primary-orange">
                Kirim Pesan
              </a>
              <a href="#pengalaman" className="btn btn-outline-dark">
                Lihat Rekam Kerja
              </a>
            </div>

            <div className="spec-strip" aria-label="Ringkasan profil faktual">
              {PROFILE.specs.map((spec) => (
                <div key={spec.label} className="spec-cell">
                  <span className="spec-label">{spec.label}</span>
                  <span className="spec-value">{spec.value}</span>
                  <span className="spec-detail">{spec.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="portrait-stage">
            <div className="portrait-frame">
              <span className="corner-tick corner-tl" aria-hidden="true" />
              <span className="corner-tick corner-br" aria-hidden="true" />
              <img
                src={PROFILE.portraitSrc}
                alt={PROFILE.portraitAlt}
                className="portrait-img"
                width={900}
                height={1200}
                fetchPriority="high"
              />
              <div className="portrait-plate">
                <span>Pinrang, ID</span>
                <span className="portrait-plate-accent">I&amp;C / PLTD Suppa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
