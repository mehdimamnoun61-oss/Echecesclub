import { useState, useEffect } from 'react';
import { api } from '../../services/api';

export default function AdminTournois() {
  const [tournois, setTournois] = useState([]);
  const [membres, setMembres] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showMatchForm, setShowMatchForm] = useState(null);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({ nom: '', date_debut: '', date_fin: '', lieu: '', max_participants: 16, description: '', statut: 'À venir' });
  const [matchForm, setMatchForm] = useState({ joueur_blanc_id: '', joueur_noir_id: '', resultat: '1-0', ronde: 1, date_match: new Date().toISOString().slice(0, 10) });

  const load = () => {
    api.get('/tournois').then(setTournois).catch(console.error);
    api.get('/membres').then(setMembres).catch(console.error);
  };
  useEffect(() => { load(); }, []);

  const notify = (m) => { setMsg(m); setTimeout(() => setMsg(''), 3000); };

  const openAdd = () => { setForm({ nom: '', date_debut: '', date_fin: '', lieu: '', max_participants: 16, description: '', statut: 'À venir' }); setEditing(null); setShowForm(true); };
  const openEdit = (t) => { setForm({ nom: t.nom, date_debut: t.date_debut, date_fin: t.date_fin, lieu: t.lieu || '', max_participants: t.max_participants, description: t.description || '', statut: t.statut }); setEditing(t.id); setShowForm(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/tournois/${editing}`, form);
        notify('✅ Tournoi modifié.');
      } else {
        await api.post('/tournois', form);
        notify('✅ Tournoi créé.');
      }
      setShowForm(false);
      load();
    } catch (err) {
      notify('❌ ' + (err?.message || 'Erreur.'));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer ce tournoi ?')) return;
    await api.delete(`/tournois/${id}`);
    notify('🗑️ Tournoi supprimé.');
    load();
  };

  const handleAddMatch = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/tournois/${showMatchForm}/matchs`, matchForm);
      notify('✅ Match ajouté et ELO mis à jour.');
      setShowMatchForm(null);
    } catch (err) {
      notify('❌ ' + (err?.message || 'Erreur.'));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2>Gestion des Tournois</h2>
        <button className="btn btn-primary" onClick={openAdd}>+ Créer un tournoi</button>
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}

      {showForm && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16 }}>{editing ? 'Modifier le tournoi' : 'Nouveau tournoi'}</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Nom du tournoi</label>
                <input value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Date début</label>
                <input type="date" value={form.date_debut} onChange={e => setForm({ ...form, date_debut: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Date fin</label>
                <input type="date" value={form.date_fin} onChange={e => setForm({ ...form, date_fin: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Lieu</label>
                <input value={form.lieu} onChange={e => setForm({ ...form, lieu: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Max participants</label>
                <input type="number" value={form.max_participants} onChange={e => setForm({ ...form, max_participants: +e.target.value })} />
              </div>
              <div className="form-group">
                <label>Statut</label>
                <select value={form.statut} onChange={e => setForm({ ...form, statut: e.target.value })}>
                  {['À venir', 'En cours', 'Terminé'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Description</label>
                <textarea rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" className="btn btn-primary">{editing ? 'Modifier' : 'Créer'}</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Annuler</button>
            </div>
          </form>
        </div>
      )}

      {showMatchForm && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16 }}>Ajouter un match + Calcul ELO automatique</h3>
          <form onSubmit={handleAddMatch}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label>Joueur Blancs</label>
                <select value={matchForm.joueur_blanc_id} onChange={e => setMatchForm({ ...matchForm, joueur_blanc_id: e.target.value })} required>
                  <option value="">-- Choisir --</option>
                  {membres.map(m => <option key={m.id} value={m.id}>{m.nom} ({m.elo})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Joueur Noirs</label>
                <select value={matchForm.joueur_noir_id} onChange={e => setMatchForm({ ...matchForm, joueur_noir_id: e.target.value })} required>
                  <option value="">-- Choisir --</option>
                  {membres.map(m => <option key={m.id} value={m.id}>{m.nom} ({m.elo})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Résultat</label>
                <select value={matchForm.resultat} onChange={e => setMatchForm({ ...matchForm, resultat: e.target.value })}>
                  {['1-0', '0-1', '½-½'].map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Ronde</label>
                <input type="number" value={matchForm.ronde} onChange={e => setMatchForm({ ...matchForm, ronde: +e.target.value })} />
              </div>
              <div className="form-group">
                <label>Date du match</label>
                <input type="date" value={matchForm.date_match} onChange={e => setMatchForm({ ...matchForm, date_match: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" className="btn btn-primary">Enregistrer + Calculer ELO</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowMatchForm(null)}>Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr><th>Nom</th><th>Lieu</th><th>Dates</th><th>Statut</th><th>Participants</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {tournois.map(t => (
              <tr key={t.id}>
                <td style={{ fontWeight: 500 }}>{t.nom}</td>
                <td style={{ color: 'var(--text-muted)' }}>{t.lieu}</td>
                <td style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t.date_debut} → {t.date_fin}</td>
                <td>{t.statut}</td>
                <td>{t.nb_participants}/{t.max_participants}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-outline btn-sm" onClick={() => setShowMatchForm(t.id)}>+ Match</button>
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(t)}>✏️</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.id)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
