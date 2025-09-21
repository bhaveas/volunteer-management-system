// src/components/volunteer/VolunteerDashboard.jsx
import React from 'react';
import { useAppContext } from '../../contexts/AppContext';

const VolunteerDashboard = () => {
  const { currentUser, tasks, updateTask } = useAppContext();
  const myTasks = tasks.filter(task => task.assignedTo === currentUser.id);
  const availableTasks = tasks.filter(task => task.status === 'Open');
  const isOverdue = (dueDate) => new Date(dueDate) < new Date() && !'Completed';

  const handleAssignTask = (taskId) => {
    updateTask(taskId, { assignedTo: currentUser.id, status: 'In Progress' });
  };
  const handleCompleteTask = (taskId) => {
    updateTask(taskId, { status: 'Completed' });
  };

  return (
    <div className="py-4 fade-in">
      <h1 className="display-6 fw-bold mb-0"><i className="fas fa-tachometer-alt me-2"></i>My Dashboard</h1>
      <p className="text-muted">Welcome back, {currentUser.name}!</p>
      
      <div className="row g-4 my-4">
        <div className="col-md-4"><div className="card border-0 shadow-sm hover-lift"><div className="card-body text-center custom-gradient rounded"><i className="fas fa-tasks fa-3x mb-3"></i><h3 className="fw-bold">{myTasks.length}</h3><p className="mb-0">My Tasks</p></div></div></div>
        <div className="col-md-4"><div className="card border-0 shadow-sm hover-lift"><div className="card-body text-center custom-gradient-secondary rounded"><i className="fas fa-check-circle fa-3x mb-3"></i><h3 className="fw-bold">{myTasks.filter(t => t.status === 'Completed').length}</h3><p className="mb-0">Completed</p></div></div></div>
        <div className="col-md-4"><div className="card border-0 shadow-sm hover-lift"><div className="card-body text-center custom-gradient-success rounded"><i className="fas fa-folder-open fa-3x mb-3"></i><h3 className="fw-bold">{availableTasks.length}</h3><p className="mb-0">Available</p></div></div></div>
      </div>
      
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card shadow-sm h-100"><div className="card-header bg-white"><h5 className="mb-0"><i className="fas fa-list me-2"></i>My Assigned Tasks</h5></div><div className="card-body">
            {myTasks.length === 0 ? (<div className="text-center py-4"><i className="fas fa-inbox fa-3x text-muted mb-3"></i><p className="text-muted">No tasks assigned yet. Check available tasks!</p></div>) : (
              myTasks.map(task => (<div key={task.id} className={`border rounded p-3 mb-2 ${isOverdue(task.dueDate) && task.status !== 'Completed' ? 'overdue' : ''}`}>
                <div className="d-flex justify-content-between align-items-start mb-2"><h6 className="mb-1">{task.title}</h6><span className={`badge status-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span></div>
                <p className="text-muted small mb-2">{task.description}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <div><small className="text-muted">Due: {new Date(task.dueDate).toLocaleDateString()}{isOverdue(task.dueDate) && task.status !== 'Completed' && <span className="text-danger ms-1">(Overdue)</span>}</small></div>
                  {task.status === 'In Progress' && (<button className="btn btn-sm btn-success" onClick={() => handleCompleteTask(task.id)}><i className="fas fa-check me-1"></i>Complete</button>)}
                </div>
              </div>))
            )}
          </div></div>
        </div>
        <div className="col-lg-6">
          <div className="card shadow-sm h-100"><div className="card-header bg-white"><h5 className="mb-0"><i className="fas fa-plus-circle me-2"></i>Available Tasks</h5></div><div className="card-body">
            {availableTasks.length === 0 ? (<div className="text-center py-4"><i className="fas fa-check-circle fa-3x text-success mb-3"></i><p className="text-muted">No available tasks at the moment!</p></div>) : (
              availableTasks.slice(0, 5).map(task => (<div key={task.id} className="border rounded p-3 mb-2">
                <div className="d-flex justify-content-between align-items-start mb-2"><h6 className="mb-1">{task.title}</h6><span className={`badge priority-${task.priority.toLowerCase()}`}>{task.priority}</span></div>
                <p className="text-muted small mb-2">{task.description}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <small className="text-muted">Due: {new Date(task.dueDate).toLocaleDateString()}</small>
                  <button className="btn btn-sm btn-primary" onClick={() => handleAssignTask(task.id)}><i className="fas fa-hand-paper me-1"></i>Volunteer</button>
                </div>
              </div>))
            )}
          </div></div>
        </div>
      </div>
    </div>
  );
};
export default VolunteerDashboard;