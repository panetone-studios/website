import { Link } from 'react-router';
import { hex } from '../../content.js';

const sections = [
  ['hex', hex.name],
  ['about', 'About'],
];

export function SectionLinks() {
  return sections.map(([id, text]) => <Link key={id} to={`/#${id}`}>{text}</Link>);
}
