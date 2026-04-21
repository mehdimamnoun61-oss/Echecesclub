import { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Membres.css';

const niveauColor = { 'Expert': 'badge-gold', 'Avancé': 'badge-blue', 'Intermédiaire': 'badge-green', 'Débutant': 'badge-red' };

export default function Membres() {
  const [membres, setMembres] = useState([]);
  const [search, setSearch] = useState('');
  const [filtre, setFiltre] = useState('Tous');

  useEffect(() => {
    api.get('/membres').then(setMembres).catch(console.error);
  }, []);

  const filtered = membres.filter(m =>
    (m.nom.toLowerCase().includes(search.toLowerCase()) || (m.ville || '').toLowerCase().includes(search.toLowerCase())) &&
    (filtre === 'Tous' || m.niveau === filtre)
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>👥 Membres</h1>
        <p>Liste des membres de l'association</p>
      </div>

      <div className="filters card" style={{ marginBottom: 24 }}>
        <input type="text" placeholder="🔍 Rechercher par nom ou ville..." value={search}
          onChange={e => setSearch(e.target.value)} style={{ maxWidth: 300 }} />
        <div className="filter-btns">
          {['Tous', 'Expert', 'Avancé', 'Intermédiaire', 'Débutant'].map(n => (
            <button key={n} className={`btn btn-sm ${filtre === n ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFiltre(n)}>{n}</button>
          ))}
        </div>
      </div>

      <div className="membres-grid">
        {filtered.map(m => (
          <div key={m.id} className="membre-card card card-hover">
            <div className="avatar avatar-lg">{m.nom[0]}</div>
            <h3>{m.nom}</h3>
            <p className="membre-ville">📍 {m.ville || 'Non renseigné'}</p>
            <div className="membre-stats">
              <div className="membre-stat">
                <span className="stat-val">{m.elo}</span>
                <span className="stat-lbl">ELO</span>
              </div>
              <div className="membre-stat">
                <span className={`badge ${niveauColor[m.niveau]}`}>{m.niveau}</span>
              </div>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
              Membre depuis {m.dateInscription}
            </p>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>Aucun membre trouvé.</div>
      )}
    </div>
  );
}
