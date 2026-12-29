import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Contrast } from 'lucide-react';
import { useAppMotion } from '../lib/AppContext.jsx';

const LINKS = [
  { to: '/', label: 'Collection' },
  { to: '/watchlist', label: 'Watchlist' },
  { to: '/search', label: 'Search' },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const { contrast, toggleContrast } = useAppMotion();
  const linksRef = useRef(null);
  const [indicator, setIndicator] = useState({ x: 0, w: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const container = linksRef.current;
      const active = container?.querySelector('[aria-current="page"]');
      if (!container || !active) {
        setIndicator({ x: 0, w: 0 });
        return;
      }
      const cr = container.getBoundingClientRect();
      const ar = active.getBoundingClientRect();
      setIndicator({ x: ar.left - cr.left, w: ar.width });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [pathname]);

  return (
    <header className='site-header'>
      <nav className='site-nav' aria-label='Main navigation'>
        <Link to='/' className='brand'>
          <span className='brand-stamp' aria-hidden='true'>ISSUE 01</span>
          <span>Anime List</span>
        </Link>

        <div className='nav-right'>
          <div className='nav-links' ref={linksRef}>
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className='nav-link'
                aria-current={pathname === link.to ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            <span
              className='nav-indicator'
              aria-hidden='true'
              style={{ width: `${indicator.w}px`, transform: `translateX(${indicator.x}px)` }}
            />
          </div>

          <button
            type='button'
            className='contrast-toggle'
            aria-pressed={contrast === 'high'}
            onClick={toggleContrast}
            title='Toggle high-contrast dark ink'
          >
            <Contrast className='size-4' aria-hidden='true' />
            <span>{contrast === 'high' ? 'High ink' : 'Ink'}</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
