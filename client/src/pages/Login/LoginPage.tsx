import React from 'react';
import { LoginForm } from './LoginForm';
import './LoginPage.css';

export const LoginPage: React.FC = () => {
  return (
    <div className="login-page-container">
      <div className="login-form-area">
        <LoginForm />
      </div>
    </div>
  );
};
