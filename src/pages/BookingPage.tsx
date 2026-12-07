import { useSearchParams } from 'react-router-dom';
import { MAKEUP_DISCIPLINES } from '../data/makeupCatalog';
import type { DisciplineId } from '../data/makeupCatalog';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { BookingBriefSection } from '../components/sections/BookingBriefSection';

export function BookingPage() {
  useDocumentMeta({
    title: 'Plan Your Look — Deepika Makeover Delhi',
    description:
      'Prepare a structured makeup consultation message for Deepika Makeover in Delhi NCR with event date, venue area, undertone, headcount, and skin sensitivity notes.',
  });

  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') as DisciplineId | null;
  const validService =
    requestedService && MAKEUP_DISCIPLINES.some((d) => d.id === requestedService)
      ? requestedService
      : undefined;

  const rawLooks = Number(searchParams.get('looks'));
  const validLooks =
    Number.isInteger(rawLooks) && rawLooks >= 1 && rawLooks <= 25 ? rawLooks : undefined;

  return (
    <BookingBriefSection
      initialServiceId={validService}
      initialLooksCount={validLooks}
      isStandalonePage
    />
  );
}
