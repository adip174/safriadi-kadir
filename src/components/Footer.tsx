import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="brand-mark">
            <span className="brand-monogram" aria-hidden="true">
              {PROFILE.shortMark}
            </span>
            <span className="brand-text">
              <span className="brand-name">{PROFILE.fullName}</span>
              <span className="brand-sub">{PROFILE.role}</span>
            </span>
          </div>

          <nav className="footer-links" aria-label="Navigasi footer">
            <a href="#pengalaman" className="footer-link">
              Pengalaman
            </a>
            <a href="#sertifikasi" className="footer-link">
              Sertifikasi
            </a>
            <a href="#pelatihan" className="footer-link">
              Pelatihan
            </a>
            <a href="#pendidikan" className="footer-link">
              Pendidikan
            </a>
            <a href="#kontak" className="footer-link">
              Kontak
            </a>
            <a href="#top" className="footer-link">
              Kembali ke atas
            </a>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>{PROFILE.facility}</span>
          <span>{PROFILE.city}</span>
        </div>
      </div>
    </footer>
  );
}
