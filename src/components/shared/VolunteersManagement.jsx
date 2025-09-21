// src/components/shared/VolunteersManagement.jsx
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';

const VolunteersManagement = () => {
  const { users, tasks } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const allTeamMembers = users.filter(u => u.role !== 'Admin');
  const [filteredTeam, setFilteredTeam] = useState(allTeamMembers);

  useEffect(() => {
    setFilteredTeam(
      allTeamMembers.filter(v => 
        v.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        v.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm, users]);

  const getCompletedTasks = (volunteerId) => tasks.filter(t => t.assignedTo === volunteerId && t.status === 'Completed').length;
  const getActiveTasks = (volunteerId) => tasks.filter(t => t.assignedTo === volunteerId && t.status === 'In Progress').length;
  
  return (
    <div className="py-4 fade-in">
      <h1 className="display-6 fw-bold mb-0"><i className="fas fa-users me-2"></i>Team Management</h1>
      <p className="text-muted">Manage volunteer and coordinator information</p>

      <div className="row my-4">
        <div className="col-md-7"><div className="card shadow-sm"><div className="card-body">
          <label htmlFor="searchVolunteers" className="form-label">Search Team Members:</label>
          <input type="text" id="searchVolunteers" className="form-control" placeholder="Search by name or email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div></div></div>
        <div className="col-md-5"><div className="card shadow-sm"><div className="card-body text-center">
          <h4 className="text-primary">{allTeamMembers.length}</h4>
          <p className="mb-0 text-muted">Total Team Members</p>
        </div></div></div>
      </div>

      <div className="row g-4">
        {filteredTeam.map(user => (
          <div key={user.id} className="col-lg-6">
            <div className="card shadow-sm hover-lift h-100">
              <div className="card-body"><div className="row align-items-center">
                <div className="col-auto"><div className={`${user.role === 'Coordinator' ? 'bg-success' : 'bg-primary'} text-white rounded-circle d-flex align-items-center justify-content-center`} style={{ width: '60px', height: '60px' }}><i className="fas fa-user fa-2x"></i></div></div>
                <div className="col">
                  <h5 className="mb-1">{user.name} <span className={`badge ${user.role === 'Coordinator' ? 'bg-success-subtle text-success-emphasis' : 'bg-primary-subtle text-primary-emphasis'}`}>{user.role}</span></h5>
                  <p className="text-muted mb-1">{user.email}</p>
                  <p className="text-muted small mb-0">{user.phone}</p>
                </div>
                <div className="col-auto text-end">
                  <div className="mb-2"><span className="badge bg-success">{getCompletedTasks(user.id)} Completed</span></div>
                  <div><span className="badge bg-warning text-dark">{getActiveTasks(user.id)} Active</span></div>
                </div>
              </div><hr/>
              <div className="row text-center">
                  <div className="col-6"><small className="text-muted">Joined</small><div className="fw-bold">{new Date(user.joinDate).toLocaleDateString()}</div></div>
                  <div className="col-6"><small className="text-muted">Total Completed</small><div className="fw-bold">{user.tasksCompleted}</div></div>
              </div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default VolunteersManagement;