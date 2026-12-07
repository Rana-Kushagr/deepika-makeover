import { Component, Suspense, lazy, useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { Eye, Box } from 'lucide-react';
import { FINISH_MOODS } from '../../data/makeupCatalog';
import type { FinishMood } from '../../data/makeupCatalog';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { AtelierCompactFallback } from './AtelierCompactFallback';
import './atelierStage.css';

const AtelierCompactCanvas = lazy(() =>
  import('./AtelierCompactCanvas').then((mod) => ({ default: mod.AtelierCompactCanvas })),
);

interface ErrorBoundaryProps {
  readonly fallback: ReactNode;
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

class StageErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface AtelierStage3DProps {
  readonly selectedMood: FinishMood;
  readonly onSelectMood: (mood: FinishMood) => void;
}

export function AtelierStage3D({ selectedMood, onSelectMood }: AtelierStage3DProps) {
  const reducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<'3d' | 'plate'>('3d');
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const handleWebGLError = useCallback(() => {
    setWebglUnavailable(true);
  }, []);

  const showInteractive3D = viewMode === '3d' && !webglUnavailable;

  return (
    <div className="atelier-stage">
      <div className="atelier-stage-toolbar">
        <div className="atelier-stage-caption">
          <span className="atelier-stage-kicker">Interactive Palette Study</span>
          <span className="atelier-stage-name">{selectedMood.name}</span>
        </div>

        <div className="atelier-view-toggle" role="group" aria-label="Stage view mode">
          <button
            type="button"
            className={`atelier-mode-btn ${showInteractive3D ? 'is-active' : ''}`}
            onClick={() => setViewMode('3d')}
            disabled={webglUnavailable}
            aria-pressed={showInteractive3D}
          >
            <Box size={15} aria-hidden="true" />
            <span>3D Stage</span>
          </button>
          <button
            type="button"
            className={`atelier-mode-btn ${!showInteractive3D ? 'is-active' : ''}`}
            onClick={() => setViewMode('plate')}
            aria-pressed={!showInteractive3D}
          >
            <Eye size={15} aria-hidden="true" />
            <span>Elevation</span>
          </button>
        </div>
      </div>

      <div className="atelier-viewport">
        {showInteractive3D ? (
          <StageErrorBoundary
            fallback={<AtelierCompactFallback mood={selectedMood} reasonLabel="Architectural 2D elevation" />}
          >
            <Suspense fallback={<AtelierCompactFallback mood={selectedMood} reasonLabel="Loading 3D studio lighting..." />}>
              <AtelierCompactCanvas
                mood={selectedMood}
                reducedMotion={reducedMotion}
                onWebGLError={handleWebGLError}
              />
            </Suspense>
          </StageErrorBoundary>
        ) : (
          <AtelierCompactFallback
            mood={selectedMood}
            reasonLabel={webglUnavailable ? 'WebGL unavailable — crisp architectural elevation shown' : undefined}
          />
        )}
      </div>

      <div className="atelier-controls">
        <div className="atelier-mood-list" role="group" aria-label="Select 3D pigment finish mood">
          {FINISH_MOODS.map((mood) => {
            const isSelected = mood.id === selectedMood.id;
            return (
              <button
                key={mood.id}
                type="button"
                className={`atelier-mood-btn ${isSelected ? 'is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => onSelectMood(mood)}
              >
                <span className="atelier-mood-swatches" aria-hidden="true">
                  {mood.panColors.slice(0, 3).map((hex) => (
                    <span
                      key={hex}
                      className="atelier-mood-dot"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
                <span>{mood.name}</span>
              </button>
            );
          })}
        </div>

        <div className="atelier-mood-readout">
          <p className="atelier-mood-subtitle">{selectedMood.subtitle}</p>
          <p className="atelier-mood-desc">{selectedMood.description}</p>
        </div>
      </div>
    </div>
  );
}
