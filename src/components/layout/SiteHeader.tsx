import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { STUDIO_CONFIG } from '../../config/studio';
import { AtelierCloseIcon, AtelierMenuIcon } from '../icons/AtelierIcons';
import './SiteHeader.css';

export function SiteHeader() {
  const location = useLocation();
  const routeKey = `${location.pathname}${location.search}`;
  const [menuState, setMenuState] = useState<{ isOpen: boolean; routeKey: string }>({
    isOpen: false,
    routeKey,
  });
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const isMobileMenuOpen = menuState.isOpen && menuState.routeKey === routeKey;

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuState({ isOpen: false, routeKey });
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen, routeKey]);

  const closeMenu = () => setMenuState({ isOpen: false, routeKey });
  const toggleMenu = () =>
    setMenuState((prev) => ({
      isOpen: !(prev.isOpen && prev.routeKey === routeKey),
      routeKey,
    }));

  const handlePrepLinkClick = () => {
    closeMenu();
    if (location.pathname === '/') {
      const target = document.getElementById('prep-planner');
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="container site-header-inner">
        <Link to="/" className="brand-mark">
          <span className="brand-monogram" aria-hidden="true">
            DM
          </span>
          <span className="brand-text-group">
            <span className="brand-title">{STUDIO_CONFIG.brandName}</span>
            <span className="brand-location">{STUDIO_CONFIG.city} · Makeup Atelier</span>
          </span>
          <span className="sr-only"> — Home</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Atelier
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Services
          </NavLink>
          <Link
            to="/#prep-planner"
            onClick={handlePrepLinkClick}
            className={`nav-link ${location.pathname === '/' && location.hash === '#prep-planner' ? 'is-active' : ''}`}
          >
            Prep Planner
          </Link>
        </nav>

        <div className="header-actions">
          <Link to="/booking" className="btn btn-primary header-cta">
            Plan Your Look
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={toggleMenu}
          >
            {isMobileMenuOpen ? <AtelierCloseIcon size={20} /> : <AtelierMenuIcon size={20} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <nav id="mobile-nav-drawer" className="mobile-nav-drawer" aria-label="Mobile navigation">
          <div className="container mobile-nav-inner">
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'is-active' : ''}`}
            >
              Atelier Home
            </NavLink>
            <NavLink
              to="/services"
              onClick={closeMenu}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'is-active' : ''}`}
            >
              All Makeup Services
            </NavLink>
            <Link
              to="/#prep-planner"
              onClick={handlePrepLinkClick}
              className={`mobile-nav-link ${location.pathname === '/' && location.hash === '#prep-planner' ? 'is-active' : ''}`}
            >
              Prep Planner
            </Link>
            <NavLink
              to="/booking"
              onClick={closeMenu}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'is-active' : ''}`}
            >
              Plan Your Look
            </NavLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
