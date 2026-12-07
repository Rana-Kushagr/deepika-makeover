import { Link } from 'react-router-dom';
import type { FinishMood, UndertoneId } from '../../data/makeupCatalog';
import { STUDIO_CONFIG } from '../../config/studio';
import { BotanicalRoseAccent } from '../decorative/BotanicalRoseAccent';
import { AtelierArrowIcon } from '../icons/AtelierIcons';
import { HeroPaletteStudy } from '../palette/HeroPaletteStudy';
import './HeroSection.css';

interface HeroSectionProps {
  readonly selectedMood: FinishMood;
  readonly onSelectMood: (mood: FinishMood) => void;
  readonly selectedUndertoneId: UndertoneId;
  readonly onSelectUndertone: (toneId: UndertoneId) => void;
}

export function HeroSection({
  selectedMood,
  onSelectMood,
  selectedUndertoneId,
  onSelectUndertone,
}: HeroSectionProps) {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <BotanicalRoseAccent
        color="#8C6239"
        opacity={0.12}
        positionClass="botanical-margin-right"
      />
      <div className="container hero-grid">
        <div className="hero-copy-col">
          <p className="eyebrow">{STUDIO_CONFIG.city} NCR · Makeup &amp; Bridal Atelier</p>
          <h1 id="hero-heading" className="hero-title">
            Artistry shaped for <span className="display-italic hero-accent-phrase">real skin</span>,
            warm light, and long celebrations.
          </h1>
          <p className="hero-lead prose">
            {STUDIO_CONFIG.brandName} brings skin-first bridal HD, airbrush, sangeet, party,
            editorial makeup, hair styling, and draping across {STUDIO_CONFIG.city} — calibrated
            for photography flash and humid wedding schedules without mask-like layers.
          </p>

          <div className="hero-cta-row">
            <Link to="/booking" className="btn btn-primary hero-primary-cta">
              <span>Plan Your Look</span>
              <AtelierArrowIcon size={16} />
            </Link>
            <Link to="/services" className="text-action-link">
              Explore all makeup disciplines
            </Link>
          </div>

          <dl className="hero-specs-strip">
            <div className="hero-spec-item">
              <dt>Disciplines</dt>
              <dd>Bridal · Sangeet · Party · Editorial · Hair</dd>
            </div>
            <div className="hero-spec-item">
              <dt>Region</dt>
              <dd>{STUDIO_CONFIG.cityArea}</dd>
            </div>
            <div className="hero-spec-item">
              <dt>Studio Contact</dt>
              <dd>
                {STUDIO_CONFIG.phoneHref && STUDIO_CONFIG.studioPhone ? (
                  <a href={STUDIO_CONFIG.phoneHref} className="hero-contact-link">
                    {STUDIO_CONFIG.studioPhone}
                  </a>
                ) : STUDIO_CONFIG.instagramHref && STUDIO_CONFIG.instagramHandle ? (
                  <a
                    href={STUDIO_CONFIG.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-contact-link"
                  >
                    {STUDIO_CONFIG.instagramHandle}
                  </a>
                ) : (
                  'Phone & Instagram pending update'
                )}
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero-stage-col">
          <HeroPaletteStudy
            selectedMood={selectedMood}
            onSelectMood={onSelectMood}
            selectedUndertoneId={selectedUndertoneId}
            onSelectUndertone={onSelectUndertone}
          />
        </div>
      </div>
    </section>
  );
}
