import { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Lecons.css';

const niveauColor = { 'Débutant': 'badge-green', 'Intermédiaire': 'badge-blue', 'Avancé': 'badge-gold' };
const categorieIcon = { 'Ouverture': '♟', 'Tactique': '⚔️', 'Finale': '♔', 'Mat': '♚', 'Stratégie': '🧠' };

export default function Lecons() {
  const [lecons, setLecons] = useState([]);
  const [selected, setSelected] = useState(null);
  const [filtre, setFiltre] = useState('Tous');

  useEffect(() => {
    api.get('/lecons').then(setLecons).catch(console.error);
  }, []);

  const filtered = lecons.filter(l => filtre === 'Tous' || l.niveau === filtre);

  if (selected) {
    return (
      <div className="page-container">
        <button className="btn btn-outline btn-sm" onClick={() => setSelected(null)} style={{ marginBottom: 24 }}>
          ← Retour aux leçons
        </button>
        <div className="card lecon-detail">
          <div className="lecon-detail-header">
            <div className="lecon-icon-big">{categorieIcon[selected.categorie] || '📚'}</div>
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <span className={`badge ${niveauColor[selected.niveau]}`}>{selected.niveau}</span>
                <span className="badge badge-gold">{selected.categorie}</span>
              </div>
              <h1 style={{ fontSize: 24 }}>{selected.titre}</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 6 }}>
                Par {selected.auteur} · {selected.dateCreation}
              </p>
            </div>
          </div>
          <div className="lecon-content">
            {selected.contenu.split('\n').map((line, i) => {
              if (line.startsWith('**') && line.endsWith('**')) return <h3 key={i}>{line.replace(/\*\*/g, '')}</h3>;
              if (line.startsWith('- ')) return <li key={i}>{line.slice(2)}</li>;
              if (line.match(/^\d+\./)) return <li key={i}>{line.replace(/^\d+\.\s/, '')}</li>;
              if (line.trim() === '') return <br key={i} />;
              return <p key={i}>{line}</p>;
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>📚 Leçons d'Échecs</h1>
        <p>Améliorez votre jeu avec nos cours par niveau</p>
      </div>

      <div className="filters card" style={{ marginBottom: 24 }}>
        <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Filtrer par niveau :</span>
        <div className="filter-btns">
          {['Tous', 'Débutant', 'Intermédiaire', 'Avancé'].map(n => (
            <button key={n} className={`btn btn-sm ${filtre === n ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFiltre(n)}>{n}</button>
          ))}
        </div>
      </div>

      <div className="lecons-grid">
        {filtered.map(l => (
          <div key={l.id} className="lecon-card card" onClick={() => setSelected(l)}>
            <div className="lecon-card-top">
              <span className="lecon-icon">{categorieIcon[l.categorie] || '📚'}</span>
              <span className={`badge ${niveauColor[l.niveau]}`}>{l.niveau}</span>
            </div>
            <h3>{l.titre}</h3>
            <p>{l.contenu.slice(0, 100)}...</p>
            <div className="lecon-footer">
              <span className="badge badge-gold">{l.categorie}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{l.dateCreation}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
