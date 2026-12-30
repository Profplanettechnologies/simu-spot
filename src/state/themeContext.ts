import { createContext, use } from 'react';

export type ThemeChoice = 'light' | 'dark' | 'system';

type ThemeValue = {
  choice: ThemeChoice;
  setChoice: (choice: ThemeChoice) => void;
};

// null means "no provider above": always a bug
export const ThemeContext = createContext<ThemeValue | null>(null);

export function useTheme() {
  const value = use(ThemeContext);
  if (value === null) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return value;
}
