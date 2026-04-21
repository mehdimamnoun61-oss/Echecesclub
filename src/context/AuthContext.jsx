import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restaurer la session au chargement
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.get('/me')
        .then(data => setUser({ ...data, nom: data.name }))
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, motDePasse) => {
    try {
      const data = await api.post('/login', { email, password: motDePasse });
      localStorage.setItem('token', data.token);
      // Normaliser : API retourne "name", le front utilise "nom"
      setUser({ ...data.user, nom: data.user.name });
      return { success: true };
    } catch (err) {
      return { success: false, message: err?.errors?.email?.[0] || 'Erreur de connexion.' };
    }
  };

  const logout = async () => {
    try { await api.post('/logout'); } catch (_) {}
    localStorage.removeItem('token');
    setUser(null);
  };

  const register = async (data) => {
    try {
      const res = await api.post('/register', {
        name: data.nom, email: data.email,
        password: data.motDePasse, ville: data.ville,
      });
      localStorage.setItem('token', res.token);
      setUser({ ...res.user, nom: res.user.name });
      return { success: true };
    } catch (err) {
      // Laravel retourne { errors: { field: ['msg'] } } ou { message: '...' }
      let msg = 'Erreur lors de l\'inscription.';
      if (err?.errors) {
        msg = Object.values(err.errors).flat()[0];
      } else if (err?.message) {
        msg = err.message;
      }
      return { success: false, message: msg };
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
