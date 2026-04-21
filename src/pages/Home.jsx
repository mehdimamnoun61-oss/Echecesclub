import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import logoImg from '../assets/logo.png';
import './Home.css';

const categorieIcon = { Ouverture:'♟', Tactique:'⚔️', Finale:'♔', Mat:'♚', Stratégie:'🧠' };
const niveauBadge   = { Débutant:'badge-green', Intermédiaire:'badge-blue', Avancé:'badge-gold' };
const statutColor   = { 'À venir':'badge-blue', 'En cours':'badge-green', 'Terminé':'badge-gray' };

/* ── Interactive chessboard hero ── */
function ChessHero({ children }) {
  const [lit, setLit] = useState(new Set());

  const handleEnter = useCallback((i) => {
    setLit(prev => new Set(prev).add(i));
  }, []);

  const handleLeave = useCallback((i) => {
    setLit(prev => {
      const next = new Set(prev);
      next.delete(i);
      return next;
    });
  }, []);

  return (
    <section className="hero-board-section">
      {/* 8×8 interactive grid as background */}
      <div className="hero-grid-bg" aria-hidden="true">
        {Array.from({ length: 64 }, (_, i) => {
          const row = Math.floor(i / 8);
          const col = i % 8;
          const isDark = (row + col) % 2 !== 0;
          return (
            <div
              key={i}
              className={`hg-cell ${isDark ? 'hg-dark' : 'hg-light'} ${lit.has(i) ? 'hg-lit' : ''}`}
              onMouseEnter={() => handleEnter(i)}
              onMouseLeave={() => handleLeave(i)}
            />
          );
        })}
      </div>

      {/* Overlay gradient so content stays readable */}
      <div className="hero-overlay" aria-hidden="true" />

      {/* Actual hero content on top */}
      <div className="hero-content-layer">
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  const [top3, setTop3]                       = useState([]);
  const [prochainTournoi, setProchainTournoi] = useState(null);
  const [lecons, setLecons]                   = useState([]);
  const [stats, setStats]                     = useState({ membres:0, tournois:0, lecons:0, topElo:'—' });

  useEffect(() => {
    api.get('/classement').then(data => {
      setTop3(data.slice(0, 3));
      setStats(s => ({ ...s, topElo: data[0]?.elo || '—' }));
    }).catch(() => {});
    api.get('/tournois').then(data => {
      setProchainTournoi(data.find(t => t.statut === 'À venir') || null);
      setStats(s => ({ ...s, tournois: data.length }));
    }).catch(() => {});
    api.get('/lecons').then(data => {
      setLecons(data.slice(0, 3));
      setStats(s => ({ ...s, lecons: data.length }));
    }).catch(() => {});
    api.get('/membres').then(data => setStats(s => ({ ...s, membres: data.length }))).catch(() => {});
  }, []);

  return (
    <div className="home">

      {/* ══════════════════════════════════════
          HERO — full-screen chessboard
      ══════════════════════════════════════ */}
      <ChessHero>
        <div className="hero-inner">

          {/* Left — glass card with text */}
          <div className="hero-glass">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Association d'Échecs
            </div>

            <h1 className="hero-title">
              Bienvenue sur<br />
              <span className="hero-title-accent">EchecsClub</span>
            </h1>

            <p className="hero-subtitle">
              Gérez vos tournois, suivez votre classement ELO
              et progressez avec nos leçons d'experts.
            </p>

            <div className="hero-btns">
              <Link to="/register" className="btn btn-primary btn-lg hero-btn-primary">
                Rejoindre le club
              </Link>
              <Link to="/tournois" className="btn btn-outline btn-lg">
                Voir les tournois
              </Link>
            </div>

            {/* Mini stats inside glass card */}
            <div className="hero-mini-stats">
              {[
                { value: stats.membres,  label: 'Membres'  },
                { value: stats.tournois, label: 'Tournois' },
                { value: stats.topElo,   label: 'Top ELO'  },
              ].map((s, i) => (
                <div key={i} className="hero-mini-stat">
                  <span className="hero-mini-val">{s.value}</span>
                  <span className="hero-mini-lbl">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating logo image */}
          <div className="hero-knight-wrap">
            <div className="hero-knight-glow" />
            <div className="hero-knight-float">
              <img src={logoImg} alt="EchecsClub" className="hero-logo-img" />
            </div>
          </div>

        </div>
      </ChessHero>

      {/* ══════════════════════════════════════
          STATS BAR
      ══════════════════════════════════════ */}
      <section className="stats-section">
        <div className="stats-grid">
          {[
            { icon:'👥', value: stats.membres,  label:'Membres actifs'      },
            { icon:'🏆', value: stats.tournois, label:'Tournois organisés'  },
            { icon:'📚', value: stats.lecons,   label:'Leçons disponibles'  },
            { icon:'⚡', value: stats.topElo,   label:'Meilleur ELO'        },
          ].map((s, i) => (
            <div key={i} className="stat-card card-hover">
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          TOP CLASSEMENT + PROCHAIN TOURNOI
      ══════════════════════════════════════ */}
      <section className="home-grid">
        <div className="card">
          <div className="section-header">
            <h2>🥇 Top Classement ELO</h2>
            <Link to="/classement">Voir tout →</Link>
          </div>
          <div className="top-players">
            {top3.length === 0
              ? <p style={{ color:'var(--text-muted)', fontSize:14 }}>Chargement...</p>
              : top3.map((m, i) => (
                <div key={m.id} className="top-player">
                  <div className="rank-badge">{['🥇','🥈','🥉'][i]}</div>
                  <div className="avatar avatar-md">{m.nom[0]}</div>
                  <div className="player-info">
                    <div className="player-name">{m.nom}</div>
                    <div className="player-city">📍 {m.ville || '—'}</div>
                  </div>
                  <div className="player-elo">{m.elo}</div>
                </div>
              ))
            }
          </div>
        </div>

        <div className="card">
          <div className="section-header">
            <h2>🏆 Prochain Tournoi</h2>
            <Link to="/tournois">Voir tout →</Link>
          </div>
          {prochainTournoi ? (
            <div className="tournament-preview">
              <span className={`badge ${statutColor[prochainTournoi.statut]}`} style={{ marginBottom:12 }}>
                {prochainTournoi.statut}
              </span>
              <h3>{prochainTournoi.nom}</h3>
              <p className="tournament-desc">{prochainTournoi.description}</p>
              <div className="tournament-meta">
                <span>📅 {prochainTournoi.date_debut} → {prochainTournoi.date_fin}</span>
                <span>📍 {prochainTournoi.lieu}</span>
                <span>👥 {prochainTournoi.nb_participants} / {prochainTournoi.max_participants}</span>
              </div>
              <div className="progress-bar" style={{ margin:'14px 0' }}>
                <div className="progress-fill" style={{ width:`${(prochainTournoi.nb_participants / prochainTournoi.max_participants) * 100}%` }} />
              </div>
              <Link to="/tournois" className="btn btn-primary btn-sm">Participer</Link>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🏆</div>
              <p>Aucun tournoi à venir.</p>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════
          DERNIÈRES LEÇONS
      ══════════════════════════════════════ */}
      <section className="home-lessons">
        <div className="section-header">
          <h2>📚 Dernières Leçons</h2>
          <Link to="/lecons">Voir tout →</Link>
        </div>
        <div className="lessons-grid">
          {(lecons.length > 0 ? lecons : [
            { id:1, titre:'Ouvertures',  contenu:'Maîtrisez les débuts de partie et contrôlez le centre.', niveau:'Débutant',      categorie:'Ouverture' },
            { id:2, titre:'Tactiques',   contenu:'Fourchettes, clouages, enfilades et combinaisons.',      niveau:'Intermédiaire', categorie:'Tactique'  },
            { id:3, titre:'Finales',     contenu:"Techniques de fin de partie pour convertir l'avantage.", niveau:'Avancé',        categorie:'Finale'    },
          ]).map(l => (
            <Link to="/lecons" key={l.id} className="lesson-card card">
              <div className="lesson-icon">{categorieIcon[l.categorie] || '📚'}</div>
              <h3>{l.titre}</h3>
              <p>{l.contenu.slice(0, 90)}{l.contenu.length > 90 ? '...' : ''}</p>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span className={`badge ${niveauBadge[l.niveau] || 'badge-blue'}`}>{l.niveau}</span>
                <span className="badge badge-gold">{l.categorie}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
