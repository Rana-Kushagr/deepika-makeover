import { Link } from 'react-router-dom';
import { MAKEUP_DISCIPLINES } from '../../data/makeupCatalog';
import './ServicesMatrix.css';

export function ServicesMatrix() {
  return (
    <section className="section-band band-silk" aria-labelledby="matrix-heading">
      <div className="container">
        <div className="matrix-header">
          <p className="eyebrow">At-a-Glance Comparison</p>
          <h2 id="matrix-heading">Session timings, trials &amp; scope table</h2>
          <p className="matrix-subtitle prose">
            Compare session durations and travel scope side by side before planning your look.
            Pricing is confirmed strictly by scope during consultation.
          </p>
        </div>

        <p className="matrix-scroll-hint">Swipe horizontally to inspect all service columns.</p>
        <div className="matrix-scroll-region" tabIndex={0} aria-label="Makeup service comparison table">
          <table className="services-table">
            <thead>
              <tr>
                <th scope="col">Discipline</th>
                <th scope="col" className="col-window">
                  Session window
                </th>
                <th scope="col">Trial policy</th>
                <th scope="col">Delhi NCR travel</th>
                <th scope="col">Touch-up support</th>
                <th scope="col" className="col-action">
                  Select
                </th>
              </tr>
            </thead>
            <tbody>
              {MAKEUP_DISCIPLINES.map((item) => (
                <tr key={item.id}>
                  <th scope="row" className="row-discipline">
                    <span className="row-discipline-label">{item.label}</span>
                    <span className="row-discipline-title">{item.title}</span>
                  </th>
                  <td className="tabular-nums col-window">{item.sessionWindow}</td>
                  <td>{item.trialPolicy}</td>
                  <td>{item.travelScope}</td>
                  <td>{item.touchUpIncluded}</td>
                  <td className="col-action">
                    <Link to={`/booking?service=${item.id}`} className="table-action-link">
                      Select
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
