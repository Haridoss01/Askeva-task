import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [focusedInput, setFocusedInput] = useState('');

  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleFormSubmit = (event) => {
    event.preventDefault();

    if (email === '' || password === '') {
      setErrorMessage('Please enter both email and password!');
      return;
    }

    loginUser(email);
    navigate('/dashboard');
  };

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    padding: '20px',
    boxSizing: 'border-box'
  };

  const cardStyle = {
    width: '100%',
    maxWidth: '380px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '36px 32px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)'
  };

  const getInputStyle = (fieldName) => ({
    width: '100%',
    padding: '10px 14px',
    marginTop: '6px',
    borderRadius: '8px',
    border: focusedInput === fieldName ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
    outline: 'none',
    fontSize: '14px',
    color: '#1e293b',
    backgroundColor: '#ffffff',
    boxSizing: 'border-box',
    transition: 'all 0.2s ease',
    boxShadow: focusedInput === fieldName ? '0 0 0 3px rgba(37, 99, 235, 0.15)' : 'none'
  });

  const buttonStyle = {
    width: '100%',
    padding: '12px',
    marginTop: '8px',
    backgroundColor: isHovered ? '#1d4ed8' : '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: isHovered ? '0 4px 12px rgba(37, 99, 235, 0.3)' : '0 2px 4px rgba(37, 99, 235, 0.1)'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h2 style={{ margin: '0 0 6px 0', fontSize: '22px', fontWeight: '700', color: '#0f172a' }}>
            Employee Portal
          </h2>
          <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>
            Sign in to access your account
          </p>
        </div>

        {errorMessage !== '' && (
          <div style={{
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#dc2626',
            padding: '10px 12px',
            borderRadius: '8px',
            fontSize: '13px',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleFormSubmit}>
          <div style={{ marginBottom: '18px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', display: 'block' }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@company.com"
              style={getInputStyle('email')}
              value={email}
              onFocus={() => setFocusedInput('email')}
              onBlur={() => setFocusedInput('')}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569', display: 'block' }}>
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              style={getInputStyle('password')}
              value={password}
              onFocus={() => setFocusedInput('password')}
              onBlur={() => setFocusedInput('')}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            style={buttonStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}