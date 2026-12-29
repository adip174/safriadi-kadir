import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificatesSection } from './components/CertificatesSection';
import { TrainingsSection } from './components/TrainingsSection';
import { EducationOrgSection } from './components/EducationOrgSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <ExperienceSection />
        <CertificatesSection />
        <TrainingsSection />
        <EducationOrgSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
