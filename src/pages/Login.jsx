import { useState } from 'react';import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logoImg from '../assets/logo.png';
import './Auth.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', motDePasse: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await login(form.email, form.motDePasse);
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
          <h1>Connexion</h1>
          <p>Accédez à votre espace membre</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="votre@email.com" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Mot de passe</label>
            <input type="password" placeholder="••••••••" value={form.motDePasse}
              onChange={e => setForm({ ...form, motDePasse: e.target.value })} required />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: 4 }}>
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <div className="auth-hint">
          <p>Comptes de test :</p>
          <code>admin@echecs.ma / admin123</code><br />
          <code>youssef@echecs.ma / 123456</code>
        </div>
        <p className="auth-footer">
          Pas encore membre ? <Link to="/register">S'inscrire</Link>
        </p>
      </div>
    </div>
  );
}
