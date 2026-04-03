import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import type { Role } from '../../model';

export const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeRole, setActiveRole] = useState<'patient' | 'medical'>('patient');
  const [rememberMe, setRememberMe] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const { login, error: authError, isLoading, clearError } = useAuth();
  const navigate = useNavigate();

  const MEDICAL_ROLES: Role[] = ['doctor', 'admin', 'receptionist'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    try {
      const user = await login(email, password);
      
      // Role validation based on active tab
      if (activeRole === 'patient' && user.role !== 'patient') {
        setLocalError('This account is registered for medical staff. Please use Medical Access.');
        return;
      }
      
      if (activeRole === 'medical' && user.role === 'patient') {
        setLocalError('This account is registered as a patient. Please use Patient Access.');
        return;
      }

      // Redirect based on role
      if (user.role === 'patient') {
        navigate('/patient/dashboard');
      } else if (user.role === 'doctor') {
        navigate('/doctor/dashboard');
      } else if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (user.role === 'receptionist') {
        navigate('/admin/dashboard'); // Or /receptionist/dashboard if exists
      }
    } catch (err) {
      // Auth Error handled by context
    }
  };

  const handleRoleChange = (role: 'patient' | 'medical') => {
    setActiveRole(role);
    setLocalError(null);
    clearError();
  };

  const displayError = localError || authError;

  return (
    <div className="login-card">
      <div className="login-header">
        <h2>Welcome back</h2>
        <p>Enter your details to access your account</p>
      </div>

      <div className="role-selector">
        <button 
          className={`role-tab ${activeRole === 'patient' ? 'active' : ''}`}
          onClick={() => handleRoleChange('patient')}
        >
          Patient Access
        </button>
        <button 
          className={`role-tab ${activeRole === 'medical' ? 'active' : ''}`}
          onClick={() => handleRoleChange('medical')}
        >
          Medical Access
        </button>
      </div>

      {displayError && (
        <div className="error-alert">
          <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{displayError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div className="form-input-container">
            <svg className="input-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
            </svg>
            <input 
              type="email" 
              className="form-input" 
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="form-input-container">
            <svg className="input-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <input 
              type="password" 
              className="form-input" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-footer">
          <label className="remember-me">
            <input 
              type="checkbox" 
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember me
          </label>
          <a href="/forgot-password" title="Feature coming soon" className="forgot-password">Forgot password?</a>
        </div>

        <button 
          type="submit" 
          className="login-button"
          disabled={isLoading}
        >
          {isLoading ? 'Signing in...' : 'Sign In'}
        </button>

        {activeRole === 'patient' && (
          <div className="register-prompt">
            Don't have an account? <a href="/register" className="register-link">Create an account</a>
          </div>
        )}
      </form>
    </div>
  );
};
