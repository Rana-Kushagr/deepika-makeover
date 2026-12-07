import { useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  Edit3,
  Info,
  RotateCcw,
} from 'lucide-react';
import { FINISH_MOODS, MAKEUP_DISCIPLINES } from '../../data/makeupCatalog';
import type { DisciplineId, FinishMood } from '../../data/makeupCatalog';
import { STUDIO_CONFIG, hasDirectContactConfigured } from '../../config/studio';
import {
  INITIAL_BOOKING_INPUT,
  formatBookingBriefText,
  validateBookingBrief,
} from '../../lib/bookingBrief';
import type { BookingBriefInput, BookingFieldErrors } from '../../lib/bookingBrief';
import './BookingBriefSection.css';

interface BookingBriefSectionProps {
  readonly initialServiceId?: DisciplineId;
  readonly initialFinishMoodId?: FinishMood['id'];
  readonly isStandalonePage?: boolean;
}

export function BookingBriefSection({
  initialServiceId,
  initialFinishMoodId,
  isStandalonePage = false,
}: BookingBriefSectionProps) {
  const formId = useId();
  const [formState, setFormState] = useState<BookingBriefInput>(() => ({
    ...INITIAL_BOOKING_INPUT,
    serviceId: initialServiceId ?? INITIAL_BOOKING_INPUT.serviceId,
    finishMoodId: initialFinishMoodId ?? INITIAL_BOOKING_INPUT.finishMoodId,
  }));
  const [serviceOverride, setServiceOverride] = useState<DisciplineId | null>(null);
  const [finishMoodOverride, setFinishMoodOverride] = useState<FinishMood['id'] | null>(null);
  const [touchedFields, setTouchedFields] = useState<Partial<Record<keyof BookingBriefInput, boolean>>>({});
  const [errors, setErrors] = useState<BookingFieldErrors>({});
  const [isBotBlocked, setIsBotBlocked] = useState(false);
  const [generatedBriefText, setGeneratedBriefText] = useState<string | null>(null);
  const [copyFeedback, setCopyFeedback] = useState<'idle' | 'copied' | 'failed'>('idle');

  const summaryRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const dateInputRef = useRef<HTMLInputElement | null>(null);
  const areaInputRef = useRef<HTMLInputElement | null>(null);
  const guestInputRef = useRef<HTMLInputElement | null>(null);

  const effectiveInput: BookingBriefInput = {
    ...formState,
    serviceId: serviceOverride ?? initialServiceId ?? formState.serviceId,
    finishMoodId: finishMoodOverride ?? initialFinishMoodId ?? formState.finishMoodId,
  };

  const updateField = <K extends keyof BookingBriefInput>(
    field: K,
    value: BookingBriefInput[K],
  ) => {
    if (field === 'serviceId') {
      setServiceOverride(value as DisciplineId);
    }
    if (field === 'finishMoodId') {
      setFinishMoodOverride(value as FinishMood['id']);
    }
    const nextState = { ...effectiveInput, [field]: value };
    setFormState(nextState);
    if (touchedFields[field]) {
      const validation = validateBookingBrief(nextState);
      setErrors((prev) => ({ ...prev, [field]: validation.errors[field] }));
    }
  };

  const handleFieldBlur = (field: keyof BookingBriefInput) => {
    setTouchedFields((prev) => ({ ...prev, [field]: true }));
    const validation = validateBookingBrief(effectiveInput);
    setErrors((prev) => ({ ...prev, [field]: validation.errors[field] }));
  };

  const focusFirstError = (fieldErrors: BookingFieldErrors) => {
    if (fieldErrors.clientName) {
      nameInputRef.current?.focus();
    } else if (fieldErrors.eventDate) {
      dateInputRef.current?.focus();
    } else if (fieldErrors.areaInDelhi) {
      areaInputRef.current?.focus();
    } else if (fieldErrors.guestCount) {
      guestInputRef.current?.focus();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopyFeedback('idle');
    setIsBotBlocked(false);

    const validation = validateBookingBrief(effectiveInput);
    if (validation.isBotTrap) {
      setIsBotBlocked(true);
      return;
    }

    if (!validation.isValid) {
      setTouchedFields({
        clientName: true,
        eventDate: true,
        areaInDelhi: true,
        guestCount: true,
        skinNotes: true,
      });
      setErrors(validation.errors);
      focusFirstError(validation.errors);
      return;
    }

    const matchedDiscipline =
      MAKEUP_DISCIPLINES.find((d) => d.id === effectiveInput.serviceId) ?? MAKEUP_DISCIPLINES[0]!;
    const matchedMood =
      FINISH_MOODS.find((m) => m.id === effectiveInput.finishMoodId) ?? FINISH_MOODS[0]!;

    const formatted = formatBookingBriefText(
      effectiveInput,
      matchedDiscipline.title,
      matchedMood.name,
    );

    setErrors({});
    setGeneratedBriefText(formatted);
    window.setTimeout(() => {
      summaryRef.current?.focus();
    }, 0);
  };

  const handleCopyBrief = async () => {
    if (!generatedBriefText) {
      return;
    }
    try {
      await navigator.clipboard.writeText(generatedBriefText);
      setCopyFeedback('copied');
    } catch {
      setCopyFeedback('failed');
    }
  };

  const handleDownloadBrief = () => {
    if (!generatedBriefText) {
      return;
    }
    const blob = new Blob([generatedBriefText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'deepika-makeover-booking-brief.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setFormState({
      ...INITIAL_BOOKING_INPUT,
      serviceId: initialServiceId ?? INITIAL_BOOKING_INPUT.serviceId,
      finishMoodId: initialFinishMoodId ?? INITIAL_BOOKING_INPUT.finishMoodId,
    });
    setServiceOverride(null);
    setFinishMoodOverride(null);
    setTouchedFields({});
    setErrors({});
    setIsBotBlocked(false);
    setGeneratedBriefText(null);
    setCopyFeedback('idle');
  };

  const hasDirectContact = hasDirectContactConfigured(STUDIO_CONFIG);

  return (
    <section
      id="booking-brief"
      className="section-band"
      aria-labelledby={`${formId}-heading`}
    >
      <div className="container booking-grid">
        <div className="booking-intro-col">
          <p className="eyebrow">Consultation Preparation</p>
          {isStandalonePage ? (
            <h1 id={`${formId}-heading`} className="booking-heading">
              Prepare your Deepika Makeover brief
            </h1>
          ) : (
            <h2 id={`${formId}-heading`} className="booking-heading">
              Prepare your Deepika Makeover brief
            </h2>
          )}
          <p className="booking-lead prose">
            Gather your date, Delhi NCR venue locality, finish mood, and skin notes into one clear
            brief before reaching out.
          </p>

          <div className="booking-honest-notice" role="note">
            <Info size={18} className="notice-icon" aria-hidden="true" />
            <div>
              <p className="notice-title">Local brief composer — no silent backend</p>
              <p className="notice-body">
                {hasDirectContact
                  ? 'Your brief stays on your device until you share it via the studio channels below.'
                  : 'Direct phone, WhatsApp, and Instagram channels are not yet attached by the studio owner. Generating this brief formats a clean text file on your device so nothing gets lost—it does not transmit data to a remote server yet.'}
              </p>
            </div>
          </div>

          {hasDirectContact ? (
            <div className="direct-channels-card">
              <p className="channels-label">Direct studio channels</p>
              <ul className="channels-list">
                {STUDIO_CONFIG.phoneHref && STUDIO_CONFIG.phoneDisplay ? (
                  <li>
                    <a href={STUDIO_CONFIG.phoneHref} className="text-action-link">
                      Call {STUDIO_CONFIG.phoneDisplay}
                    </a>
                  </li>
                ) : null}
                {STUDIO_CONFIG.whatsappHref ? (
                  <li>
                    <a
                      href={STUDIO_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-action-link"
                    >
                      Message on WhatsApp
                    </a>
                  </li>
                ) : null}
                {STUDIO_CONFIG.instagramHref && STUDIO_CONFIG.instagramHandle ? (
                  <li>
                    <a
                      href={STUDIO_CONFIG.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-action-link"
                    >
                      Instagram ({STUDIO_CONFIG.instagramHandle})
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="booking-form-col">
          {generatedBriefText ? (
            <div
              ref={summaryRef}
              tabIndex={-1}
              className="brief-output-card"
              aria-labelledby={`${formId}-ready-heading`}
            >
              <div className="brief-output-header">
                <CheckCircle2 size={22} className="brief-success-icon" aria-hidden="true" />
                <div>
                  <h3 id={`${formId}-ready-heading`}>Booking brief ready on this device</h3>
                  <p>
                    {hasDirectContact
                      ? 'Copy this brief and send it via our direct studio channel.'
                      : 'Copy or download this brief now so it is ready as soon as studio contact details are added.'}
                  </p>
                </div>
              </div>

              <pre className="brief-pre">{generatedBriefText}</pre>

              <div className="brief-output-actions">
                <button type="button" className="btn btn-primary" onClick={handleCopyBrief}>
                  <Copy size={16} aria-hidden="true" />
                  <span>Copy brief text</span>
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleDownloadBrief}>
                  <Download size={16} aria-hidden="true" />
                  <span>Download .txt</span>
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setGeneratedBriefText(null)}
                >
                  <Edit3 size={16} aria-hidden="true" />
                  <span>Edit details</span>
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>Start fresh</span>
                </button>
              </div>

              <div aria-live="polite" className="brief-live-status">
                {copyFeedback === 'copied' ? (
                  <p className="status-success">Brief copied to your clipboard.</p>
                ) : null}
                {copyFeedback === 'failed' ? (
                  <p className="status-warning">
                    Clipboard permission blocked by browser. Use Download .txt or select the text
                    above manually.
                  </p>
                ) : null}
              </div>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              {isBotBlocked ? (
                <div className="form-alert-error" role="alert">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>
                    Automated submission check triggered. Clear hidden autofill fields and submit
                    manually.
                  </span>
                </div>
              ) : null}

              {/* Anti-bot honeypot field */}
              <div className="honeypot-field" aria-hidden="true">
                <label htmlFor={`${formId}-company-website`}>Leave this field blank</label>
                <input
                  id={`${formId}-company-website`}
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.companyWebsite}
                  onChange={(e) => updateField('companyWebsite', e.target.value)}
                />
              </div>

              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor={`${formId}-name`} className="field-label">
                    Your name <span className="required-mark">(Required)</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id={`${formId}-name`}
                    name="clientName"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(errors.clientName)}
                    aria-describedby={errors.clientName ? `${formId}-name-err` : undefined}
                    className={`field-control ${errors.clientName ? 'has-error' : ''}`}
                    value={formState.clientName}
                    onChange={(e) => updateField('clientName', e.target.value)}
                    onBlur={() => handleFieldBlur('clientName')}
                  />
                  {errors.clientName ? (
                    <p id={`${formId}-name-err`} className="field-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.clientName}</span>
                    </p>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor={`${formId}-date`} className="field-label">
                    Event or trial date <span className="required-mark">(Required)</span>
                  </label>
                  <input
                    ref={dateInputRef}
                    id={`${formId}-date`}
                    name="eventDate"
                    type="date"
                    required
                    aria-invalid={Boolean(errors.eventDate)}
                    aria-describedby={errors.eventDate ? `${formId}-date-err` : undefined}
                    className={`field-control ${errors.eventDate ? 'has-error' : ''}`}
                    value={formState.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                    onBlur={() => handleFieldBlur('eventDate')}
                  />
                  {errors.eventDate ? (
                    <p id={`${formId}-date-err`} className="field-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.eventDate}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor={`${formId}-area`} className="field-label">
                    Venue or locality in Delhi NCR{' '}
                    <span className="required-mark">(Required)</span>
                  </label>
                  <input
                    ref={areaInputRef}
                    id={`${formId}-area`}
                    name="areaInDelhi"
                    type="text"
                    placeholder="e.g., Greater Kailash, Chhatarpur, Gurugram"
                    required
                    aria-invalid={Boolean(errors.areaInDelhi)}
                    aria-describedby={errors.areaInDelhi ? `${formId}-area-err` : undefined}
                    className={`field-control ${errors.areaInDelhi ? 'has-error' : ''}`}
                    value={formState.areaInDelhi}
                    onChange={(e) => updateField('areaInDelhi', e.target.value)}
                    onBlur={() => handleFieldBlur('areaInDelhi')}
                  />
                  {errors.areaInDelhi ? (
                    <p id={`${formId}-area-err`} className="field-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.areaInDelhi}</span>
                    </p>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor={`${formId}-guests`} className="field-label">
                    Number of looks <span className="required-mark">(1–25)</span>
                  </label>
                  <input
                    ref={guestInputRef}
                    id={`${formId}-guests`}
                    name="guestCount"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={25}
                    required
                    aria-invalid={Boolean(errors.guestCount)}
                    aria-describedby={errors.guestCount ? `${formId}-guests-err` : undefined}
                    className={`field-control ${errors.guestCount ? 'has-error' : ''}`}
                    value={formState.guestCount}
                    onChange={(e) => updateField('guestCount', e.target.value)}
                    onBlur={() => handleFieldBlur('guestCount')}
                  />
                  {errors.guestCount ? (
                    <p id={`${formId}-guests-err`} className="field-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.guestCount}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor={`${formId}-service`} className="field-label">
                    Makeup discipline
                  </label>
                  <select
                    id={`${formId}-service`}
                    name="serviceId"
                    className="field-control"
                    value={effectiveInput.serviceId}
                    onChange={(e) =>
                      updateField('serviceId', e.target.value as DisciplineId)
                    }
                  >
                    {MAKEUP_DISCIPLINES.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.label} — {d.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor={`${formId}-mood`} className="field-label">
                    Preferred finish mood
                  </label>
                  <select
                    id={`${formId}-mood`}
                    name="finishMoodId"
                    className="field-control"
                    value={effectiveInput.finishMoodId}
                    onChange={(e) =>
                      updateField('finishMoodId', e.target.value as FinishMood['id'])
                    }
                  >
                    {FINISH_MOODS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.bestFor})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor={`${formId}-lighting`} className="field-label">
                  Expected ceremony or shoot lighting
                </label>
                <select
                  id={`${formId}-lighting`}
                  name="lightingContext"
                  className="field-control"
                  value={formState.lightingContext}
                  onChange={(e) => updateField('lightingContext', e.target.value)}
                >
                  <option value="Daylight outdoor / open mandap">
                    Daylight outdoor / open mandap
                  </option>
                  <option value="Evening ballroom / warm indoor lighting">
                    Evening ballroom / warm indoor lighting
                  </option>
                  <option value="Studio flash / campaign camera rig">
                    Studio flash / campaign camera rig
                  </option>
                  <option value="Both daylight ceremony and evening reception">
                    Both daylight ceremony and evening reception
                  </option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor={`${formId}-notes`} className="field-label">
                  Skin sensitivities, lens wear, or outfit palette{' '}
                  <span className="optional-mark">(Optional)</span>
                </label>
                <textarea
                  id={`${formId}-notes`}
                  name="skinNotes"
                  rows={3}
                  maxLength={500}
                  placeholder="Share dry/oily zones, eye sensitivity, contact lens use, or lehenga color tones."
                  aria-invalid={Boolean(errors.skinNotes)}
                  aria-describedby={
                    errors.skinNotes ? `${formId}-notes-err` : `${formId}-notes-help`
                  }
                  className={`field-control field-textarea ${errors.skinNotes ? 'has-error' : ''}`}
                  value={formState.skinNotes}
                  onChange={(e) => updateField('skinNotes', e.target.value)}
                  onBlur={() => handleFieldBlur('skinNotes')}
                />
                <p id={`${formId}-notes-help`} className="field-helper">
                  {formState.skinNotes.length}/500 characters. Stored locally in memory until you
                  clear or download.
                </p>
                {errors.skinNotes ? (
                  <p id={`${formId}-notes-err`} className="field-error" role="alert">
                    <AlertCircle size={14} aria-hidden="true" />
                    <span>{errors.skinNotes}</span>
                  </p>
                ) : null}
              </div>

              <div className="form-submit-row">
                <button type="submit" className="btn btn-primary">
                  Generate booking brief
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
