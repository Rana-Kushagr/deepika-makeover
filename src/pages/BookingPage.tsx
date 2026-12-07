import { useSearchParams } from 'react-router-dom';
import { MAKEUP_DISCIPLINES } from '../data/makeupCatalog';
import type { DisciplineId } from '../data/makeupCatalog';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { BookingBriefSection } from '../components/sections/BookingBriefSection';

export function BookingPage() {
  useDocumentMeta({
    title: 'Booking Brief Builder — Deepika Makeover Delhi',
    description:
      'Prepare a structured makeup consultation brief for Deepika Makeover in Delhi NCR with event date, venue area, finish mood, and skin sensitivity notes.',
  });

  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') as DisciplineId | null;
  const validService =
    requestedService && MAKEUP_DISCIPLINES.some((d) => d.id === requestedService)
      ? requestedService
      : undefined;

  return <BookingBriefSection initialServiceId={validService} isStandalonePage />;
}
