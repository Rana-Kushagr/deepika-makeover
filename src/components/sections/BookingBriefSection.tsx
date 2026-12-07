import { useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  FINISH_MOODS,
  MAKEUP_DISCIPLINES,
  SKIN_UNDERTONES,
} from '../../data/makeupCatalog';
import type { DisciplineId, FinishMood, UndertoneId } from '../../data/makeupCatalog';
import { STUDIO_CONFIG, buildWhatsappHref } from '../../config/studio';
import { BotanicalRoseAccent } from '../decorative/BotanicalRoseAccent';
import { calculateChairTime } from '../../lib/chairTime';
import {
  INITIAL_BOOKING_INPUT,
  formatBookingBriefText,
  validateBookingBrief,
} from '../../lib/bookingBrief';
import type { BookingBriefInput, BookingFieldErrors } from '../../lib/bookingBrief';
import {
  AtelierAlertIcon,
  AtelierCheckIcon,
  AtelierCopyIcon,
  AtelierDownloadIcon,
  AtelierEditIcon,
  AtelierInfoIcon,
  AtelierResetIcon,
} from '../icons/AtelierIcons';
import './BookingBriefSection.css';

interface BookingBriefSectionProps {
  readonly initialServiceId?: DisciplineId;
  readonly initialFinishMoodId?: FinishMood['id'];
  readonly initialUndertoneId?: UndertoneId;
  readonly initialLooksCount?: number;
  readonly isStandalonePage?: boolean;
}

