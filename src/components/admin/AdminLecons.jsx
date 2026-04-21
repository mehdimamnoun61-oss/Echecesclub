import { useState, useEffect } from 'react';
import { api } from '../../services/api';

export default function AdminLecons() {
  const [lecons, setLecons] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({ titre: '', niveau: 'Débutant', categorie: 'Ouverture', contenu: '' });

  const load = () => api.get('/lecons').then(setLecons).catch(console.error);
  useEffect(() => { load(); }, []);

  const notify = (m) => { setMsg(m); setTimeout(() => setMsg(''), 3000); };

  const openAdd = () => { setForm({ titre: '', niveau: 'Débutant', categorie: 'Ouverture', contenu: '' }); setEditing(null); setShowForm(true); };
  const openEdit = (l) => { setForm({ titre: l.titre, niveau: l.niveau, categorie: l.categorie, contenu: l.contenu }); setEditing(l.id); setShowForm(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/lecons/${editing}`, form);
        notify('✅ Leçon modifiée.');
      } else {
        await api.post('/lecons', form);
        notify('✅ Leçon ajoutée.');
      }
      setShowForm(false);
      load();
    } catch (err) {
      notify('❌ ' + (err?.message || 'Erreur.'));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cette leçon ?')) return;
    await api.delete(`/lecons/${id}`);
    notify('🗑️ Leçon supprimée.');
    load();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2>Gestion des Leçons</h2>
        <button className="btn btn-primary" onClick={openAdd}>+ Ajouter une leçon</button>
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}

      {showForm && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 16 }}>{editing ? 'Modifier la leçon' : 'Nouvelle leçon'}</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Titre</label>
                <input value={form.titre} onChange={e => setForm({ ...form, titre: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Niveau</label>
                <select value={form.niveau} onChange={e => setForm({ ...form, niveau: e.target.value })}>
                  {['Débutant', 'Intermédiaire', 'Avancé'].map(n => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Catégorie</label>
                <select value={form.categorie} onChange={e => setForm({ ...form, categorie: e.target.value })}>
                  {['Ouverture', 'Tactique', 'Finale', 'Mat', 'Stratégie'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Contenu</label>
                <textarea rows={6} value={form.contenu} onChange={e => setForm({ ...form, contenu: e.target.value })} required />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" className="btn btn-primary">{editing ? 'Modifier' : 'Ajouter'}</button>
              <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr><th>Titre</th><th>Niveau</th><th>Catégorie</th><th>Date</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {lecons.map(l => (
              <tr key={l.id}>
                <td style={{ fontWeight: 500 }}>{l.titre}</td>
                <td>{l.niveau}</td>
                <td>{l.categorie}</td>
                <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{l.dateCreation}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(l)}>✏️</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(l.id)}>🗑️</button>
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
