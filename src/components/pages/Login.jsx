// src/components/pages/Login.jsx
import React, { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { handleLogin } = useAppContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      handleLogin(email, password);
      setLoading(false);
    }, 500);
  };

  const fillDemoCredentials = (role) => {
    if (role === 'admin') setEmail('admin@volunteer.com');
    else if (role === 'coordinator') setEmail('jane.smith@volunteer.com');
    else setEmail('john.doe@volunteer.com');
    setPassword('password123');
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center custom-gradient">
      <div className="row w-100 justify-content-center fade-in">
        <div className="col-md-5 col-lg-4">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <i className="fas fa-user-circle fa-4x text-primary mb-3"></i>
                <h2 className="fw-bold">Welcome Back</h2>
                <p className="text-muted">Sign in to your account</p>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-floating mb-3">
                  <input type="email" className="form-control" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Email"/>
                  <label htmlFor="email">Email</label>
                </div>
                <div className="form-floating mb-4">
                  <input type="password" className="form-control" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Password"/>
                  <label htmlFor="password">Password</label>
                </div>
                <button type="submit" className="btn btn-primary btn-lg w-100 rounded-pill mb-3" disabled={loading}>
                  {loading ? ( <><span className="spinner-border spinner-border-sm me-2"></span>Signing in...</> ) : ( <><i className="fas fa-sign-in-alt me-2"></i>Sign In</> )}
                </button>
              </form>
              <hr />
              <div className="text-center">
                <p className="small text-muted mb-2">Demo Accounts:</p>
                <div className="d-grid gap-2">
                  <button className="btn btn-outline-primary btn-sm" onClick={() => fillDemoCredentials('admin')}>Admin Demo</button>
                  <button className="btn btn-outline-success btn-sm" onClick={() => fillDemoCredentials('coordinator')}>Coordinator Demo</button>
                  <button className="btn btn-outline-secondary btn-sm" onClick={() => fillDemoCredentials('volunteer')}>Volunteer Demo</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Login;