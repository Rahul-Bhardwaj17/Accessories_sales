import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, User } from 'lucide-react';

const TopNavBar = ({ title }) => {
  const { user, logout } = useAuth();

  return (
    <div className="glass app-header">
      <div className="flex items-center gap-4">
        <h2>{title}</h2>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <div style={{ background: 'var(--glass-bg)', padding: '0.5rem', borderRadius: '50%' }}>
            <User size={20} color="var(--primary-color)" />
          </div>
          <div>
            <div style={{ fontWeight: '500' }}>{user.name}</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{user.role}</div>
          </div>
        </div>
        <button onClick={logout} className="btn" style={{ background: 'rgba(255, 255, 255, 0.1)', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
};

export default TopNavBar;
