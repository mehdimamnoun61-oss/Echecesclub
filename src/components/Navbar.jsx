import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logoImg from '../assets/logo.png';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/',           label: 'Accueil',    exact: true },
  { to: '/classement', label: 'Classement' },
  { to: '/tournois',   label: 'Tournois'   },
  { to: '/lecons',     label: 'Leçons'     },
  { to: '/membres',    label: 'Membres'    },
];

export default function Navbar() {
  const { user, logout }      = useAuth();
  const navigate              = useNavigate();
  const location              = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen,   setDropOpen]   = useState(false);
  const dropRef = useRef(null);

  const isActive = (to, exact) =>
    exact ? location.pathname === to : location.pathname.startsWith(to);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
    setDropOpen(false);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* ── Logo ── */}
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo-icon-wrap">
            <img src={logoImg} alt="EchecsClub logo" className="navbar-logo-img" />
          </span>
          <span className="navbar-logo-text">
            Échecs<strong>Club</strong>
          </span>
        </Link>

        {/* ── Center links ── */}
        <ul className="navbar-links">
          {NAV_LINKS.map(({ to, label, exact }) => (
            <li key={to}>
              <Link
                to={to}
                className={`nav-link ${isActive(to, exact) ? 'nav-link--active' : ''}`}
              >
                {label}
                <span className="nav-link-underline" />
              </Link>
            </li>
          ))}
        </ul>

        {/* ── Right: auth ── */}
        <div className="navbar-right">
          {user ? (
            <div className="user-area" ref={dropRef}>
              {/* Profile dropdown trigger */}
              <button
                className={`user-trigger ${dropOpen ? 'user-trigger--open' : ''}`}
                onClick={() => setDropOpen(o => !o)}
                aria-expanded={dropOpen}
                aria-haspopup="true"
              >
                <span className="user-avatar-badge">{user.nom[0].toUpperCase()}</span>
                <span className="user-trigger-name">{user.nom}</span>
                <svg className="chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {/* Dropdown */}
              <div className={`user-dropdown ${dropOpen ? 'user-dropdown--open' : ''}`}>
                <div className="dropdown-header">
                  <span className="user-avatar-badge user-avatar-badge--lg">{user.nom[0].toUpperCase()}</span>
                  <div>
                    <div className="dropdown-name">{user.nom}</div>
                    <div className="dropdown-role">{user.role === 'admin' ? 'Administrateur' : 'Joueur'}</div>
                  </div>
                </div>
                <div className="dropdown-divider" />
                <Link to="/profile" className="dropdown-item" onClick={() => setDropOpen(false)}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                  Mon profil
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="dropdown-item dropdown-item--admin" onClick={() => setDropOpen(false)}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                    Panel Admin
                  </Link>
                )}
                <div className="dropdown-divider" />
                <button className="dropdown-item dropdown-item--danger" onClick={handleLogout}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                  Déconnexion
                </button>
              </div>
            </div>
          ) : (
            <div className="auth-btns">
              <Link to="/login"    className="btn-nav-ghost">Connexion</Link>
              <Link to="/register" className="btn-nav-primary">S'inscrire</Link>
            </div>
          )}
        </div>

        {/* ── Burger ── */}
        <button
          className={`burger ${mobileOpen ? 'burger--open' : ''}`}
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* ── Mobile menu ── */}
      <div className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`}>
        <ul className="mobile-links">
          {NAV_LINKS.map(({ to, label, exact }) => (
            <li key={to}>
              <Link
                to={to}
                className={`mobile-link ${isActive(to, exact) ? 'mobile-link--active' : ''}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mobile-divider" />

        {user ? (
          <div className="mobile-user">
            <div className="mobile-user-info">
              <span className="user-avatar-badge">{user.nom[0].toUpperCase()}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: '#fff' }}>{user.nom}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user.role === 'admin' ? 'Administrateur' : 'Joueur'}</div>
              </div>
            </div>
            <Link to="/profile" className="mobile-link" onClick={() => setMobileOpen(false)}>👤 Mon profil</Link>
            {user.role === 'admin' && (
              <Link to="/admin" className="mobile-link mobile-link--admin" onClick={() => setMobileOpen(false)}>⚙️ Panel Admin</Link>
            )}
            <button className="mobile-logout" onClick={handleLogout}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              Déconnexion
            </button>
          </div>
        ) : (
          <div className="mobile-auth">
            <Link to="/login"    className="btn-nav-ghost"    onClick={() => setMobileOpen(false)}>Connexion</Link>
            <Link to="/register" className="btn-nav-primary"  onClick={() => setMobileOpen(false)}>S'inscrire</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
