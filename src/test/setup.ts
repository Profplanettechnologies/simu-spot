import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// jsdom cannot play animations: a stand-in matchMedia that says
// yes only to reduced motion, so Header skips its animation
vi.stubGlobal('matchMedia', (query: string) => ({
  matches: query === '(prefers-reduced-motion: reduce)',
  addEventListener: () => {},
  removeEventListener: () => {},
}));

// after every test: empty the page and the saved basket
afterEach(() => {
  cleanup();
  localStorage.clear();
});
