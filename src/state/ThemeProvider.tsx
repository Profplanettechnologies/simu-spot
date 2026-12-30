import { useEffect, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ThemeContext, type ThemeChoice } from './themeContext';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] =
    useLocalStorage<ThemeChoice>(
      'simu-spot-theme',
      'system',
      (d) => d === 'light' || d === 'dark' || d === 'system',
    );

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    function apply() {
      const dark =
        choice === 'dark' || (choice === 'system' && media.matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    }
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [choice]);

  return (
    <ThemeContext value={{ choice, setChoice }}>
      {children}
    </ThemeContext>
  );
}
