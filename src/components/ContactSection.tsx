import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

type SubmitState = 'idle' | 'submitting' | 'sent';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Diskusi Teknis Pembangkit');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [lastMailto, setLastMailto] = useState<string>('');
  const { ref, visible } = useReveal<HTMLElement>();

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback still gives confirmation state cleanly
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((curr) => (curr === field ? null : curr));
    }, 2200);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Mohon isi nama Anda sebelum mengirim pesan.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Mohon masukkan alamat email yang valid agar balasan dapat dikirim.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Mohon tulis pesan minimal 10 karakter agar konteks keperluan jelas.');
      return;
    }

    setSubmitState('submitting');

    const subject = encodeURIComponent(`[${topic}] Pesan dari ${trimmedName}`);
    const body = encodeURIComponent(
      `Halo Pak Safriadi,\n\nNama: ${trimmedName}\nEmail: ${trimmedEmail}\nTopik: ${topic}\n\nPesan:\n${trimmedMessage}`
    );
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setLastMailto(mailtoUrl);

    window.setTimeout(() => {
      setSubmitState('sent');
    }, 260);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Diskusi Teknis Pembangkit');
    setMessage('');
    setError(null);
    setSubmitState('idle');
  };

  return (
    <section
      id="kontak"
      ref={ref}
      className={`section-band section-black reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="contact-grid">
          <div>
            <div className="section-index section-index-dark">
              <span>05</span>
              <span className="section-index-rule" aria-hidden="true" />
              <span>KONTAK LANGSUNG</span>
            </div>
            <h2 className="section-heading">Hubungi Safriadi Kadir</h2>
            <p className="section-intro section-intro-dark">
              Terbuka untuk komunikasi profesional, kolaborasi teknis kelistrikan serta
              instrumentasi pembangkit, maupun kebutuhan verifikasi profil.
            </p>

            <div className="contact-cards">
              <div className="contact-plate">
                <span className="contact-plate-label">EMAIL</span>
                <span className="contact-plate-val">{PROFILE.email}</span>
                <div className="contact-plate-actions">
                  <a href={`mailto:${PROFILE.email}`} className="btn-plate btn-plate-primary" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
                    Buka Aplikasi Email
                  </a>
                  <button
                    type="button"
                    className="btn-plate"
                    onClick={() => copyText(PROFILE.email, 'email')}
                  >
                    {copiedField === 'email' ? 'Email Tersalin' : 'Salin Email'}
                  </button>
                </div>
              </div>

              <div className="contact-plate">
                <span className="contact-plate-label">TELEPON / WHATSAPP</span>
                <span className="contact-plate-val">{PROFILE.phoneDisplay}</span>
                <div className="contact-plate-actions">
                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-plate btn-plate-primary"
                    style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
                  >
                    Chat WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn-plate"
                    onClick={() => copyText(PROFILE.phoneDisplay, 'phone')}
                  >
                    {copiedField === 'phone' ? 'Nomor Tersalin' : 'Salin Nomor'}
                  </button>
                </div>
              </div>

              <div className="contact-plate">
                <span className="contact-plate-label">DOMISILI</span>
                <span className="contact-plate-val">{PROFILE.address}</span>
              </div>
            </div>
          </div>

          <div className="composer-box surface-light">
            <h3 className="composer-title">Susun Pesan Singkat</h3>
            <p className="composer-sub">
              Formulir ini menyiapkan draf email terstruktur langsung ke {PROFILE.email}.
            </p>

            {submitState === 'sent' ? (
              <div className="form-success" role="status">
                <h3>Draf pesan siap dikirim</h3>
                <p>
                  Pesan dari {name} telah diformat untuk dikirim ke {PROFILE.email}. Klik tombol di
                  bawah untuk membuka klien email Anda.
                </p>
                <div className="form-submit-row">
                  <a href={lastMailto} className="btn btn-primary-orange">
                    Kirim via Klien Email
                  </a>
                  <button type="button" className="btn btn-outline-light" onClick={handleReset}>
                    Tulis Pesan Baru
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}

                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Nama Anda"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="email@domain.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-topic" className="form-label">
                    Topik
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    className="form-select"
                    value={topic}
                    onChange={(event) => setTopic(event.target.value)}
                  >
                    <option value="Diskusi Teknis Pembangkit">Diskusi Teknis Pembangkit</option>
                    <option value="Peluang Karir / Rekrutmen">Peluang Karir / Rekrutmen</option>
                    <option value="Kolaborasi Proyek I&C / PLC">Kolaborasi Proyek I&amp;C / PLC</option>
                    <option value="Verifikasi Kredensial & CV">Verifikasi Kredensial &amp; CV</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tulis keperluan atau topik diskusi Anda..."
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    required
                  />
                </div>

                <div className="form-submit-row">
                  <button
                    type="submit"
                    className="btn btn-primary-orange"
                    disabled={submitState === 'submitting'}
                  >
                    {submitState === 'submitting' ? 'Menyiapkan draf...' : 'Siapkan Pesan Email'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
