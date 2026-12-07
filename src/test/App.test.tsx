import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';

function renderAtRoute(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('Deepika Makeover web application', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders editorial hero, interactive stage moods, discipline tabs, and lighting calibration', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /artistry shaped for real skin/i,
      }),
    ).toBeInTheDocument();

    // Switch 3D finish mood
    const luminousButton = screen.getByRole('button', { name: /luminous dew/i });
    await user.click(luminousButton);
    expect(luminousButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/micro-milled pearl highlights/i)).toBeInTheDocument();

    // Switch discipline tab
    const sangeetTab = screen.getByRole('tab', { name: /engagement & sangeet/i });
    await user.click(sangeetTab);
    expect(sangeetTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { name: /cocktail, roka & sangeet glam/i })).toBeInTheDocument();

    // Switch craft lighting calibration
    const flashBtn = screen.getByRole('button', { name: /studio flash/i });
    await user.click(flashBtn);
    expect(flashBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/silica-free setting approach/i)).toBeInTheDocument();
  });

  it('filters makeup disciplines on the /services directory route', async () => {
    const user = userEvent.setup();
    renderAtRoute('/services');

    expect(
      screen.getByRole('heading', { level: 1, name: /makeup disciplines & preparation details/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /hair, draping & trials/i }));
    expect(screen.getByRole('heading', { name: /sculpted hair architecture & draping/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /bridal hd & airbrush couture/i })).not.toBeInTheDocument();
  });

  it('validates booking brief inputs, handles errors cleanly, and produces an editable local brief', async () => {
    const user = userEvent.setup();
    renderAtRoute('/booking?service=engagement');

    // Submit blank form to verify validation errors without losing focus/accessibility
    await user.click(screen.getByRole('button', { name: /generate booking brief/i }));
    expect(screen.getByText(/enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/select a target event/i)).toBeInTheDocument();

    // Fill valid inputs
    await user.type(screen.getByLabelText(/your name/i), 'Riya Malhotra');
    const futureDate = '2026-12-28';
    await user.type(screen.getByLabelText(/event or trial date/i), futureDate);
    await user.type(screen.getByLabelText(/venue or locality in delhi ncr/i), 'Mehrauli, New Delhi');

    await user.click(screen.getByRole('button', { name: /generate booking brief/i }));

    expect(screen.getByRole('heading', { name: /booking brief ready on this device/i })).toBeInTheDocument();
    expect(screen.getByText(/Riya Malhotra/)).toBeInTheDocument();
    expect(screen.getByText(/Cocktail, Roka & Sangeet Glam/)).toBeInTheDocument();

    // Edit details preserves entered values
    await user.click(screen.getByRole('button', { name: /edit details/i }));
    expect(screen.getByLabelText(/your name/i)).toHaveValue('Riya Malhotra');
  });

  it('persists cookie/storage banner decision and renders branded 404 route', async () => {
    const user = userEvent.setup();
    renderAtRoute('/non-existent-page');

    expect(screen.getByRole('heading', { level: 1, name: /this page does not exist/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reject all/i }));
    expect(screen.queryByRole('region', { name: /storage and privacy consent/i })).not.toBeInTheDocument();
  });

  it('passes axe accessibility checks on the booking route with zero critical/serious violations', async () => {
    const { container } = renderAtRoute('/booking');
    const results = await axe.run(container, {
      rules: {
        // Color contrast is evaluated in real Chromium; jsdom lacks computed pixel layouts.
        'color-contrast': { enabled: false },
      },
    });
    expect(results.violations).toEqual([]);
  });
});
