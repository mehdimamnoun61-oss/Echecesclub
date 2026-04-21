import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Tournois.css';

const statutColor = { 'À venir': 'badge-blue', 'En cours': 'badge-green', 'Terminé': 'badge-red' };

export default function Tournois() {
  const { user } = useAuth();
  const [tournois, setTournois] = useState([]);
  const [selected, setSelected] = useState(null);
  const [matchs, setMatchs] = useState([]);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.get('/tournois').then(setTournois).catch(console.error);
  }, []);

  const openTournoi = async (t) => {
    setSelected(t);
    const m = await api.get(`/tournois/${t.id}/matchs`).catch(() => []);
    setMatchs(m);
  };

  const participer = async (t) => {
    if (!user) { setMsg('Connectez-vous pour participer.'); return; }
    try {
      await api.post(`/tournois/${t.id}/participer`);
      setMsg(`✅ Inscription confirmée pour "${t.nom}" !`);
      const updated = await api.get('/tournois');
      setTournois(updated);
    } catch (err) {
      setMsg(err?.message || 'Erreur lors de l\'inscription.');
    }
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>🏆 Tournois</h1>
        <p>Participez aux tournois et suivez les résultats</p>
      </div>

      {msg && <div className={`alert ${msg.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}

      {selected ? (
        <div>
          <button className="btn btn-outline btn-sm" onClick={() => setSelected(null)} style={{ marginBottom: 20 }}>
            ← Retour aux tournois
          </button>
          <div className="card" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <h2>{selected.nom}</h2>
                <p style={{ color: 'var(--text-muted)', marginTop: 6 }}>{selected.description}</p>
                <div className="tournament-details">
                  <span>📅 {selected.date_debut} → {selected.date_fin}</span>
                  <span>📍 {selected.lieu}</span>
                  <span>👥 {selected.nb_participants}/{selected.max_participants}</span>
                </div>
              </div>
              <div>
                <span className={`badge ${statutColor[selected.statut]}`} style={{ fontSize: 14, padding: '4px 14px' }}>{selected.statut}</span>
                {selected.statut === 'À venir' && (
                  <button className="btn btn-primary btn-sm" style={{ marginLeft: 10 }} onClick={() => participer(selected)}>
                    Participer
                  </button>
                )}
              </div>
            </div>
          </div>

          <h3 style={{ marginBottom: 16 }}>Matchs</h3>
          {matchs.length > 0 ? (
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <table>
                <thead>
                  <tr><th>Ronde</th><th>Blancs</th><th>Résultat</th><th>Noirs</th><th>Date</th></tr>
                </thead>
                <tbody>
                  {matchs.map(m => (
                    <tr key={m.id}>
                      <td style={{ color: 'var(--text-muted)' }}>R{m.ronde}</td>
                      <td style={{ fontWeight: 500 }}>{m.joueurBlanc}</td>
                      <td><span className="badge badge-gold">{m.resultat}</span></td>
                      <td style={{ fontWeight: 500 }}>{m.joueurNoir}</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{m.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p style={{ color: 'var(--text-muted)' }}>Aucun match enregistré.</p>}
        </div>
      ) : (
        <div className="tournois-grid">
          {tournois.map(t => (
            <div key={t.id} className="tournoi-card card">
              <div className="tournoi-header">
                <span className={`badge ${statutColor[t.statut]}`}>{t.statut}</span>
                <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>📍 {t.lieu}</span>
              </div>
              <h3>{t.nom}</h3>
              <p>{t.description}</p>
              <div className="tournoi-meta">
                <span>📅 {t.date_debut}</span>
                <span>👥 {t.nb_participants}/{t.max_participants}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(t.nb_participants / t.max_participants) * 100}%` }}></div>
              </div>
              <div className="tournoi-actions">
                <button className="btn btn-outline btn-sm" onClick={() => openTournoi(t)}>Voir détails</button>
                {t.statut === 'À venir' && (
                  <button className="btn btn-primary btn-sm" onClick={() => participer(t)}>Participer</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
