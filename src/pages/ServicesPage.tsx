import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MAKEUP_DISCIPLINES } from '../data/makeupCatalog';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { AtelierArrowIcon, AtelierCheckIcon } from '../components/icons/AtelierIcons';
import './ServicesPage.css';

type FilterGroup = 'all' | 'wedding' | 'occasion' | 'craft';

const FILTER_OPTIONS: readonly { readonly id: FilterGroup; readonly label: string }[] = [
  { id: 'all', label: 'All disciplines' },
  { id: 'wedding', label: 'Bridal & Wedding' },
  { id: 'occasion', label: 'Party & Editorial' },
  { id: 'craft', label: 'Hair, Draping & Trials' },
];

export function ServicesPage() {
  useDocumentMeta({
    title: 'Makeup Services Directory — Deepika Makeover Delhi',
    description:
      'Complete makeup discipline catalog for Deepika Makeover in Delhi: Bridal HD, Airbrush, Sangeet, Party, Editorial, Hair & Draping, and Pre-Bridal Trials.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const rawFilter = searchParams.get('group') as FilterGroup | null;
  const activeFilter: FilterGroup =
    rawFilter && FILTER_OPTIONS.some((o) => o.id === rawFilter) ? rawFilter : 'all';

  const filteredDisciplines = useMemo(() => {
    if (activeFilter === 'all') {
      return MAKEUP_DISCIPLINES;
    }
    if (activeFilter === 'wedding') {
      return MAKEUP_DISCIPLINES.filter((d) => d.id === 'bridal' || d.id === 'engagement');
    }
    if (activeFilter === 'occasion') {
      return MAKEUP_DISCIPLINES.filter((d) => d.id === 'party' || d.id === 'editorial');
    }
    return MAKEUP_DISCIPLINES.filter((d) => d.id === 'hair-draping' || d.id === 'trials-prep');
  }, [activeFilter]);

  const handleFilterChange = (group: FilterGroup) => {
    if (group === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ group });
    }
  };

  return (
    <section className="section-band" aria-labelledby="services-page-heading">
      <div className="container">
        <div className="services-page-head">
          <p className="eyebrow">Complete Directory</p>
          <h1 id="services-page-heading">Makeup disciplines &amp; preparation details</h1>
          <p className="services-page-lead prose">
            Every makeup discipline at Deepika Makeover in Delhi NCR, organized with exact prep
            protocols, realistic timing windows, and signature finish palettes.
          </p>

          <div className="services-filter-bar" role="group" aria-label="Filter makeup services">
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = opt.id === activeFilter;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  className={`filter-pill-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => handleFilterChange(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="services-directory-list">
          {filteredDisciplines.map((item) => (
            <article key={item.id} className="service-dossier">
              <div className="service-dossier-main">
                <div className="service-dossier-title-row">
                  <span
                    className="dossier-color-bar"
                    style={{ backgroundColor: item.accentHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="eyebrow">{item.label}</p>
                    <h2>{item.title}</h2>
                  </div>
                </div>

                <p className="dossier-summary prose">{item.summary}</p>

                <div className="dossier-details-two">
                  <div>
                    <h3>Makeup Finish &amp; Texture</h3>
                    <p>{item.finishArchitecture}</p>
                  </div>
                  <div>
                    <h3>Skin Prep Protocol</h3>
                    <p>{item.skinPrepProtocol}</p>
                  </div>
                </div>

                <ul className="dossier-deliverables">
                  {item.deliverables.map((deliv) => (
                    <li key={deliv}>
                      <AtelierCheckIcon size={15} className="deliverable-icon" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="service-dossier-side">
                <dl className="dossier-specs">
                  <div>
                    <dt>Session Window</dt>
                    <dd className="tabular-nums">{item.sessionWindow}</dd>
                  </div>
                  <div>
                    <dt>Trial Policy</dt>
                    <dd>{item.trialPolicy}</dd>
                  </div>
                  <div>
                    <dt>Travel Scope</dt>
                    <dd>{item.travelScope}</dd>
                  </div>
                  <div>
                    <dt>Touch-Up Kit</dt>
                    <dd>{item.touchUpIncluded}</dd>
                  </div>
                </dl>

                <Link to={`/booking?service=${item.id}`} className="btn btn-primary dossier-cta">
                  <span>Plan Your Look</span>
                  <AtelierArrowIcon size={16} />
                </Link>
              </aside>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
