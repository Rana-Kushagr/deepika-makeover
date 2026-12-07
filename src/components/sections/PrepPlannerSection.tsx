import { useId, useState } from 'react';
import {
  buildPrepSchedule,
  clearPrepPlannerStorage,
  getTodayLocalIso,
  loadPrepPlannerState,
  savePrepPlannerState,
  validatePrepEventDate,
} from '../../lib/prepPlanner';
import type { PrepStepId, StoredPrepState } from '../../lib/prepPlanner';
import { AtelierAlertIcon, AtelierCheckIcon, AtelierResetIcon } from '../icons/AtelierIcons';
import './PrepPlannerSection.css';

export function PrepPlannerSection() {
  const inputId = useId();
  const [state, setState] = useState<StoredPrepState>(loadPrepPlannerState);
  const [hasInteracted, setHasInteracted] = useState(false);

  const todayIso = getTodayLocalIso();
  const dateError = validatePrepEventDate(state.eventDate, todayIso);
  const schedule = buildPrepSchedule(state.eventDate, todayIso);
  const completedCount = schedule.filter((s) => state.completedIds.includes(s.id)).length;

  const updateAndPersist = (nextState: StoredPrepState) => {
    setState(nextState);
    savePrepPlannerState(nextState);
  };

  const handleDateChange = (nextDate: string) => {
    setHasInteracted(true);
    updateAndPersist({
      eventDate: nextDate,
      completedIds: state.completedIds,
    });
  };

  const handleToggleStep = (stepId: PrepStepId) => {
    const exists = state.completedIds.includes(stepId);
    const nextIds = exists
      ? state.completedIds.filter((id) => id !== stepId)
      : [...state.completedIds, stepId];
    updateAndPersist({
      eventDate: state.eventDate,
      completedIds: nextIds,
    });
  };

  const handleReset = () => {
    setHasInteracted(false);
    clearPrepPlannerStorage();
    setState({ eventDate: '', completedIds: [] });
  };

  return (
    <section id="prep-planner" className="section-band prep-planner-band" aria-labelledby="prep-planner-heading">
      <div className="container">
        <div className="prep-planner-header">
          <div>
            <p className="eyebrow">Interactive Pre-Event Schedule</p>
            <h2 id="prep-planner-heading" className="prep-heading">
              Pre-Event Skin &amp; Hair Prep Planner
            </h2>
            <p className="prep-lead prose">
              Enter your event date to calculate exact prep windows backwards from the ceremony and
              track steps locally on your device.
            </p>
          </div>

          <div className="prep-controls-panel">
            <div className="prep-date-field">
              <label htmlFor={inputId} className="prep-date-label">
                Your event or shoot date
              </label>
              <input
                id={inputId}
                type="date"
                min={todayIso}
                value={state.eventDate}
                aria-invalid={Boolean(dateError)}
                aria-describedby={dateError ? `${inputId}-err` : `${inputId}-help`}
                className={`prep-date-input ${dateError ? 'has-error' : ''}`}
                onChange={(e) => handleDateChange(e.target.value)}
              />
              {dateError && (hasInteracted || state.eventDate !== '') ? (
                <p id={`${inputId}-err`} className="prep-date-error" role="alert">
                  <AtelierAlertIcon size={14} />
                  <span>{dateError}</span>
                </p>
              ) : (
                <p id={`${inputId}-help`} className="prep-date-help">
                  Saved in local browser storage only.
                </p>
              )}
            </div>

            <button
              type="button"
              className="btn btn-secondary prep-reset-btn"
              onClick={handleReset}
              disabled={!state.eventDate && state.completedIds.length === 0}
            >
              <AtelierResetIcon size={15} />
              <span>Reset Planner</span>
            </button>
          </div>
        </div>

        {schedule.length > 0 ? (
          <>
            <div className="prep-progress-bar" aria-live="polite">
              <span className="prep-progress-count tabular-nums">
                {completedCount} of {schedule.length} prep windows checked
              </span>
              <span className="prep-progress-note">
                Checklist saves automatically on this device.
              </span>
            </div>

            <ol className="prep-timeline">
              {schedule.map((milestone) => {
                const isChecked = state.completedIds.includes(milestone.id);
                return (
                  <li
                    key={milestone.id}
                    className={`prep-milestone ${isChecked ? 'is-checked' : ''}`}
                  >
                    <div className="prep-milestone-meta">
                      <span className="prep-window-label">{milestone.windowLabel}</span>
                      <span className="prep-target-date tabular-nums">
                        {milestone.targetDateLabel}
                      </span>
                      {milestone.isWindowPassed ? (
                        <span className="prep-passed-note">
                          Window already passed — prioritize upcoming steps
                        </span>
                      ) : null}
                    </div>

                    <div className="prep-milestone-content">
                      <label className="prep-check-label">
                        <input
                          type="checkbox"
                          className="prep-checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleStep(milestone.id)}
                        />
                        <span className="prep-checkbox-box" aria-hidden="true">
                          {isChecked ? <AtelierCheckIcon size={13} /> : null}
                        </span>
                        <span className="prep-milestone-title">{milestone.title}</span>
                      </label>
                      <p className="prep-milestone-guidance">{milestone.guidance}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </>
        ) : (
          <div className="prep-empty-state">
            <p className="prep-empty-title">
              {dateError
                ? 'Choose a current or future date above to calculate your prep windows.'
                : 'Pick your upcoming event date above to generate your 4-week, 1-week, 48-hour, and morning prep checklist.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
