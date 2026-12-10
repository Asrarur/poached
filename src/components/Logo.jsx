// Placeholder logo mark. Replace with the real logo when available, e.g.:
//   import logo from '../assets/logo.svg';
//   export default function Logo() { return <img src={logo} alt="" className="logo" />; }
// It uses `currentColor`, so it turns white/black with the navbar.
export default function Logo() {
  return (
    <svg className="logo" width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
      <rect x="1" y="1" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 25V9h6a5 5 0 0 1 0 10h-6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
