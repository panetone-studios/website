import { directEmail, emailDraft } from '../email.js';
import { Button, SectionLabel } from './ui.jsx';

export function Contact({ address }) {
  function openDraft(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    window.location.assign(emailDraft(address, fields.get('subject'), fields.get('message')));
  }

  return (
    <section id="contact" tabIndex={-1} className="surface surface-cyan section-band" aria-labelledby="contact-title">
      <div className="container split section-space">
        <div className="stack">
          <SectionLabel>03 / Contact</SectionLabel>
          <h2 className="display" id="contact-title">Get in touch.</h2>
          {address ? (
            <p>Prefer to write directly? <a className="email-address" href={directEmail(address)}>{address}</a></p>
          ) : <p>The studio’s public email isn’t available in this preview.</p>}
        </div>
        {address && (
          <form className="stack" onSubmit={openDraft} aria-describedby="draft-help">
            <label className="field">Subject<input name="subject" required /></label>
            <label className="field">Message<textarea name="message" rows="5" required /></label>
            <p id="draft-help">The site opens a draft. You send it from your email app.</p>
            <Button type="submit">Open email app</Button>
          </form>
        )}
      </div>
    </section>
  );
}
