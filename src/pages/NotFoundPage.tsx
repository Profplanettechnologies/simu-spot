import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="py-8 text-center">
      <h2 className="text-2xl font-bold">Page not found</h2>
      <p className="mt-2">Simu Spot has no page at this address.</p>
      <Link to="/" className="mt-4 inline-block underline">
        Back to the shop
      </Link>
    </section>
  );
}
