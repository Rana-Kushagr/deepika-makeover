import { useState } from 'react';
import { FINISH_MOODS } from '../data/makeupCatalog';
import type { DisciplineId, FinishMood, UndertoneId } from '../data/makeupCatalog';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { BotanicalMobileDivider } from '../components/decorative/BotanicalRoseAccent';
import { HeroSection } from '../components/sections/HeroSection';
import { StudioStandardsStrip } from '../components/sections/StudioStandardsStrip';
import { DisciplinesSection } from '../components/sections/DisciplinesSection';
import { ServicesMatrix } from '../components/sections/ServicesMatrix';
import { CraftAtelierSection } from '../components/sections/CraftAtelierSection';
import { PrepPlannerSection } from '../components/sections/PrepPlannerSection';
import { BookingBriefSection } from '../components/sections/BookingBriefSection';

export function HomePage() {
  useDocumentMeta({
    title: 'Deepika Makeover — Delhi Bridal & Editorial Makeup Atelier',
    description:
      'Bridal HD, Airbrush, Engagement, Party, Editorial makeup, hair styling, and draping across Delhi NCR. Preview shade undertones, plan prep windows, and estimate chair time.',
  });

  const [selectedMood, setSelectedMood] = useState<FinishMood>(FINISH_MOODS[0]!);
  const [selectedUndertoneId, setSelectedUndertoneId] = useState<UndertoneId>('neutral-wheat');
  const [plannedServiceId, setPlannedServiceId] = useState<DisciplineId | undefined>(undefined);
  const [plannedLooksCount, setPlannedLooksCount] = useState<number | undefined>(undefined);

  const handleApplyChairSchedule = (
    disciplineId: DisciplineId,
    totalLooks: number,
  ) => {
    setPlannedServiceId(disciplineId);
    setPlannedLooksCount(totalLooks);
    const briefSection = document.getElementById('booking-brief');
    if (briefSection && typeof briefSection.scrollIntoView === 'function') {
      briefSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <HeroSection
        selectedMood={selectedMood}
        onSelectMood={setSelectedMood}
        selectedUndertoneId={selectedUndertoneId}
        onSelectUndertone={setSelectedUndertoneId}
      />
      <StudioStandardsStrip />
      <BotanicalMobileDivider surface="linen" />
      <DisciplinesSection onApplyChairSchedule={handleApplyChairSchedule} />
      <ServicesMatrix />
      <BotanicalMobileDivider surface="ivory" />
      <CraftAtelierSection />
      <PrepPlannerSection />
      <BotanicalMobileDivider surface="ivory" />
      <BookingBriefSection
        initialServiceId={plannedServiceId}
        initialFinishMoodId={selectedMood.id}
        initialUndertoneId={selectedUndertoneId}
        initialLooksCount={plannedLooksCount}
      />
    </>
  );
}
