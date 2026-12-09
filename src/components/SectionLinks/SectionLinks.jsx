import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { hex } from '../../content.js';
import { locales } from '../../locales/preference.js';

export function SectionLinks() {
  const { t } = useTranslation();
  return (
    <>
      <Link to="/#hex">{hex.name}</Link>
      <Link className="nav-link" to="/#about">
        <span>{t('navigation.about')}</span>
        {locales.map(({ id }) => (
          <span className="nav-link-reserve" aria-hidden="true" key={id}>{t('navigation.about', { lng: id })}</span>
        ))}
      </Link>
    </>
  );
}
