import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nProvider, useT } from './I18nProvider';
import { STORAGE_KEY } from './core';

function Probe() {
  const { t, language, setLanguage } = useT('common');
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="ok">{t('common.ok')}</span>
      <button onClick={() => setLanguage('zh-CN')}>to-zh</button>
    </div>
  );
}

describe('I18nProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('provides English by default and translates', () => {
    render(
      <I18nProvider initialLanguage="en">
        <Probe />
      </I18nProvider>,
    );
    expect(screen.getByTestId('lang')).toHaveTextContent('en');
    expect(screen.getByTestId('ok')).toHaveTextContent('OK');
  });

  it('switches language, re-renders translations, and persists to storage', async () => {
    render(
      <I18nProvider initialLanguage="en">
        <Probe />
      </I18nProvider>,
    );
    await act(async () => {
      await userEvent.click(screen.getByRole('button', { name: 'to-zh' }));
    });
    expect(screen.getByTestId('lang')).toHaveTextContent('zh-CN');
    expect(screen.getByTestId('ok')).toHaveTextContent('确定');
    expect(localStorage.getItem(STORAGE_KEY)).toBe('zh-CN');
  });

  it('falls back gracefully outside a provider', () => {
    render(<Probe />);
    expect(screen.getByTestId('ok')).toHaveTextContent('OK');
  });
});
