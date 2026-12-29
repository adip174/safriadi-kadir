import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: '01', label: 'Pengalaman', href: '#pengalaman' },
  { id: '02', label: 'Sertifikasi', href: '#sertifikasi' },
  { id: '03', label: 'Pelatihan', href: '#pelatihan' },
  { id: '04', label: 'Pendidikan', href: '#pendidikan' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="brand-mark" onClick={() => setMenuOpen(false)}>
          <span className="brand-monogram" aria-hidden="true">
            {PROFILE.shortMark}
          </span>
          <span className="brand-text">
            <span className="brand-name">{PROFILE.fullName}</span>
            <span className="brand-sub">PLTD Suppa 62,2 MW</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a href="#kontak" className="nav-cta">
            Hubungi
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="mobile-drawer" role="dialog" aria-label="Menu navigasi">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className="mobile-nav-idx">{item.id}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="#kontak"
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                <span>Kontak</span>
                <span className="mobile-nav-idx">05</span>
              </a>
            </li>
          </ul>

          <div className="mobile-drawer-footer">
            <a
              href={`mailto:${PROFILE.email}`}
              className="btn btn-primary-orange"
              onClick={() => setMenuOpen(false)}
            >
              Email: {PROFILE.email}
            </a>
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark"
              onClick={() => setMenuOpen(false)}
            >
              WhatsApp {PROFILE.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
