import { useState } from 'react';
import { HYGIENE_STANDARDS, LIGHTING_PROFILES } from '../../data/makeupCatalog';
import type { LightingProfile } from '../../data/makeupCatalog';
import { BotanicalRoseAccent } from '../decorative/BotanicalRoseAccent';
import { AtelierShieldIcon, AtelierSparkleIcon } from '../icons/AtelierIcons';
import './CraftAtelierSection.css';

export function CraftAtelierSection() {
  const [activeId, setActiveId] = useState<LightingProfile['id']>('daylight-mandap');
  const activeProfile =
    LIGHTING_PROFILES.find((item) => item.id === activeId) ?? LIGHTING_PROFILES[0]!;

  return (
    <section className="section-band band-espresso surface-dark" aria-labelledby="craft-heading">
      <BotanicalRoseAccent
        color="#D4AF7A"
        opacity={0.14}
        positionClass="botanical-margin-right"
      />
      <div className="container craft-grid">
        <div className="craft-lighting-col">
          <p className="eyebrow eyebrow-on-dark">Craft &amp; Finish Calibration</p>
          <h2 id="craft-heading" className="craft-heading">
            Formulated around Delhi lighting, not studio filters.
          </h2>
          <p className="craft-intro prose">
            Makeup behaves completely differently under winter sun, amber banquet chandeliers, and
            strobe flash. Switch the lighting condition to inspect how base, highlight, and pigment
            density are tuned.
          </p>

          <div
            className="lighting-switch-row"
            role="group"
            aria-label="Inspect lighting calibration profile"
          >
            {LIGHTING_PROFILES.map((profile) => {
              const isSelected = profile.id === activeProfile.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  aria-pressed={isSelected}
                  className={`lighting-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveId(profile.id)}
                >
                  {profile.label}
                </button>
              );
            })}
          </div>

          <div className="calibration-panel band-mulberry">
            <div className="calibration-panel-head">
              <AtelierSparkleIcon size={18} className="calibration-icon" />
              <div>
                <h3>{activeProfile.label}</h3>
                <p className="calibration-context">{activeProfile.venueContext}</p>
              </div>
            </div>

            <dl className="calibration-spec-list">
              <div className="calibration-spec">
                <dt>Base strategy</dt>
                <dd>{activeProfile.baseStrategy}</dd>
              </div>
              <div className="calibration-spec">
                <dt>Highlight control</dt>
                <dd>{activeProfile.highlightControl}</dd>
              </div>
              <div className="calibration-spec">
                <dt>Pigment calibration</dt>
                <dd>{activeProfile.pigmentCalibration}</dd>
              </div>
              <div className="calibration-spec">
                <dt>All-Day Longevity</dt>
                <dd>{activeProfile.wearNote}</dd>
              </div>
            </dl>
          </div>
        </div>

        <aside className="craft-hygiene-col" aria-labelledby="hygiene-heading">
          <div className="hygiene-card">
            <div className="hygiene-header">
              <AtelierShieldIcon size={20} className="hygiene-icon" />
              <h3 id="hygiene-heading">Atelier Hygiene &amp; Skin-Safety Protocol</h3>
            </div>
            <p className="hygiene-copy">
              Every bridal, family, and editorial chair follows strict disposable-wand and tool
              sanitization discipline—no exceptions for rushed call times.
            </p>
            <ul className="hygiene-list">
              {HYGIENE_STANDARDS.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
