import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import AdminMembres from '../components/admin/AdminMembres';
import AdminTournois from '../components/admin/AdminTournois';
import AdminLecons from '../components/admin/AdminLecons';
import './Admin.css';

const tabs = [
  { id: 'membres', label: '👥 Membres' },
  { id: 'tournois', label: '🏆 Tournois' },
  { id: 'lecons', label: '📚 Leçons' },
];

export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('membres');

  if (!user || user.role !== 'admin') {
    return (
      <div className="page-container" style={{ textAlign: 'center', paddingTop: 80 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <h2>Accès refusé</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>Cette page est réservée aux administrateurs.</p>
        <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/login')}>Se connecter</button>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <div className="avatar avatar-md" style={{ flexShrink: 0 }}>⚙</div>
          <div>
            <div className="admin-sidebar-title">Administration</div>
            <div className="admin-sidebar-sub">{user.nom}</div>
          </div>
        </div>
        <nav className="admin-nav">
          {tabs.map(t => (
            <button key={t.id} className={`admin-nav-item ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => setActiveTab(t.id)}>{t.label}</button>
          ))}
        </nav>
      </aside>

      <main className="admin-main">
        {activeTab === 'membres' && <AdminMembres />}
        {activeTab === 'tournois' && <AdminTournois />}
        {activeTab === 'lecons' && <AdminLecons />}
      </main>
    </div>
  );
}
