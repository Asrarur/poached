import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__name">Poached</span>
      <nav className="footer__links">
        <Link to="/projects">Projects</Link>
        <Link to="/viz">Viz</Link>
        <Link to="/#about">About</Link>
        <Link to="/#news">News</Link>
        <Link to="/#contact">Contact</Link>
      </nav>
      <span className="footer__copy">© {new Date().getFullYear()} Poached. All rights reserved.</span>
    </footer>
  );
}
