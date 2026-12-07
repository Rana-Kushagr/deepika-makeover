import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { MAKEUP_DISCIPLINES } from '../../data/makeupCatalog';
import type { DisciplineId } from '../../data/makeupCatalog';
import { ChairTimeCalculator } from '../calculator/ChairTimeCalculator';
import { BotanicalRoseAccent } from '../decorative/BotanicalRoseAccent';
import { AtelierArrowIcon, AtelierCheckIcon } from '../icons/AtelierIcons';
import './DisciplinesSection.css';

interface DisciplinesSectionProps {
  readonly initialDisciplineId?: DisciplineId;
  readonly onApplyChairSchedule?: (
    disciplineId: DisciplineId,
    totalLooks: number,
    formattedTime: string,
  ) => void;
}

export function DisciplinesSection({
  initialDisciplineId = 'bridal',
  onApplyChairSchedule,
}: DisciplinesSectionProps) {
  const [activeId, setActiveId] = useState<DisciplineId>(initialDisciplineId);
  const [includeLeadLook, setIncludeLeadLook] = useState(true);
  const [partyLooksCount, setPartyLooksCount] = useState(1);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = MAKEUP_DISCIPLINES.findIndex((item) => item.id === activeId);
  const activeDiscipline = MAKEUP_DISCIPLINES[activeIndex] ?? MAKEUP_DISCIPLINES[0]!;

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = MAKEUP_DISCIPLINES.length;
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextItem = MAKEUP_DISCIPLINES[nextIndex];
      if (nextItem) {
        setActiveId(nextItem.id);
        tabRefs.current[nextIndex]?.focus();
      }
    }
  };

  return (
    <section className="section-band band-ivory" aria-labelledby="disciplines-heading">
      <BotanicalRoseAccent
        color="#6E2B3A"
        opacity={0.12}
        positionClass="botanical-margin-left"
        mirrored
      />
      <div className="container">
        <div className="section-intro-row">
          <div>
            <p className="eyebrow">Makeup &amp; Styling Scope</p>
            <h2 id="disciplines-heading" className="section-heading">
              Six dedicated makeup disciplines, calibrated per occasion.
            </h2>
          </div>
          <p className="section-intro-copy prose">
            Select a discipline to inspect skin preparation, makeup finish, realistic session
            timing, and color harmonies.
          </p>
        </div>

        <div className="discipline-tablist" role="tablist" aria-label="Makeup disciplines">
          {MAKEUP_DISCIPLINES.map((discipline, index) => {
            const isSelected = discipline.id === activeDiscipline.id;
            return (
              <button
                key={discipline.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${discipline.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${discipline.id}`}
                tabIndex={isSelected ? 0 : -1}
                className={`discipline-tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => setActiveId(discipline.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
              >
                {discipline.label}
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${activeDiscipline.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeDiscipline.id}`}
          className="discipline-panel"
        >
          <div className="discipline-editorial-col">
            <div className="discipline-title-bar">
              <span
                className="discipline-accent-rule"
                style={{ backgroundColor: activeDiscipline.accentHex }}
                aria-hidden="true"
              />
              <h3>{activeDiscipline.title}</h3>
            </div>

            <p className="discipline-summary prose">{activeDiscipline.summary}</p>

            <div className="discipline-protocol-grid">
              <div className="protocol-block">
                <h4>Makeup Finish &amp; Texture</h4>
                <p>{activeDiscipline.finishArchitecture}</p>
              </div>
              <div className="protocol-block">
                <h4>Skin Prep Protocol</h4>
                <p>{activeDiscipline.skinPrepProtocol}</p>
              </div>
            </div>

            <div className="discipline-deliverables">
              <h4>Included in session scope</h4>
              <ul className="deliverables-list">
                {activeDiscipline.deliverables.map((item) => (
                  <li key={item}>
                    <AtelierCheckIcon size={15} className="deliverable-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="discipline-cta-row">
              <Link
                to={`/booking?service=${activeDiscipline.id}`}
                className="btn btn-primary discipline-select-btn"
              >
                <span>Plan {activeDiscipline.label}</span>
                <AtelierArrowIcon size={16} />
              </Link>
              <Link to="/services" className="text-action-link">
                Compare all timings
              </Link>
            </div>
          </div>

          <aside className="discipline-ledger-col" aria-label="Session specifications and palette">
            <div className="swatch-study-card">
              <p className="swatch-study-label">Signature color harmony</p>
              <ul className="swatch-strip">
                {activeDiscipline.paletteSwatches.map((swatch) => (
                  <li key={swatch.name} className="swatch-chip-item">
                    <span
                      className="swatch-well"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span className="swatch-name">{swatch.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <dl className="session-ledger">
              <div className="ledger-row">
                <dt>Typical session window</dt>
                <dd className="tabular-nums">{activeDiscipline.sessionWindow}</dd>
              </div>
              <div className="ledger-row">
                <dt>Pre-event trial</dt>
                <dd>{activeDiscipline.trialPolicy}</dd>
              </div>
              <div className="ledger-row">
                <dt>Delhi NCR travel</dt>
                <dd>{activeDiscipline.travelScope}</dd>
              </div>
              <div className="ledger-row">
                <dt>Touch-up support</dt>
                <dd>{activeDiscipline.touchUpIncluded}</dd>
              </div>
              <div className="ledger-row">
                <dt>Fee quote</dt>
                <dd>By consultation (scope-based)</dd>
              </div>
            </dl>
          </aside>
        </div>

        <ChairTimeCalculator
          primaryDisciplineId={activeDiscipline.id}
          includeLeadLook={includeLeadLook}
          partyLooksCount={partyLooksCount}
          onChangeDiscipline={setActiveId}
          onToggleLeadLook={setIncludeLeadLook}
          onChangePartyCount={setPartyLooksCount}
          onApplyToBrief={onApplyChairSchedule}
        />
      </div>
    </section>
  );
}
