// src/components/volunteer/Profile.jsx
import React, { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';

const Profile = () => {
  const { currentUser, tasks, updateUser, addNotification } = useAppContext();
  const [formData, setFormData] = useState({ name: currentUser.name, phone: currentUser.phone, email: currentUser.email });
  const completedTasks = tasks.filter(t => t.assignedTo === currentUser.id && t.status === 'Completed').length;

  const getBadges = () => {
    const badges = [];
    if (completedTasks >= 1) badges.push({ icon: '🎉', title: 'First Task', description: 'Completed your first task' });
    if (completedTasks >= 5) badges.push({ icon: '🏅', title: 'Task Champion', description: 'Completed 5 tasks' });
    if (completedTasks >= 10) badges.push({ icon: '🌟', title: 'Super Volunteer', description: 'Completed 10 tasks' });
    return badges;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser({ ...currentUser, ...formData });
    addNotification({ type: 'success', message: 'Profile updated successfully!', autoClose: true });
  };

  return (
    <div className="py-4 fade-in">
      <h1 className="display-6 fw-bold mb-0"><i className="fas fa-user me-2"></i>My Profile</h1>
      <p className="text-muted">Manage your personal information and view achievements</p>

      <div className="row g-4 mt-2">
        <div className="col-lg-4">
          <div className="card shadow-sm mb-4"><div className="card-body text-center">
            <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '100px', height: '100px' }}><i className="fas fa-user fa-3x"></i></div>
            <h4 className="fw-bold">{currentUser.name}</h4>
            <p className="text-muted">{currentUser.email}</p>
            <div className="row text-center mt-4">
              <div className="col-6"><h5 className="text-primary">{completedTasks}</h5><small className="text-muted">Tasks Completed</small></div>
              <div className="col-6"><h5 className="text-success">{getBadges().length}</h5><small className="text-muted">Badges Earned</small></div>
            </div>
          </div></div>
          <div className="card shadow-sm"><div className="card-header bg-white"><h5 className="mb-0"><i className="fas fa-trophy me-2"></i>Achievements</h5></div><div className="card-body">
            {getBadges().length === 0 ? (<div className="text-center py-3"><i className="fas fa-medal fa-2x text-muted mb-2"></i><p className="text-muted small">Complete tasks to earn badges!</p></div>) : (
              getBadges().map((badge, index) => (<div key={index} className="d-flex align-items-center p-2 rounded achievement-badge mb-2">
                <div className="fs-3 me-3">{badge.icon}</div>
                <div><h6 className="mb-1">{badge.title}</h6><small>{badge.description}</small></div>
              </div>))
            )}
          </div></div>
        </div>
        <div className="col-lg-8">
          <div className="card shadow-sm h-100"><div className="card-header bg-white"><h5 className="mb-0"><i className="fas fa-edit me-2"></i>Update Profile</h5></div><div className="card-body">
            <form onSubmit={handleSubmit}><div className="row g-3">
              <div className="col-md-6"><label htmlFor="name" className="form-label">Full Name</label><input type="text" className="form-control" id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required /></div>
              <div className="col-md-6"><label htmlFor="email" className="form-label">Email</label><input type="email" className="form-control" id="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required /></div>
              <div className="col-md-6"><label htmlFor="phone" className="form-label">Phone</label><input type="tel" className="form-control" id="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} /></div>
              <div className="col-md-6"><label className="form-label">Member Since</label><input type="text" className="form-control" value={new Date(currentUser.joinDate).toLocaleDateString()} readOnly /></div>
              <div className="col-12"><button type="submit" className="btn btn-primary"><i className="fas fa-save me-2"></i>Update Profile</button></div>
            </div></form>
          </div></div>
        </div>
      </div>
    </div>
  );
};
export default Profile;