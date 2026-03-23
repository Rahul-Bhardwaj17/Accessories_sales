import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, user } = useAuth();
  const navigate = useNavigate();

  // If already logged in
  if (user) {
    if (user.role === 'ADMIN') navigate('/admin');
    else navigate('/center');
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (success) {
      const loggedUser = JSON.parse(localStorage.getItem('user')); // We'll just rely on context, but need to get state somehow
      // Wait, context returns true. Let's just wait for next render where user is populated.
      // Actually Context sets state, we can navigate after state updates or redirect automatically via useEffect.
    } else {
      setError('Invalid username or password');
    }
  };

  // Listen to user changes
  React.useEffect(() => {
    if (user) {
      if (user.role === 'ADMIN') navigate('/admin');
      else navigate('/center');
    }
  }, [user, navigate]);

  return (
    <div className="flex justify-center items-center" style={{ minHeight: '80vh' }}>
      <div className="glass glass-card" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="flex flex-col items-center" style={{ marginBottom: '2rem' }}>
          <div style={{ background: 'var(--primary-color)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <LogIn size={32} color="white" />
          </div>
          <h2>Accessory Tracking</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Sign in to continue</p>
        </div>

        {error && <div style={{ color: 'var(--accent-danger)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Username</label>
            <input 
              type="text" 
              className="glass-input" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. admin or center1"
              required 
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
               type="password" 
               className="glass-input" 
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               placeholder="password"
               required 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Sign In
          </button>
        </form>

        <div style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
          <p>Mock Accounts:</p>
          <p>Admin: admin / password</p>
          <p>Center: center1 / password</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
