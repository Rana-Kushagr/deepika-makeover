import { useState } from 'react';
import { FINISH_MOODS } from '../data/makeupCatalog';
import type { FinishMood } from '../data/makeupCatalog';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HeroSection } from '../components/sections/HeroSection';
import { DisciplinesSection } from '../components/sections/DisciplinesSection';
import { ServicesMatrix } from '../components/sections/ServicesMatrix';
import { CraftAtelierSection } from '../components/sections/CraftAtelierSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { BookingBriefSection } from '../components/sections/BookingBriefSection';

export function HomePage() {
  useDocumentMeta({
    title: 'Deepika Makeover — Delhi Bridal & Editorial Makeup Atelier',
    description:
      'Bridal HD, Airbrush, Engagement, Party, Editorial makeup, hair architecture, and draping across Delhi NCR. Explore finishes and prepare your consultation brief.',
  });

  const [selectedMood, setSelectedMood] = useState<FinishMood>(FINISH_MOODS[0]!);

  return (
    <>
      <HeroSection selectedMood={selectedMood} onSelectMood={setSelectedMood} />
      <DisciplinesSection />
      <ServicesMatrix />
      <CraftAtelierSection />
      <ProcessSection />
      <BookingBriefSection initialFinishMoodId={selectedMood.id} />
    </>
  );
}
