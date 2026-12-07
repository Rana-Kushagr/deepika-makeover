import { useState } from 'react';
import { FINISH_MOODS, SKIN_UNDERTONES } from '../../data/makeupCatalog';
import type { FinishMood, UndertoneId } from '../../data/makeupCatalog';
import './UndertoneShadePreview.css';

interface UndertoneShadePreviewProps {
  readonly selectedMood: FinishMood;
  readonly onSelectMood: (mood: FinishMood) => void;
  readonly selectedUndertoneId?: UndertoneId;
  readonly onSelectUndertone?: (undertoneId: UndertoneId) => void;
}

export function UndertoneShadePreview({
  selectedMood,
  onSelectMood,
  selectedUndertoneId,
  onSelectUndertone,
}: UndertoneShadePreviewProps) {
  const [internalUndertoneId, setInternalUndertoneId] = useState<UndertoneId>('neutral-wheat');
  const activeUndertoneId = selectedUndertoneId ?? internalUndertoneId;

  const activeUndertone =
    SKIN_UNDERTONES.find((tone) => tone.id === activeUndertoneId) ?? SKIN_UNDERTONES[1]!;

  const handleUndertoneChange = (toneId: UndertoneId) => {
    setInternalUndertoneId(toneId);
    onSelectUndertone?.(toneId);
  };

  return (
    <div className="shade-preview-shell">
      <div className="shade-preview-header">
        <div>
          <p className="shade-preview-kicker">Interactive Shade &amp; Undertone Preview</p>
          <p className="shade-preview-title">
            {selectedMood.name} <span className="shade-sheen-tag">{selectedMood.sheenLevel}</span>
          </p>
        </div>
      </div>

      <div className="undertone-selector-bar">
        <span className="undertone-bar-label">Skin tone canvas</span>
        <div className="undertone-pill-group" role="group" aria-label="Choose skin undertone canvas">
          {SKIN_UNDERTONES.map((tone) => {
            const isSelected = tone.id === activeUndertone.id;
            return (
              <button
                key={tone.id}
                type="button"
                aria-pressed={isSelected}
                className={`undertone-pill ${isSelected ? 'is-selected' : ''}`}
                onClick={() => handleUndertoneChange(tone.id)}
              >
                <span
                  className="undertone-dot"
                  style={{ backgroundColor: tone.toneHex }}
                  aria-hidden="true"
                />
                <span>{tone.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="undertone-canvas"
        style={{
          background: `radial-gradient(circle at 24% 20%, ${activeUndertone.toneHex} 0%, ${activeUndertone.shadowHex} 100%)`,
          color: activeUndertone.textOnTone,
        }}
      >
        <div className="undertone-canvas-meta">
          <span className="canvas-tone-label">{activeUndertone.label} Undertone</span>
          <span className="canvas-lip-pill">
            <span
              className="canvas-lip-dot"
              style={{ backgroundColor: selectedMood.lipstickColor }}
              aria-hidden="true"
            />
            <span>Lip Shade Pair</span>
          </span>
        </div>

        <ul className="pigment-pan-grid" aria-label={`${selectedMood.name} pigment harmonies`}>
          {selectedMood.panColors.map((hex, index) => (
            <li key={selectedMood.panLabels[index]} className="pigment-pan-item">
              <span
                className="pigment-pan-bezel"
                style={{ borderColor: selectedMood.metalTint }}
                aria-hidden="true"
              >
                <span
                  className={`pigment-pan-dome sheen-${selectedMood.id}`}
                  style={{ backgroundColor: hex }}
                />
              </span>
              <span className="pigment-pan-label">{selectedMood.panLabels[index]}</span>
              <span className="pigment-pan-finish">{selectedMood.panFinishes[index]}</span>
            </li>
          ))}
        </ul>

        <p className="undertone-guidance">{activeUndertone.guidance}</p>
      </div>

      <div className="shade-mood-controls">
        <div className="shade-mood-grid" role="group" aria-label="Select look finish mood">
          {FINISH_MOODS.map((mood) => {
            const isSelected = mood.id === selectedMood.id;
            return (
              <button
                key={mood.id}
                type="button"
                aria-pressed={isSelected}
                className={`shade-mood-btn ${isSelected ? 'is-selected' : ''}`}
                onClick={() => onSelectMood(mood)}
              >
                <span className="shade-mood-dots" aria-hidden="true">
                  {mood.panColors.slice(0, 3).map((hex) => (
                    <span key={hex} className="shade-mood-dot" style={{ backgroundColor: hex }} />
                  ))}
                </span>
                <span className="shade-mood-name">{mood.name}</span>
              </button>
            );
          })}
        </div>

        <div className="shade-mood-readout">
          <p className="shade-mood-subtitle">{selectedMood.subtitle}</p>
          <p className="shade-mood-desc">{selectedMood.description}</p>
        </div>
      </div>
    </div>
  );
}
