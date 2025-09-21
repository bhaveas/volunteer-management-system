// src/components/shared/Reports.jsx
import React from 'react';
import { useAppContext } from '../../contexts/AppContext';

const Reports = () => {
  const { tasks, users, auditLog } = useAppContext();
  const volunteers = users.filter(u => u.role !== 'Admin');
  const taskAnalytics = {
    open: tasks.filter(t => t.status === 'Open').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    overdue: tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'Completed').length
  };
  const volunteerAnalytics = volunteers.map(v => ({
    name: v.name,
    role: v.role,
    tasksCompleted: tasks.filter(t => t.assignedTo === v.id && t.status === 'Completed').length,
    activeTasks: tasks.filter(t => t.assignedTo === v.id && t.status === 'In Progress').length
  })).sort((a, b) => b.tasksCompleted - a.tasksCompleted);

  return (
    <div className="py-4 fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="display-6 fw-bold mb-0"><i className="fas fa-chart-bar me-2"></i>Reports & Analytics</h1>
          <p className="text-muted">Detailed insights into volunteer activities</p>
        </div>
        <button className="btn btn-success" onClick={() => alert('Exporting data...')}>
          <i className="fas fa-download me-2"></i>Export CSV
        </button>
      </div>
      
      <div className="row g-4 mb-4">
        <div className="col-lg-6"><div className="card shadow-sm h-100"><div className="card-header bg-white"><h5 className="mb-0"><i className="fas fa-tasks me-2"></i>Task Analytics</h5></div><div className="card-body"><table className="table table-borderless"><tbody>
            <tr><td><i className="fas fa-folder-open text-warning me-2"></i>Open Tasks</td><td><span className="badge bg-warning text-dark">{taskAnalytics.open}</span></td></tr>
            <tr><td><i className="fas fa-clock text-info me-2"></i>In Progress</td><td><span className="badge bg-info">{taskAnalytics.inProgress}</span></td></tr>
            <tr><td><i className="fas fa-check-circle text-success me-2"></i>Completed</td><td><span className="badge bg-success">{taskAnalytics.completed}</span></td></tr>
            <tr><td><i className="fas fa-exclamation-triangle text-danger me-2"></i>Overdue</td><td><span className="badge bg-danger">{taskAnalytics.overdue}</span></td></tr>
        </tbody></table></div></div></div>
        <div className="col-lg-6"><div className="card shadow-sm h-100"><div className="card-header bg-white"><h5 className="mb-0"><i className="fas fa-users me-2"></i>Team Performance</h5></div><div className="card-body"><div className="table-responsive" style={{maxHeight: '200px'}}><table className="table table-sm table-striped"><thead><tr><th>Member</th><th>Role</th><th>Completed</th><th>Active</th></tr></thead><tbody>
          {volunteerAnalytics.map((v, i) => (
            <tr key={i}><td>{v.name}</td><td><span className={`badge ${v.role === 'Coordinator' ? 'bg-success-subtle text-success-emphasis' : 'bg-primary-subtle text-primary-emphasis'}`}>{v.role}</span></td><td><span className="badge bg-success">{v.tasksCompleted}</span></td><td><span className="badge bg-warning text-dark">{v.activeTasks}</span></td></tr>
          ))}
        </tbody></table></div></div></div></div>
      </div>
      
      <div className="card shadow-sm"><div className="card-header bg-white"><h5 className="mb-0"><i className="fas fa-history me-2"></i>Recent Activity Log</h5></div><div className="card-body"><div className="table-responsive" style={{maxHeight: '400px'}}><table className="table table-hover">
        <thead className="table-dark"><tr><th>Time</th><th>User</th><th>Action</th></tr></thead>
        <tbody>{auditLog.map(log => (
            <tr key={log.id}>
                <td><small className="text-muted">{new Date(log.timestamp).toLocaleString()}</small></td>
                <td><span className="fw-medium">{log.user}</span></td>
                <td>{log.action}</td>
            </tr>
        ))}</tbody>
      </table></div></div></div>
    </div>
  );
};
export default Reports;