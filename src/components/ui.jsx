export function SectionLabel({ children }) {
  return <p className="label section-label">{children}</p>;
}

export function Button({ children, ...props }) {
  return <button className="button" {...props}>{children}</button>;
}
