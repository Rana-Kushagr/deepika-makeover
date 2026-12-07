import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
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

  it('renders undertone preview, studio standards strip, editorial copy, and interactive tabs', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /artistry shaped for real skin/i,
      }),
    ).toBeInTheDocument();

    expect(screen.queryByRole('link', { name: /^standards$/i })).not.toBeInTheDocument();

    // Studio Standards hairline strip
    expect(screen.getByText('Freshly Sanitized Brushes Per Client')).toBeInTheDocument();
    expect(screen.getByText('Dermatologist-Tested Pro Kits')).toBeInTheDocument();
    expect(screen.getByText('On-Venue Travel Across Delhi NCR')).toBeInTheDocument();

    // 2D SVG Makeup Vanity & Undertone Preview interactions (no WebGL badge or raw hex)
    expect(screen.queryByText(/webgl unavailable/i)).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: /interactive 2d makeup vanity/i })).toBeInTheDocument();
    const richCaramelBtn = screen.getByRole('button', { name: /rich caramel/i });
    await user.click(richCaramelBtn);
    expect(richCaramelBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/Rich Caramel skin tones glow with deep rosewood-crimson/i)).toBeInTheDocument();
    expect(screen.queryByText(/#[0-9a-f]{3,6}/i)).not.toBeInTheDocument();

    const luminousButton = screen.getByRole('button', { name: /luminous dew/i });
    await user.click(luminousButton);
    expect(luminousButton).toHaveAttribute('aria-pressed', 'true');

    // Beauty-editorial copy verification
    expect(screen.getByText('Makeup Finish & Texture')).toBeInTheDocument();
    expect(screen.getByText('All-Day Longevity')).toBeInTheDocument();

    // Switch discipline tab & chair calculator update
    const sangeetTab = screen.getByRole('tab', { name: /engagement & sangeet/i });
    await user.click(sangeetTab);
    expect(sangeetTab).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('heading', { name: /cocktail, roka & sangeet glam/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /increase family or party looks/i }));
    expect(screen.getByText('4 hr 15 min')).toBeInTheDocument();
  });

  it('calculates prep dates, persists checklist in localStorage, and resets cleanly', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    const dateInput = screen.getByLabelText(/your event or shoot date/i);
    await user.type(dateInput, '2027-02-20');

    expect(screen.getByText('4 Weeks Out')).toBeInTheDocument();
    expect(screen.getByText('Event Morning')).toBeInTheDocument();

    const firstStep = screen.getByLabelText(/barrier hydration & shade trial alignment/i);
    await user.click(firstStep);
    expect(screen.getByText(/1 of 4 prep windows checked/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reset planner/i }));
    expect(screen.queryByText('4 Weeks Out')).not.toBeInTheDocument();
  });

  it('filters makeup disciplines on the /services directory route', async () => {
    const user = userEvent.setup();
    renderAtRoute('/services');

    expect(
      screen.getByRole('heading', { level: 1, name: /makeup disciplines & preparation details/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /hair, draping & trials/i }));
    expect(
      screen.getByRole('heading', { name: /sculpted hair architecture & draping/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: /bridal hd & airbrush couture/i }),
    ).not.toBeInTheDocument();
  });

  it('validates Plan Your Look inputs, previews message, and copies to clipboard', async () => {
    const user = userEvent.setup();
    const writeTextSpy = vi
      .spyOn(navigator.clipboard, 'writeText')
      .mockResolvedValue(undefined);
    renderAtRoute('/booking?service=engagement');

    await user.click(screen.getByRole('button', { name: /preview look plan message/i }));
    expect(screen.getByText(/enter your name/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/your name/i), 'Riya Malhotra');
    await user.type(screen.getByLabelText(/event or trial date/i), '2027-01-28');
    await user.type(screen.getByLabelText(/venue or locality in delhi ncr/i), 'Mehrauli, New Delhi');

    expect(screen.getByRole('option', { name: 'Bridal Velvet — Evening' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Warm Indoor Ballroom' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /preview look plan message/i }));

    expect(
      screen.getByRole('heading', { name: /formatted message preview ready/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/live preview of formatted look plan message/i)).toHaveTextContent(
      'Riya Malhotra',
    );

    await user.click(screen.getByRole('button', { name: /copy message/i }));
    expect(writeTextSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/message copied to your clipboard/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /edit details/i }));
    expect(screen.getByLabelText(/your name/i)).toHaveValue('Riya Malhotra');
  });

  it('removes fixed privacy bar overlay and renders branded 404 route', () => {
    renderAtRoute('/non-existent-page');
    expect(
      screen.getByRole('heading', { level: 1, name: /this page does not exist/i }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /reject all/i })).not.toBeInTheDocument();
  });

  it('passes axe accessibility checks on the booking route with zero critical/serious violations', async () => {
    const { container } = renderAtRoute('/booking');
    const results = await axe.run(container, {
      rules: {
        'color-contrast': { enabled: false },
      },
    });
    expect(results.violations).toEqual([]);
  });
});
