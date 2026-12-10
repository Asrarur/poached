import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import './Navbar.css';

const links = [
  { label: 'Projects', to: '/projects' },
  { label: 'Viz', to: '/viz' },
  { label: 'About', to: '/#about' },
  { label: 'News', to: '/#news' },
  { label: 'Contact', to: '/#contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setMenuOpen(false), [pathname]);

  // Transparent only over the home slideshow.
  const transparent = isHome && !scrolled && !menuOpen;

  return (
    <header className={`nav ${transparent ? 'nav--transparent' : 'nav--solid'}`}>
      <Link to="/" className="nav__brand" aria-label="Poached home">
        <Logo />
        <span className="nav__name">Poached</span>
      </Link>

      <nav className={`nav__links ${menuOpen ? 'is-open' : ''}`} aria-label="Main">
        {links.map((l) =>
          l.to.includes('#') ? (
            <Link key={l.label} to={l.to} onClick={() => setMenuOpen(false)}>
              {l.label}
            </Link>
          ) : (
            <NavLink key={l.label} to={l.to}>
              {l.label}
            </NavLink>
          )
        )}
      </nav>

      <div className="nav__end">
        <button
          className={`nav__burger ${menuOpen ? 'is-open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
