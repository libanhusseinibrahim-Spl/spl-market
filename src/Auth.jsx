import React, { useState } from 'react';
import { supabase } from './supabase';

export default function Auth({ onClose }) {
  const [mode, setMode] = useState('register');
  const [role, setRole] = useState('buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (mode === 'register') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { role }
          }
        });

        if (error) throw error;
        setMessage('Check your email for verification.');
      } else {
        const { error } =
          await supabase.auth.signInWithPassword({
            email,
            password
          });

        if (error) throw error;
        onClose();
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: '#0009', zIndex: 9999,
      display: 'grid', placeItems: 'center'
    }}>
      <form onSubmit={handleSubmit} style={{
        background: 'white', color: '#172b36',
        padding: 24, borderRadius: 16,
        width: '85%', maxWidth: 380
      }}>
        <button type="button" onClick={onClose}>
          ✕ Close
        </button>

        <h2>{mode === 'register'
          ? 'Join SPL Market' : 'Log in'}</h2>

        {mode === 'register' && (
          <select value={role}
            onChange={e => setRole(e.target.value)}>
            <option value="buyer">Buyer</option>
            <option value="supplier">Supplier</option>
          </select>
        )}

        <p>Email</p>
        <input type="email" required value={email}
          onChange={e => setEmail(e.target.value)} />

        <p>Password</p>
        <input type="password" required minLength={8}
          value={password}
          onChange={e => setPassword(e.target.value)} />

        <p>
          <button disabled={loading} type="submit">
            {loading ? 'Please wait...' :
              mode === 'register' ? 'Register' : 'Log in'}
          </button>
        </p>

        <button type="button" onClick={() => {
          setMode(mode === 'register' ? 'login' : 'register');
          setMessage('');
        }}>
          {mode === 'register'
            ? 'Already have an account? Log in'
            : 'Create an account'}
        </button>

        <p>{message}</p>
      </form>
    </div>
  );
}
