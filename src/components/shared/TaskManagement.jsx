// src/components/shared/TaskManagement.jsx
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';

const TaskManagement = () => {
  const { tasks, updateTask, addTask, deleteTask, addNotification, users } = useAppContext();
  const [filteredTasks, setFilteredTasks] = useState(tasks);
  const [filter, setFilter] = useState({ status: 'All', priority: 'All' });
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', priority: 'Medium', dueDate: '', category: 'Community Service', estimatedHours: 0, location: '' });

  useEffect(() => {
    let newFilteredTasks = tasks;
    if (filter.status !== 'All') newFilteredTasks = newFilteredTasks.filter(t => t.status === filter.status);
    if (filter.priority !== 'All') newFilteredTasks = newFilteredTasks.filter(t => t.priority === filter.priority);
    setFilteredTasks(newFilteredTasks);
  }, [tasks, filter]);

  const handleCreateTask = () => {
    setEditingTask(null);
    setFormData({ title: '', description: '', priority: 'Medium', dueDate: new Date().toISOString().split('T')[0], category: 'Community Service', estimatedHours: 0, location: '' });
    setShowModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setFormData({ title: task.title, description: task.description, priority: task.priority, dueDate: task.dueDate, category: task.category, estimatedHours: task.estimatedHours, location: task.location });
    setShowModal(true);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const taskData = { ...formData, estimatedHours: parseInt(formData.estimatedHours) };
    if (editingTask) {
      updateTask(editingTask.id, taskData);
      addNotification({ type: 'success', message: 'Task updated successfully!', autoClose: true });
    } else {
      addTask(taskData);
      addNotification({ type: 'success', message: 'Task created successfully!', autoClose: true });
    }
    setShowModal(false);
  };
  
  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(taskId);
      addNotification({ type: 'info', message: 'Task deleted.', autoClose: true });
    }
  };

  const getAssignedUserName = (userId) => users.find(u => u.id === userId)?.name || <span className="text-muted">Unassigned</span>;

  return (
    <div className="py-4 fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="display-6 fw-bold mb-0"><i className="fas fa-tasks me-2"></i>Task Management</h1>
          <p className="text-muted">Manage volunteer tasks and assignments</p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={handleCreateTask}><i className="fas fa-plus me-2"></i>Create Task</button>
      </div>
      
      <div className="card shadow-sm mb-4"><div className="card-body"><div className="row g-3 align-items-center">
        <div className="col-md-4"><label className="form-label">Filter by Status:</label><select className="form-select" value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })}><option value="All">All</option><option value="Open">Open</option><option value="In Progress">In Progress</option><option value="Completed">Completed</option></select></div>
        <div className="col-md-4"><label className="form-label">Filter by Priority:</label><select className="form-select" value={filter.priority} onChange={(e) => setFilter({ ...filter, priority: e.target.value })}><option value="All">All</option><option value="Low">Low</option><option value="Medium">Medium</option><option value="High">High</option></select></div>
        <div className="col-md-4 text-md-end pt-4"><p className="mb-0 text-muted">Showing {filteredTasks.length} of {tasks.length} tasks</p></div>
      </div></div></div>
      
      <div className="card shadow-sm"><div className="card-body"><div className="table-responsive"><table className="table table-hover align-middle">
        <thead className="table-dark"><tr><th>Task</th><th>Status</th><th>Priority</th><th>Assigned To</th><th>Due Date</th><th>Category</th><th>Actions</th></tr></thead>
        <tbody>{filteredTasks.map(task => (
            <tr key={task.id} className={new Date(task.dueDate) < new Date() && task.status !== 'Completed' ? 'table-danger' : ''}>
                <td><div><h6 className="mb-1">{task.title}</h6><p className="text-muted small mb-0 text-truncate" style={{maxWidth: '250px'}}>{task.description}</p></div></td>
                <td><span className={`badge status-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span></td>
                <td><span className={`badge priority-${task.priority.toLowerCase()}`}>{task.priority}</span></td>
                <td>{getAssignedUserName(task.assignedTo)}</td>
                <td>{new Date(task.dueDate).toLocaleDateString()}</td>
                <td><span className="badge bg-info text-dark">{task.category}</span></td>
                <td>
                    <button className="btn btn-sm btn-outline-primary me-1" title="Edit" onClick={() => handleEditTask(task)}><i className="fas fa-edit"></i></button>
                    <button className="btn btn-sm btn-outline-danger" title="Delete" onClick={() => handleDeleteTask(task.id)}><i className="fas fa-trash"></i></button>
                </td>
            </tr>
        ))}</tbody>
      </table></div></div></div>

      {showModal && (<div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-lg modal-dialog-centered"><div className="modal-content">
          <div className="modal-header"><h5 className="modal-title">{editingTask ? 'Edit Task' : 'Create New Task'}</h5><button type="button" className="btn-close" onClick={() => setShowModal(false)}></button></div>
          <form onSubmit={handleSubmit}><div className="modal-body"><div className="row g-3">
            <div className="col-12"><label htmlFor="title" className="form-label">Title</label><input type="text" className="form-control" id="title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required /></div>
            <div className="col-12"><label htmlFor="description" className="form-label">Description</label><textarea className="form-control" id="description" rows="3" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required></textarea></div>
            <div className="col-md-6"><label htmlFor="priority" className="form-label">Priority</label><select className="form-select" id="priority" value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })}><option>Low</option><option>Medium</option><option>High</option></select></div>
            <div className="col-md-6"><label htmlFor="category" className="form-label">Category</label><select className="form-select" id="category" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}><option>Community Service</option><option>Environment</option><option>Education</option><option>Social</option><option>Health</option></select></div>
            <div className="col-md-6"><label htmlFor="dueDate" className="form-label">Due Date</label><input type="date" className="form-control" id="dueDate" value={formData.dueDate} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} required /></div>
            <div className="col-md-6"><label htmlFor="estimatedHours" className="form-label">Estimated Hours</label><input type="number" className="form-control" id="estimatedHours" value={formData.estimatedHours} onChange={(e) => setFormData({ ...formData, estimatedHours: e.target.value })} /></div>
            <div className="col-12"><label htmlFor="location" className="form-label">Location</label><input type="text" className="form-control" id="location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} /></div>
          </div></div>
          <div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" className="btn btn-primary">{editingTask ? 'Update Task' : 'Create Task'}</button></div></form>
        </div></div>
      </div>)}
    </div>
  );
};
export default TaskManagement;