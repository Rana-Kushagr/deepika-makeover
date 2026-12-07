import { PROCESS_STEPS } from '../../data/makeupCatalog';
import './ProcessSection.css';

export function ProcessSection() {
  return (
    <section className="section-band band-ivory" aria-labelledby="process-heading">
      <div className="container">
        <div className="process-header">
          <p className="eyebrow">Booking &amp; Preparation Flow</p>
          <h2 id="process-heading">From first brief to event-day touch-up kit</h2>
        </div>

        <ol className="process-timeline">
          {PROCESS_STEPS.map((item) => (
            <li key={item.stepNumber} className="process-step">
              <div className="process-step-meta">
                <span className="process-step-num tabular-nums">{item.stepNumber}</span>
                <span className="process-step-timing">{item.timingNote}</span>
              </div>
              <div className="process-step-body">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
