import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logoImg from '../assets/logo.png';
import './Auth.css';

export default function Register() {
  const [form, setForm] = useState({ nom: '', email: '', motDePasse: '', ville: '' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.motDePasse.length < 6) { setError('Le mot de passe doit contenir au moins 6 caractères'); return; }
    setLoading(true);
    setError('');
    const result = await register(form);
    setLoading(false);
    if (result.success) navigate('/');
    else setError(result.message);
  };

  return (
    <div className="auth-page chess-pattern">
      <div className="auth-card card">
        <div className="auth-header">
          <div className="auth-icon">
            <img src={logoImg} alt="EchecsClub" className="auth-logo-img" />
          </div>
          <h1>Inscription</h1>
          <p>Rejoignez notre association d'échecs</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom complet</label>
            <input type="text" placeholder="Votre nom" value={form.nom}
              onChange={e => setForm({ ...form, nom: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="votre@email.com" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Ville</label>
            <input type="text" placeholder="Casablanca" value={form.ville}
              onChange={e => setForm({ ...form, ville: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Mot de passe</label>
            <input type="password" placeholder="Min. 6 caractères" value={form.motDePasse}
              onChange={e => setForm({ ...form, motDePasse: e.target.value })} required />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: 4 }}>
            {loading ? 'Création...' : 'Créer mon compte'}
          </button>
        </form>

        <p className="auth-footer">
          Déjà membre ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}
