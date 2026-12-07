import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found — Deepika Makeover',
    description: 'The requested page could not be found at Deepika Makeover.',
  });

  return (
    <section className="section-band band-ivory" aria-labelledby="not-found-heading">
      <div className="container" style={{ maxWidth: '42rem' }}>
        <p className="eyebrow">404 · Route Not Found</p>
        <h1 id="not-found-heading" style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
          This page does not exist in the atelier.
        </h1>
        <p className="prose" style={{ color: 'var(--color-text-secondary)', marginBottom: '1.75rem' }}>
          Check the web address or return to the Deepika Makeover home page to explore makeup
          disciplines or assemble a booking brief.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Atelier Home</span>
          </Link>
          <Link to="/services" className="btn btn-secondary">
            View Makeup Services
          </Link>
        </div>
      </div>
    </section>
  );
}
