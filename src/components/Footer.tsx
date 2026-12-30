const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t px-4 py-6 text-sm text-slate-600
      dark:text-slate-400">
      <p>Open Monday to Saturday, 8am to 7pm</p>
      <p>WhatsApp: 0700 123 456</p>
      <p>&copy; {YEAR} Simu Spot</p>
    </footer>
  );
}
