import { useState, useEffect } from 'react';
import { api } from '../../services/api';

export default function AdminMembres() {
  const [membres, setMembres] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ nom: '', email: '', ville: '', niveau: 'Débutant', elo: 1200, password: '123456' });
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');

  const load = () => api.get('/membres').then(setMembres).catch(console.error);
  useEffect(() => { load(); }, []);

  const notify = (m) => { setMsg(m); setTimeout(() => setMsg(''), 3000); };

  const openAdd = () => { setForm({ nom: '', email: '', ville: '', niveau: 'Débutant', elo: 1200, password: '123456' }); setEditing(null); setShowForm(true); };
  const openEdit = (m) => { setForm({ nom: m.nom, email: m.email, ville: m.ville || '', niveau: m.niveau, elo: m.elo, password: '' }); setEditing(m.id); setShowForm(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/membres/${editing}`, { nom: form.nom, ville: form.ville, niveau: form.niveau, elo: form.elo });
        notify('✅ Membre modifié.');
      } else {
        await api.post('/membres', form);
        notify('✅ Membre ajouté.');
      }
      setShowForm(false);
      load();
    } catch (err) {
      notify('❌ ' + (err?.message || 'Erreur.'));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer ce membre ?')) return;
    await api.delete(`/membres/${id}`);
    notify('🗑️ Membre supprimé.');
    load();
  };

  const filtered = membres.filter(m => m.nom.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2>Gestion des Membres</h2>
        <button className="btn btn-primary" onClick={openAdd}>+ Ajouter un membre</button>
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}

      {showForm && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16 }}>{editing ? 'Modifier le membre' : 'Nouveau membre'}</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label>Nom complet</label>
                <input value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} required />
              </div>
              {!editing && (
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                </div>
              )}
              <div className="form-group">
                <label>Ville</label>
                <input value={form.ville} onChange={e => setForm({ ...form, ville: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Niveau</label>
                <select value={form.niveau} onChange={e => setForm({ ...form, niveau: e.target.value })}>
                  {['Débutant', 'Intermédiaire', 'Avancé', 'Expert'].map(n => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>ELO</label>
                <input type="number" value={form.elo} onChange={e => setForm({ ...form, elo: +e.target.value })} />
              </div>
              {!editing && (
                <div className="form-group">
                  <label>Mot de passe</label>
                  <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button type="submit" className="btn btn-primary">{editing ? 'Modifier' : 'Ajouter'}</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="card" style={{ marginBottom: 16, padding: '12px 16px' }}>
        <input placeholder="🔍 Rechercher un membre..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr><th>Nom</th><th>Email</th><th>Ville</th><th>Niveau</th><th>ELO</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(m => (
              <tr key={m.id}>
                <td style={{ fontWeight: 500 }}>{m.nom}</td>
                <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{m.email}</td>
                <td style={{ color: 'var(--text-muted)' }}>{m.ville}</td>
                <td>{m.niveau}</td>
                <td style={{ color: 'var(--accent)', fontWeight: 700 }}>{m.elo}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(m)}>✏️</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(m.id)}>🗑️</button>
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
