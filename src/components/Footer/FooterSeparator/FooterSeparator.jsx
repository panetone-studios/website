export function FooterSeparator() {
  return (
    <div className="container" aria-hidden="true">
      <div className="footer-separator">
        {['cyan', 'magenta', 'yellow'].map((color) => (
          <div key={color} className={`surface surface-${color}`} />
        ))}
      </div>
    </div>
  );
}
