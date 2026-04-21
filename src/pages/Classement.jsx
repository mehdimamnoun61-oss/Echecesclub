import { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Classement.css';

const niveauColor = { 'Expert': 'badge-gold', 'Avancé': 'badge-blue', 'Intermédiaire': 'badge-green', 'Débutant': 'badge-red' };

export default function Classement() {
  const [membres, setMembres] = useState([]);
  const [search, setSearch] = useState('');
  const [filtre, setFiltre] = useState('Tous');

  useEffect(() => {
    api.get('/classement').then(setMembres).catch(console.error);
  }, []);

  const filtered = membres.filter(m =>
    m.nom.toLowerCase().includes(search.toLowerCase()) &&
    (filtre === 'Tous' || m.niveau === filtre)
  );

  const top3 = membres.slice(0, 3);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🏆 Classement ELO</h1>
        <p>Tableau des meilleurs joueurs de l'association</p>
      </div>

      {top3.length > 0 && (
        <div className="podium">
          {top3.map((m, i) => (
            <div key={m.id} className={`podium-item podium-${i + 1}`}>
              <div className="podium-avatar">{m.nom[0]}</div>
              <div className="podium-name">{m.nom}</div>
              <div className="podium-elo">{m.elo} ELO</div>
              <div className="podium-rank">{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</div>
            </div>
          ))}
        </div>
      )}

      <div className="filters card">
        <input type="text" placeholder="🔍 Rechercher un joueur..." value={search}
          onChange={e => setSearch(e.target.value)} style={{ maxWidth: 280 }} />
        <div className="filter-btns">
          {['Tous', 'Expert', 'Avancé', 'Intermédiaire', 'Débutant'].map(n => (
            <button key={n} className={`btn btn-sm ${filtre === n ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFiltre(n)}>{n}</button>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr><th>#</th><th>Joueur</th><th>Ville</th><th>Niveau</th><th>ELO</th><th>Membre depuis</th></tr>
          </thead>
          <tbody>
            {filtered.map((m, i) => (
              <tr key={m.id}>
                <td>
                  {i < 3
                    ? <span style={{ fontSize:18 }}>{['🥇','🥈','🥉'][i]}</span>
                    : <span className="rank-other">{i + 1}</span>}
                </td>
                <td>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <div className="avatar avatar-sm">{m.nom[0]}</div>
                    <span style={{ fontWeight:600 }}>{m.nom}</span>
                  </div>
                </td>
                <td style={{ color:'var(--text-secondary)' }}>{m.ville}</td>
                <td><span className={`badge ${niveauColor[m.niveau]}`}>{m.niveau}</span></td>
                <td><strong style={{ color:'var(--gold)', fontSize:16 }}>{m.elo}</strong></td>
                <td style={{ color:'var(--text-muted)', fontSize:13 }}>{m.dateInscription}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>Aucun joueur trouvé.</div>
        )}
      </div>
    </div>
  );
}
