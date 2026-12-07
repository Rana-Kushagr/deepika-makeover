import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { FinishMood } from '../../data/makeupCatalog';
import { STUDIO_CONFIG } from '../../config/studio';
import { AtelierStage3D } from '../atelier3d/AtelierStage3D';
import './HeroSection.css';

interface HeroSectionProps {
  readonly selectedMood: FinishMood;
  readonly onSelectMood: (mood: FinishMood) => void;
}

export function HeroSection({ selectedMood, onSelectMood }: HeroSectionProps) {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy-col">
          <p className="eyebrow">{STUDIO_CONFIG.city} NCR · Makeup &amp; Bridal Atelier</p>
          <h1 id="hero-heading" className="hero-title">
            Artistry shaped for <span className="display-italic hero-accent-phrase">real skin</span>,
            warm light, and long celebrations.
          </h1>
          <p className="hero-lead prose">
            {STUDIO_CONFIG.brandName} brings skin-first bridal HD, airbrush, sangeet, party,
            editorial makeup, hair architecture, and draping across {STUDIO_CONFIG.city} —
            calibrated for flash photography and humid wedding schedules without mask-like layers.
          </p>

          <div className="hero-cta-row">
            <Link to="/booking" className="btn btn-primary">
              <span>Build a booking brief</span>
              <ArrowRight size={16} aria-hidden="true" />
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
              <dd>Studio &amp; on-location across {STUDIO_CONFIG.city} NCR</dd>
            </div>
            <div className="hero-spec-item">
              <dt>Studio Contact</dt>
              <dd>
                {STUDIO_CONFIG.phoneDisplay
                  ? STUDIO_CONFIG.phoneDisplay
                  : 'Phone & Instagram pending update'}
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero-stage-col">
          <AtelierStage3D selectedMood={selectedMood} onSelectMood={onSelectMood} />
        </div>
      </div>
    </section>
  );
}
