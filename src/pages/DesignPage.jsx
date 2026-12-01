import Markdown from 'react-markdown';
import guide from '../../docs/design-system.md?raw';
import { StudioMark } from '../components/StudioMark.jsx';
import { Button, SectionLabel } from '../components/ui.jsx';

const swatches = [
  ['paper', 'Paper'], ['ink', 'Ink'], ['cyan', 'Cyan'], ['magenta', 'Magenta'], ['yellow', 'Yellow'],
];

export function DesignPage() {
  return (
    <main id="main" tabIndex={-1}>
      <div className="container section-space stack guide">
        <SectionLabel>Field guide / Design system</SectionLabel>
        <Markdown components={{ h1: ({ children }) => <h1 className="display">{children}</h1> }}>{guide}</Markdown>
      </div>
      <section className="surface surface-magenta section-band" aria-labelledby="examples-title">
        <div className="container section-space stack">
          <SectionLabel>Live specimens</SectionLabel>
          <h2 className="display" id="examples-title">The system in use.</h2>
          <ul className="swatches" aria-label="Color tokens">
            {swatches.map(([name, label]) => (
              <li key={name} className={`surface surface-${name}`}><strong>{label}</strong> <code>{`--${name}`}</code></li>
            ))}
          </ul>
          <div className="split specimen">
            <div className="stack">
              <h3>Responsive split</h3>
              <p>The same layout, label, button, and motion styles used on the landing page.</p>
              <Button type="button" disabled>Example button</Button>
            </div>
            <StudioMark />
          </div>
        </div>
      </section>
    </main>
  );
}