export function BookingBriefSection({
  initialServiceId,
  initialFinishMoodId,
  initialUndertoneId,
  initialLooksCount,
  isStandalonePage = false,
}: BookingBriefSectionProps) {
  const formId = useId();
  const [formState, setFormState] = useState<BookingBriefInput>(() => ({
    ...INITIAL_BOOKING_INPUT,
    serviceId: initialServiceId ?? INITIAL_BOOKING_INPUT.serviceId,
    finishMoodId: initialFinishMoodId ?? INITIAL_BOOKING_INPUT.finishMoodId,
    undertoneId: initialUndertoneId ?? INITIAL_BOOKING_INPUT.undertoneId,
    guestCount: initialLooksCount ? String(initialLooksCount) : INITIAL_BOOKING_INPUT.guestCount,
  }));
  const [serviceOverride, setServiceOverride] = useState<DisciplineId | null>(null);
  const [finishMoodOverride, setFinishMoodOverride] = useState<FinishMood['id'] | null>(null);
  const [undertoneOverride, setUndertoneOverride] = useState<UndertoneId | null>(null);
  const [guestsOverride, setGuestsOverride] = useState<string | null>(null);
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

  const activeServiceId = serviceOverride ?? initialServiceId ?? formState.serviceId;
  const activeMoodId = finishMoodOverride ?? initialFinishMoodId ?? formState.finishMoodId;
  const activeUndertoneId = undertoneOverride ?? initialUndertoneId ?? formState.undertoneId;
  const activeGuests =
    guestsOverride ?? (initialLooksCount ? String(initialLooksCount) : formState.guestCount);

  const numericLooks = Math.max(1, Math.min(25, Math.floor(Number(activeGuests) || 1)));
  const liveChairEstimate = calculateChairTime({
    primaryDisciplineId: activeServiceId,
    includeLeadLook: true,
    partyLooksCount: Math.max(0, numericLooks - 1),
  });

  const effectiveInput: BookingBriefInput = {
    ...formState,
    serviceId: activeServiceId,
    finishMoodId: activeMoodId,
    undertoneId: activeUndertoneId,
    guestCount: activeGuests,
    estimatedChairTime: liveChairEstimate.formattedDuration,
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
    if (field === 'undertoneId') {
      setUndertoneOverride(value as UndertoneId);
    }
    if (field === 'guestCount') {
      setGuestsOverride(value as string);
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
    const matchedUndertone =
      SKIN_UNDERTONES.find((u) => u.id === effectiveInput.undertoneId) ?? SKIN_UNDERTONES[1]!;

    const formatted = formatBookingBriefText(
      effectiveInput,
      matchedDiscipline.title,
      matchedMood.name,
      matchedUndertone.label,
    );

    setErrors({});
    setGeneratedBriefText(formatted);
    window.setTimeout(() => {
      summaryRef.current?.focus();
    }, 0);
  };

  const handleCopyMessage = async () => {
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
    link.download = 'deepika-makeover-look-plan.txt';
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
      undertoneId: initialUndertoneId ?? INITIAL_BOOKING_INPUT.undertoneId,
    });
    setServiceOverride(null);
    setFinishMoodOverride(null);
    setUndertoneOverride(null);
    setGuestsOverride(null);
    setTouchedFields({});
    setErrors({});
    setIsBotBlocked(false);
    setGeneratedBriefText(null);
    setCopyFeedback('idle');
  };

  const prefilledWhatsappHref =
    generatedBriefText
      ? buildWhatsappHref(STUDIO_CONFIG.whatsappNumber, generatedBriefText)
      : null;

  return (
    <section
      id="booking-brief"
      className="section-band band-silk"
      aria-labelledby={`${formId}-heading`}
    >
      <BotanicalRoseAccent
        color="#8C6239"
        opacity={0.12}
        positionClass="botanical-margin-left"
        mirrored
      />
      <div className="container booking-grid">
        <div className="booking-intro-col">
          <p className="eyebrow">Consultation Preparation</p>
          {isStandalonePage ? (
            <h1 id={`${formId}-heading`} className="booking-heading">
              Plan Your Look
            </h1>
          ) : (
            <h2 id={`${formId}-heading`} className="booking-heading">
              Plan Your Look
            </h2>
          )}
          <p className="booking-lead prose">
            Gather your date, Delhi NCR venue locality, skin undertone, headcount, and skin notes
            into one ready-to-send message.
          </p>

          <div className="chair-summary-callout">
            <span className="chair-summary-kicker">Estimated Studio / Venue Chair Time</span>
            <span className="chair-summary-value tabular-nums">
              {liveChairEstimate.formattedDuration} ({numericLooks}{' '}
              {numericLooks === 1 ? 'look' : 'looks'})
            </span>
            <span className="chair-summary-fee">{liveChairEstimate.feePolicy}</span>
          </div>

          <div className="booking-honest-notice" role="note">
            <AtelierInfoIcon size={18} className="notice-icon" />
            <div>
              <p className="notice-title">Prepared on your device — zero hidden forms</p>
              <p className="notice-body">
                {STUDIO_CONFIG.whatsappHref
                  ? 'Generate your formatted look plan to send directly on WhatsApp or copy to your clipboard.'
                  : 'Direct phone, WhatsApp, and Instagram channels are not yet attached by the studio owner. Generating your plan formats a live message you can copy or download right away.'}
              </p>
            </div>
          </div>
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
                <AtelierCheckIcon size={20} className="brief-success-icon" />
                <div>
                  <h3 id={`${formId}-ready-heading`}>Formatted message preview ready</h3>
                  <p>
                    Copy this formatted message, download the <code>.txt</code> copy, or send via
                    WhatsApp once studio contact details are live.
                  </p>
                </div>
              </div>

              <pre className="brief-pre" aria-label="Live preview of formatted look plan message">
                {generatedBriefText}
              </pre>

              <div className="brief-output-actions">
                <button type="button" className="btn btn-primary" onClick={handleCopyMessage}>
                  <AtelierCopyIcon size={15} />
                  <span>Copy Message</span>
                </button>

                <button type="button" className="btn btn-secondary" onClick={handleDownloadBrief}>
                  <AtelierDownloadIcon size={15} />
                  <span>Download .txt</span>
                </button>

                {prefilledWhatsappHref ? (
                  <a
                    href={prefilledWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <span>Send via WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled
                    title="WhatsApp number pending studio configuration"
                  >
                    <span>WhatsApp Link (Pending Number)</span>
                  </button>
                )}

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setGeneratedBriefText(null)}
                >
                  <AtelierEditIcon size={15} />
                  <span>Edit Details</span>
                </button>

                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  <AtelierResetIcon size={15} />
                  <span>Start Fresh</span>
                </button>
              </div>

              <div aria-live="polite" className="brief-live-status">
                {copyFeedback === 'copied' ? (
                  <p className="status-success">Message copied to your clipboard.</p>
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
                  <AtelierAlertIcon size={16} />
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
                  value={effectiveInput.companyWebsite}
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
                    value={effectiveInput.clientName}
                    onChange={(e) => updateField('clientName', e.target.value)}
                    onBlur={() => handleFieldBlur('clientName')}
                  />
                  {errors.clientName ? (
                    <p id={`${formId}-name-err`} className="field-error" role="alert">
                      <AtelierAlertIcon size={14} />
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
                    value={effectiveInput.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                    onBlur={() => handleFieldBlur('eventDate')}
                  />
                  {errors.eventDate ? (
                    <p id={`${formId}-date-err`} className="field-error" role="alert">
                      <AtelierAlertIcon size={14} />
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
                    value={effectiveInput.areaInDelhi}
                    onChange={(e) => updateField('areaInDelhi', e.target.value)}
                    onBlur={() => handleFieldBlur('areaInDelhi')}
                  />
                  {errors.areaInDelhi ? (
                    <p id={`${formId}-area-err`} className="field-error" role="alert">
                      <AtelierAlertIcon size={14} />
                      <span>{errors.areaInDelhi}</span>
                    </p>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor={`${formId}-guests`} className="field-label">
                    Total looks (Lead + Family) <span className="required-mark">(1–25)</span>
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
                    value={effectiveInput.guestCount}
                    onChange={(e) => updateField('guestCount', e.target.value)}
                    onBlur={() => handleFieldBlur('guestCount')}
                  />
                  {errors.guestCount ? (
                    <p id={`${formId}-guests-err`} className="field-error" role="alert">
                      <AtelierAlertIcon size={14} />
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
                    onChange={(e) => updateField('serviceId', e.target.value as DisciplineId)}
                  >
                    {MAKEUP_DISCIPLINES.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.shortTitle}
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
                    onChange={(e) => updateField('finishMoodId', e.target.value as FinishMood['id'])}
                  >
                    {FINISH_MOODS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.shortOptionLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor={`${formId}-undertone`} className="field-label">
                    Skin undertone profile
                  </label>
                  <select
                    id={`${formId}-undertone`}
                    name="undertoneId"
                    className="field-control"
                    value={effectiveInput.undertoneId}
                    onChange={(e) => updateField('undertoneId', e.target.value as UndertoneId)}
                  >
                    {SKIN_UNDERTONES.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor={`${formId}-lighting`} className="field-label">
                    Ceremony or shoot lighting
                  </label>
                  <select
                    id={`${formId}-lighting`}
                    name="lightingContext"
                    className="field-control"
                    value={effectiveInput.lightingContext}
                    onChange={(e) => updateField('lightingContext', e.target.value)}
                  >
                    <option value="Daylight / Outdoor">
                      Daylight / Outdoor
                    </option>
                    <option value="Warm Indoor Ballroom">
                      Warm Indoor Ballroom
                    </option>
                    <option value="Studio Flash / Video">
                      Studio Flash / Video
                    </option>
                    <option value="Daylight + Evening Events">
                      Daylight + Evening Events
                    </option>
                  </select>
                </div>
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
                  value={effectiveInput.skinNotes}
                  onChange={(e) => updateField('skinNotes', e.target.value)}
                  onBlur={() => handleFieldBlur('skinNotes')}
                />
                <p id={`${formId}-notes-help`} className="field-helper">
                  {effectiveInput.skinNotes.length}/500 characters.
                </p>
                {errors.skinNotes ? (
                  <p id={`${formId}-notes-err`} className="field-error" role="alert">
                    <AtelierAlertIcon size={14} />
                    <span>{errors.skinNotes}</span>
                  </p>
                ) : null}
              </div>

              <div className="form-submit-row">
                <button type="submit" className="btn btn-primary booking-submit-btn">
                  Preview Look Plan Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
