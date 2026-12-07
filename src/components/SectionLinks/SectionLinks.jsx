import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { hex } from '../../content.js';

export function SectionLinks() {
  const { t } = useTranslation();
  return (
    <>
      <Link to="/#hex">{hex.name}</Link>
      <Link to="/#about">{t('navigation.about')}</Link>
    </>
  );
}
