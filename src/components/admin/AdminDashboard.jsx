// src/components/admin/AdminDashboard.jsx
import React from 'react';
import { useAppContext } from '../../contexts/AppContext';

const AdminDashboard = () => {
  const { tasks, users, events } = useAppContext();
  const stats = {
    totalVolunteers: users.filter(u => u.role === 'Volunteer').length,
    totalCoordinators: users.filter(u => u.role === 'Coordinator').length,
    openTasks: tasks.filter(t => t.status === 'Open').length,
    inProgressTasks: tasks.filter(t => t.status === 'In Progress').length,
    completedTasks: tasks.filter(t => t.status === 'Completed').length,
    upcomingEvents: events.filter(e => new Date(e.date) > new Date()).length,
    overdueTasks: tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'Completed').length,
  };
  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="py-4 fade-in">
      <h1 className="display-6 fw-bold mb-0"><i className="fas fa-tachometer-alt me-2"></i>Admin Dashboard</h1>
      <p className="text-muted">Overview of volunteer activities and system metrics</p>
      
      <div className="row g-4 my-4">
        <div className="col-md-6 col-lg-3"><div className="card border-0 shadow-sm hover-lift"><div className="card-body text-center custom-gradient rounded"><i className="fas fa-users fa-3x mb-3"></i><h3 className="fw-bold">{stats.totalVolunteers}</h3><p className="mb-0">Total Volunteers</p></div></div></div>
        <div className="col-md-6 col-lg-3"><div className="card border-0 shadow-sm hover-lift"><div className="card-body text-center custom-gradient-secondary rounded"><i className="fas fa-folder-open fa-3x mb-3"></i><h3 className="fw-bold">{stats.openTasks}</h3><p className="mb-0">Open Tasks</p></div></div></div>
        <div className="col-md-6 col-lg-3"><div className="card border-0 shadow-sm hover-lift"><div className="card-body text-center custom-gradient-success rounded"><i className="fas fa-calendar-check fa-3x mb-3"></i><h3 className="fw-bold">{stats.upcomingEvents}</h3><p className="mb-0">Upcoming Events</p></div></div></div>
        <div className="col-md-6 col-lg-3"><div className="card border-0 shadow-sm hover-lift"><div className="card-body text-center bg-danger text-white rounded"><i className="fas fa-exclamation-triangle fa-3x mb-3"></i><h3 className="fw-bold">{stats.overdueTasks}</h3><p className="mb-0">Overdue Tasks</p></div></div></div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card shadow-sm h-100"><div className="card-header bg-white border-0"><h5 className="mb-0"><i className="fas fa-list me-2"></i>Recent Tasks</h5></div><div className="card-body">
            {recentTasks.map(task => (
              <div key={task.id} className="d-flex align-items-center mb-3 p-2 border-bottom">
                <div className="flex-grow-1">
                  <h6 className="mb-1">{task.title}</h6>
                  <small className="text-muted">Due: {new Date(task.dueDate).toLocaleDateString()}</small>
                </div>
                <span className={`badge priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
                <span className={`badge ms-2 status-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span>
              </div>
            ))}
          </div></div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm mb-4"><div className="card-header bg-white border-0"><h5 className="mb-0"><i className="fas fa-chart-pie me-2"></i>Task Distribution</h5></div><div className="card-body">
              <div className="mb-3"><div className="d-flex justify-content-between mb-1"><span>Open</span><span>{stats.openTasks}</span></div><div className="progress"><div className="progress-bar bg-warning" style={{ width: `${(stats.openTasks / tasks.length) * 100}%` }}></div></div></div>
              <div className="mb-3"><div className="d-flex justify-content-between mb-1"><span>In Progress</span><span>{stats.inProgressTasks}</span></div><div className="progress"><div className="progress-bar bg-info" style={{ width: `${(stats.inProgressTasks / tasks.length) * 100}%` }}></div></div></div>
              <div className="mb-3"><div className="d-flex justify-content-between mb-1"><span>Completed</span><span>{stats.completedTasks}</span></div><div className="progress"><div className="progress-bar bg-success" style={{ width: `${(stats.completedTasks / tasks.length) * 100}%` }}></div></div></div>
          </div></div>
          <div className="card shadow-sm"><div className="card-header bg-white border-0"><h5 className="mb-0"><i className="fas fa-users-cog me-2"></i>Team Overview</h5></div><div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-2"><span>Volunteers</span><span className="badge bg-primary">{stats.totalVolunteers}</span></div>
              <div className="d-flex justify-content-between align-items-center mb-2"><span>Coordinators</span><span className="badge bg-success">{stats.totalCoordinators}</span></div>
              <div className="d-flex justify-content-between align-items-center"><span>Active Users</span><span className="badge bg-info">{users.filter(u => u.status === 'Active').length}</span></div>
          </div></div>
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;