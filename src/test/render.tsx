import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { BasketProvider } from '../state/BasketProvider';
import { ThemeProvider } from '../state/ThemeProvider';

// a new, empty cache for each test; no retries, so a failed
// request shows its error at once
export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
}

// main.tsx's providers around any test UI; MemoryRouter
// keeps the address in memory, starting at route
export function renderWithProviders(
  ui: ReactNode, route = '/', client = makeQueryClient()) {
  return render(
    <QueryClientProvider client={client}>
      <ThemeProvider>
        <MemoryRouter initialEntries={[route]}
          useTransitions={false}>
          <BasketProvider>{ui}</BasketProvider>
        </MemoryRouter>
      </ThemeProvider>
    </QueryClientProvider>,
  );
}
