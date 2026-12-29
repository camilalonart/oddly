import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { LanguageModal } from '../LanguageModal';
import { I18nProvider } from '../../i18n/I18nContext';

describe('LanguageModal', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders both English and Español options on first visit and persists selection', () => {
    render(
      <I18nProvider>
        <LanguageModal />
      </I18nProvider>
    );

    const esBtn = screen.getByRole('button', { name: 'Español' });
    const enBtn = screen.getByRole('button', { name: 'English' });
    expect(esBtn).toBeInTheDocument();
    expect(enBtn).toBeInTheDocument();

    fireEvent.click(esBtn);
    expect(localStorage.getItem('oddly:interface_locale')).toBe('es');
    expect(localStorage.getItem('oddly:content_locale')).toBe('es');
    expect(localStorage.getItem('oddly:locale_chosen')).toBe('1');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
