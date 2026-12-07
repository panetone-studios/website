import { useId, useState } from 'react';
import * as Select from '@radix-ui/react-select';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { locales, storeLocale } from '../../locales/preference.js';

export function LanguageSelector() {
  const { t, i18n } = useTranslation();
  const active = locales.find(({ id }) => id === i18n.resolvedLanguage) ?? locales[0];

  const labelId = useId();
  const valueId = useId();
  const [pointerInput, setPointerInput] = useState(false);

  function selectLanguage(value) {
    storeLocale(value);
    void i18n.changeLanguage(value);
  }

  return (
    <Select.Root value={active.id} onValueChange={selectLanguage}>
      <Select.Trigger
        className="language-selector"
        aria-labelledby={`${labelId} ${valueId}`}
        onPointerDown={() => setPointerInput(true)}
        onKeyDown={() => setPointerInput(false)}
      >
        <span id={labelId} className="visually-hidden">{t('navigation.language')}</span>
        <Select.Value>
          <span id={valueId} className="visually-hidden" lang={active.id}>{active.name}</span>
          <span className="language-selector-codes" aria-hidden="true">
            {locales.map(({ id, short }) => (
              <span key={id} data-current={id === active.id}>{short}</span>
            ))}
          </span>
        </Select.Value>
        <Select.Icon asChild><ChevronDown aria-hidden="true" focusable="false" /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          className="language-options surface surface-paper"
          position="popper"
          align="end"
          sideOffset={8}
          collisionPadding={8}
          aria-labelledby={labelId}
          data-pointer-input={pointerInput}
          onPointerMove={() => setPointerInput(true)}
          onKeyDownCapture={() => setPointerInput(false)}
        >
          <Select.Viewport>
            {locales.map(({ id, name }) => (
              <Select.Item className="language-option" key={id} value={id} lang={id}>
                <Select.ItemText>{name}</Select.ItemText>
                <Select.ItemIndicator className="language-option-dot" aria-hidden="true" />
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
