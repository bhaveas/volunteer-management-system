// src/components/coordinator/EventManagement.jsx
import React, { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';

const EventManagement = () => {
  const { events, addEvent, updateEvent, deleteEvent, addNotification, currentUser } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', date: '', time: '', endTime: '', location: '', maxAttendees: '', category: 'Social', requiresRegistration: true, cost: 0 });

  const handleCreateEvent = () => {
    setEditingEvent(null);
    setFormData({ title: '', description: '', date: '', time: '', endTime: '', location: '', maxAttendees: '', category: 'Social', requiresRegistration: true, cost: 0 });
    setShowModal(true);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setFormData({ ...event, maxAttendees: event.maxAttendees.toString(), cost: event.cost.toString() });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eventData = { ...formData, maxAttendees: parseInt(formData.maxAttendees), cost: parseFloat(formData.cost), organizer: currentUser.id };
    if (editingEvent) {
      updateEvent(editingEvent.id, eventData);
      addNotification({ type: 'success', title: 'Event Updated', message: 'Event updated successfully!', autoClose: true });
    } else {
      addEvent(eventData);
      addNotification({ type: 'success', title: 'Event Created', message: 'Event created successfully!', autoClose: true });
    }
    setShowModal(false);
  };

  const handleDeleteEvent = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      deleteEvent(eventId);
      addNotification({ type: 'info', title: 'Event Deleted', message: 'Event deleted.', autoClose: true });
    }
  };

  return (
    <div className="py-4 fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="display-6 fw-bold mb-0"><i className="fas fa-calendar-alt me-2"></i>Event Management</h1>
          <p className="text-muted">Organize and manage volunteer events</p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={handleCreateEvent}><i className="fas fa-plus me-2"></i>Create Event</button>
      </div>
      <div className="row g-4">
        {events.map(event => (
          <div key={event.id} className="col-lg-6"><div className="card hover-lift h-100"><div className="card-body">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div><h5 className="card-title">{event.title}</h5><p className="card-text text-muted">{event.description}</p></div>
              <div className="dropdown">
                <button className="btn btn-outline-secondary btn-sm" type="button" data-bs-toggle="dropdown"><i className="fas fa-ellipsis-v"></i></button>
                <ul className="dropdown-menu">
                  <li><button className="dropdown-item" onClick={() => handleEditEvent(event)}><i className="fas fa-edit me-2"></i>Edit</button></li>
                  <li><button className="dropdown-item text-danger" onClick={() => handleDeleteEvent(event.id)}><i className="fas fa-trash me-2"></i>Delete</button></li>
                </ul>
              </div>
            </div>
            <div className="row g-2 mb-3">
              <div className="col-sm-6"><small className="text-muted d-block"><i className="fas fa-calendar me-1"></i>{new Date(event.date).toLocaleDateString()}</small></div>
              <div className="col-sm-6"><small className="text-muted d-block"><i className="fas fa-clock me-1"></i>{event.time} - {event.endTime}</small></div>
              <div className="col-sm-6"><small className="text-muted d-block"><i className="fas fa-map-marker-alt me-1"></i>{event.location}</small></div>
              <div className="col-sm-6"><small className="text-muted d-block"><i className="fas fa-users me-1"></i>{event.registeredAttendees}/{event.maxAttendees} registered</small></div>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className={`badge bg-${event.category === 'Training' ? 'info text-dark' : event.category === 'Social' ? 'success' : 'primary'} me-2`}>{event.category}</span>
                <span className={`badge status-${event.status.toLowerCase()}`}>{event.status}</span>
              </div>
              <div className="progress" style={{ width: '100px', height: '8px' }}><div className="progress-bar" style={{ width: `${(event.registeredAttendees / event.maxAttendees) * 100}%` }}></div></div>
            </div>
          </div></div></div>
        ))}
      </div>
      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}><div className="modal-dialog modal-lg modal-dialog-centered"><div className="modal-content">
          <div className="modal-header"><h5 className="modal-title">{editingEvent ? 'Edit Event' : 'Create New Event'}</h5><button type="button" className="btn-close" onClick={() => setShowModal(false)}></button></div>
          <form onSubmit={handleSubmit}><div className="modal-body"><div className="row g-3">
            <div className="col-12"><label htmlFor="eventTitle" className="form-label">Event Title</label><input type="text" className="form-control" id="eventTitle" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required /></div>
            <div className="col-12"><label htmlFor="eventDescription" className="form-label">Description</label><textarea className="form-control" id="eventDescription" rows="3" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required ></textarea></div>
            <div className="col-md-4"><label htmlFor="eventDate" className="form-label">Date</label><input type="date" className="form-control" id="eventDate" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required /></div>
            <div className="col-md-4"><label htmlFor="eventTime" className="form-label">Start Time</label><input type="time" className="form-control" id="eventTime" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} required /></div>
            <div className="col-md-4"><label htmlFor="eventEndTime" className="form-label">End Time</label><input type="time" className="form-control" id="eventEndTime" value={formData.endTime} onChange={(e) => setFormData({ ...formData, endTime: e.target.value })} required /></div>
            <div className="col-md-8"><label htmlFor="eventLocation" className="form-label">Location</label><input type="text" className="form-control" id="eventLocation" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required /></div>
            <div className="col-md-4"><label htmlFor="eventMaxAttendees" className="form-label">Max Attendees</label><input type="number" className="form-control" id="eventMaxAttendees" value={formData.maxAttendees} onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })} required /></div>
          </div></div>
          <div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" className="btn btn-primary">{editingEvent ? 'Update Event' : 'Create Event'}</button></div></form>
        </div></div></div>
      )}
    </div>
  );
};
export default EventManagement;