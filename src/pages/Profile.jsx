import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const niveauColor = { Expert:'badge-gold', Avancé:'badge-blue', Intermédiaire:'badge-green', Débutant:'badge-red' };

export default function Profile() {
  const { user } = useAuth();
  const navigate  = useNavigate();
  const [membre, setMembre]   = useState(null);
  const [pwForm, setPwForm]   = useState({ current_password:'', new_password:'', new_password_confirmation:'' });
  const [pwMsg,  setPwMsg]    = useState(null);   // { type: 'success'|'error', text }
  const [pwLoading, setPwLoading] = useState(false);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    api.get('/me').then(data => setMembre(data.membre)).catch(() => {});
  }, [user, navigate]);

  const handlePwSubmit = async (e) => {
    e.preventDefault();
    if (pwForm.new_password !== pwForm.new_password_confirmation) {
      setPwMsg({ type:'error', text:'Les nouveaux mots de passe ne correspondent pas.' });
      return;
    }
    setPwLoading(true);
    setPwMsg(null);
    try {
      const res = await api.post('/change-password', pwForm);
      setPwMsg({ type:'success', text: res.message || 'Mot de passe modifié avec succès.' });
      setPwForm({ current_password:'', new_password:'', new_password_confirmation:'' });
    } catch (err) {
      setPwMsg({ type:'error', text: err?.message || 'Erreur lors du changement.' });
    } finally {
      setPwLoading(false);
    }
  };

  if (!user || !membre) return (
    <div className="page-container" style={{ textAlign:'center', paddingTop:80 }}>
      <p style={{ color:'var(--text-muted)' }}>Chargement...</p>
    </div>
  );

  const stats = [
    { label:'Score ELO', value: membre.elo,           icon:'⚡' },
    { label:'Niveau',    value: membre.niveau,         icon:'🎯' },
    { label:'Ville',     value: membre.ville || '—',   icon:'📍' },
  ];

  return (
    <div className="page-container animate-fade" style={{ maxWidth:760 }}>
      <div className="page-header">
        <h1>Mon Profil</h1>
        <p>Vos informations et statistiques</p>
      </div>

      {/* Profile card */}
      <div className="card" style={{ display:'flex', alignItems:'center', gap:24, flexWrap:'wrap', marginBottom:20 }}>
        <div className="avatar avatar-xl">{user.nom[0]}</div>
        <div style={{ flex:1 }}>
          <h2 style={{ fontSize:22, marginBottom:4 }}>{user.nom}</h2>
          <p style={{ color:'var(--text-secondary)', fontSize:14, marginBottom:6 }}>{user.email}</p>
          <span className={`badge ${niveauColor[membre.niveau]}`}>{membre.niveau}</span>
        </div>
        <div style={{ textAlign:'center', padding:'0 16px' }}>
          <div style={{ fontSize:40, fontWeight:800, color:'var(--gold)', lineHeight:1 }}>{membre.elo}</div>
          <div style={{ fontSize:12, color:'var(--text-muted)', marginTop:4, textTransform:'uppercase', letterSpacing:'0.5px' }}>ELO Rating</div>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16, marginBottom:20 }}>
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value" style={{ fontSize:20 }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Infos */}
      <div className="card" style={{ marginBottom:20 }}>
        <h3 style={{ marginBottom:16, fontSize:16 }}>ℹ️ Informations du compte</h3>
        <div style={{ display:'grid', gap:0 }}>
          {[
            { label:'Nom complet',   value: user.nom },
            { label:'Email',         value: user.email },
            { label:'Ville',         value: membre.ville || 'Non renseigné' },
            { label:'Membre depuis', value: membre.created_at ? new Date(membre.created_at).toLocaleDateString('fr-FR') : '—' },
          ].map((row, i) => (
            <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 0', borderBottom:'1px solid var(--border)' }}>
              <span style={{ fontSize:13, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'0.5px', fontWeight:600 }}>{row.label}</span>
              <span style={{ fontSize:14, color:'var(--text-primary)', fontWeight:500 }}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Changer mot de passe ── */}
      <div className="card">
        <h3 style={{ marginBottom:6, fontSize:16 }}>🔒 Changer le mot de passe</h3>
        <p style={{ fontSize:13, color:'var(--text-muted)', marginBottom:20 }}>
          Choisissez un mot de passe fort d'au moins 6 caractères.
        </p>

        {pwMsg && (
          <div className={`alert alert-${pwMsg.type === 'success' ? 'success' : 'error'}`} style={{ marginBottom:16 }}>
            {pwMsg.type === 'success' ? '✅' : '❌'} {pwMsg.text}
          </div>
        )}

        <form onSubmit={handlePwSubmit}>
          <div className="form-group">
            <label>Mot de passe actuel</label>
            <input
              type="password"
              placeholder="••••••••"
              value={pwForm.current_password}
              onChange={e => setPwForm({ ...pwForm, current_password: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Nouveau mot de passe</label>
            <input
              type="password"
              placeholder="Min. 6 caractères"
              value={pwForm.new_password}
              onChange={e => setPwForm({ ...pwForm, new_password: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Confirmer le nouveau mot de passe</label>
            <input
              type="password"
              placeholder="Répétez le mot de passe"
              value={pwForm.new_password_confirmation}
              onChange={e => setPwForm({ ...pwForm, new_password_confirmation: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={pwLoading}>
            {pwLoading ? 'Modification...' : '🔒 Modifier le mot de passe'}
          </button>
        </form>
      </div>

    </div>
  );
}
