import { studio, hex } from '../content.js';
import { Contact } from '../components/Contact.jsx';
import { StudioMark } from '../components/StudioMark.jsx';
import { SectionLabel } from '../components/ui.jsx';

export function LandingPage() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero surface" aria-labelledby="studio-title">
        <div className="container split section-space">
          <div className="stack">
            <SectionLabel>{studio.category}</SectionLabel>
            <h1 className="display hero-title" id="studio-title">{studio.name}</h1>
            <p className="lead">{studio.introduction}</p>
          </div>
          <div className="hero-art"><StudioMark /></div>
        </div>
      </section>
      <section id="hex" tabIndex={-1} className="surface surface-ink section-band" aria-labelledby="hex-title">
        <div className="container split section-space">
          <div className="stack">
            <SectionLabel>01 / Current project</SectionLabel>
            <h2 className="display" id="hex-title">{hex.name}</h2>
          </div>
          <div className="stack">
            <p className="lead">{hex.description}</p>
            {hex.media && <img src={hex.media.src} alt={hex.media.alt} loading="lazy" />}
          </div>
        </div>
      </section>
      <section id="about" tabIndex={-1} className="surface surface-yellow section-band" aria-labelledby="about-title">
        <div className="container split section-space">
          <div className="stack">
            <SectionLabel>02 / About the studio</SectionLabel>
            <h2 className="display" id="about-title">{studio.aboutTitle}</h2>
          </div>
          <p className="lead">{studio.about}</p>
        </div>
      </section>
      <Contact address={studio.email} />
    </main>
  );
}
