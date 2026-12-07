import { useId } from 'react';
import { MAKEUP_DISCIPLINES } from '../../data/makeupCatalog';
import type { DisciplineId } from '../../data/makeupCatalog';
import { calculateChairTime } from '../../lib/chairTime';
import { AtelierArrowIcon } from '../icons/AtelierIcons';
import './ChairTimeCalculator.css';

interface ChairTimeCalculatorProps {
  readonly primaryDisciplineId: DisciplineId;
  readonly includeLeadLook: boolean;
  readonly partyLooksCount: number;
  readonly onChangeDiscipline: (id: DisciplineId) => void;
  readonly onToggleLeadLook: (include: boolean) => void;
  readonly onChangePartyCount: (count: number) => void;
  readonly onApplyToBrief?: (disciplineId: DisciplineId, totalLooks: number, formattedTime: string) => void;
}

export function ChairTimeCalculator({
  primaryDisciplineId,
  includeLeadLook,
  partyLooksCount,
  onChangeDiscipline,
  onToggleLeadLook,
  onChangePartyCount,
  onApplyToBrief,
}: ChairTimeCalculatorProps) {
  const calcId = useId();
  const estimate = calculateChairTime({
    primaryDisciplineId,
    includeLeadLook,
    partyLooksCount,
  });

  const activeDiscipline =
    MAKEUP_DISCIPLINES.find((d) => d.id === primaryDisciplineId) ?? MAKEUP_DISCIPLINES[0]!;

  return (
    <div className="chair-calc-panel" aria-labelledby={`${calcId}-title`}>
      <div className="chair-calc-header">
        <div>
          <p className="eyebrow">Multi-Look Schedule Estimator</p>
          <h3 id={`${calcId}-title`}>Studio &amp; Venue Chair Time Calculator</h3>
        </div>
        <p className="chair-calc-sub">
          Adjust headcount to plan realistic call times. Pricing remains by consultation.
        </p>
      </div>

      <div className="chair-calc-grid">
        <div className="chair-calc-controls">
          <div className="chair-control-group">
            <label htmlFor={`${calcId}-discipline`} className="chair-label">
              Lead / primary look discipline
            </label>
            <select
              id={`${calcId}-discipline`}
              className="chair-select"
              value={primaryDisciplineId}
              onChange={(e) => onChangeDiscipline(e.target.value as DisciplineId)}
            >
              {MAKEUP_DISCIPLINES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.shortTitle} ({d.baseMinutes} min)
                </option>
              ))}
            </select>
          </div>

          <div className="chair-split-controls">
            <label className="chair-lead-toggle">
              <input
                type="checkbox"
                checked={includeLeadLook}
                onChange={(e) => onToggleLeadLook(e.target.checked)}
              />
              <span>
                Include 1 {activeDiscipline.label} look ({activeDiscipline.baseMinutes} min)
              </span>
            </label>

            <div className="chair-stepper-row">
              <span id={`${calcId}-party-label`} className="chair-label">
                Family / Party looks (65 min each)
              </span>
              <div className="chair-stepper" role="group" aria-labelledby={`${calcId}-party-label`}>
                <button
                  type="button"
                  className="chair-step-btn"
                  aria-label="Decrease family or party looks"
                  disabled={partyLooksCount <= 0}
                  onClick={() => onChangePartyCount(Math.max(0, partyLooksCount - 1))}
                >
                  −
                </button>
                <span className="chair-step-value tabular-nums" aria-live="polite">
                  {partyLooksCount}
                </span>
                <button
                  type="button"
                  className="chair-step-btn"
                  aria-label="Increase family or party looks"
                  disabled={partyLooksCount >= 20}
                  onClick={() => onChangePartyCount(Math.min(20, partyLooksCount + 1))}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="chair-calc-output">
          <dl className="chair-metrics-list">
            <div className="chair-metric-row is-primary">
              <dt>Estimated total chair time</dt>
              <dd className="tabular-nums">{estimate.formattedDuration}</dd>
            </div>
            <div className="chair-metric-row">
              <dt>Total looks</dt>
              <dd className="tabular-nums">{estimate.totalLooks}</dd>
            </div>
            <div className="chair-metric-row">
              <dt>Breakdown</dt>
              <dd className="tabular-nums">
                {estimate.leadMinutes}m lead + {estimate.partyMinutes}m party +{' '}
                {estimate.setupBufferMinutes}m setup
              </dd>
            </div>
            <div className="chair-metric-row">
              <dt>Fee quote</dt>
              <dd>{estimate.feePolicy}</dd>
            </div>
          </dl>

          <p className="chair-artist-note">{estimate.artistNote}</p>

          {onApplyToBrief ? (
            <button
              type="button"
              className="btn btn-primary chair-apply-btn"
              disabled={estimate.totalLooks === 0}
              onClick={() =>
                onApplyToBrief(
                  primaryDisciplineId,
                  estimate.totalLooks,
                  estimate.formattedDuration,
                )
              }
            >
              <span>Use {estimate.totalLooks} look schedule in brief</span>
              <AtelierArrowIcon size={15} />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
