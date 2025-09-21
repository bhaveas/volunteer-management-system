// src/components/pages/LandingPage.jsx
import React from 'react';

const LandingPage = ({ onGetStarted }) => (
  <div className="container-fluid vh-100 d-flex align-items-center justify-content-center custom-gradient">
    <div className="row text-center text-white fade-in">
      <div className="col-12">
        <h1 className="display-2 mb-4 fw-bold"><i className="fas fa-hands-helping me-3"></i>VolunteerHub</h1>
        <p className="lead fs-3 mb-5">Connecting Hearts, Creating Impact</p>
        <p className="fs-5 mb-5 opacity-75">Join our community of dedicated volunteers and make a difference</p>
        <button className="btn btn-light btn-lg px-5 py-3 rounded-pill shadow hover-lift" onClick={onGetStarted} style={{ fontSize: '1.2rem' }}>
          <i className="fas fa-rocket me-2"></i>Get Started
        </button>
      </div>
    </div>
  </div>
);
export default LandingPage;