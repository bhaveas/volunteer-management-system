// src/components/shared/MessageCenter.jsx
import React, { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';

const MessageCenter = () => {
  const { currentUser, users, messages, addMessage, addNotification } = useAppContext();
  const [activeConversation, setActiveConversation] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [showCompose, setShowCompose] = useState(false);
  const [recipients, setRecipients] = useState([]);

  const userMessages = messages.filter(msg => 
    msg.to === currentUser.id || msg.from === currentUser.id || msg.to === 'all_volunteers'
  ).sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp));

  const handleSendMessage = () => {
    if (newMessage.trim() && recipients.length > 0) {
      recipients.forEach(recipientId => {
        addMessage({ from: currentUser.id, to: parseInt(recipientId), subject: 'Direct Message', content: newMessage });
      });
      addNotification({type: 'success', title: 'Message Sent', message: 'Your message has been sent.', autoClose: true});
      setNewMessage('');
      setRecipients([]);
      setShowCompose(false);
    }
  };

  return (
    <div className="py-4 fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="display-6 fw-bold mb-0"><i className="fas fa-envelope me-2"></i>Message Center</h1>
          <p className="text-muted">Communicate with team members</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCompose(true)}><i className="fas fa-plus me-2"></i>Compose</button>
      </div>
      <div className="row">
        <div className="col-md-4">
          <div className="card shadow-sm"><div className="card-header bg-white"><h6 className="mb-0">Inbox</h6></div><div className="card-body p-0">
            <div className="list-group list-group-flush" style={{maxHeight: '60vh', overflowY: 'auto'}}>
              {userMessages.length === 0 ? (
                <div className="p-3 text-center text-muted"><i className="fas fa-inbox fa-3x mb-2"></i><p>No messages yet</p></div>
              ) : (
                userMessages.map(message => {
                  const sender = users.find(u => u.id === message.from);
                  return (
                    <div key={message.id} className={`list-group-item list-group-item-action ${!message.read ? 'border-start border-primary border-3' : ''}`} onClick={() => setActiveConversation(message)}>
                      <div className="d-flex justify-content-between"><h6 className="mb-1">{sender?.name || 'System'}</h6><small className="text-muted">{new Date(message.timestamp).toLocaleDateString()}</small></div>
                      <p className="mb-1">{message.subject || 'No subject'}</p>
                      <small className="text-muted text-truncate d-block">{message.content}</small>
                    </div>
                  );
                })
              )}
            </div>
          </div></div>
        </div>
        <div className="col-md-8">
          {activeConversation ? (
            <div className="card shadow-sm"><div className="card-header bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="mb-0">{activeConversation.subject || 'Conversation'}</h6>
                    <small className="text-muted">From: {users.find(u => u.id === activeConversation.from)?.name || 'System'}</small>
                  </div>
                  <small className="text-muted">{new Date(activeConversation.timestamp).toLocaleString()}</small>
                </div>
            </div><div className="card-body"><p>{activeConversation.content}</p></div></div>
          ) : (
            <div className="card shadow-sm"><div className="card-body text-center py-5 d-flex align-items-center justify-content-center" style={{minHeight: '300px'}}>
              <div><i className="fas fa-comments fa-4x text-muted mb-3"></i><p className="text-muted">Select a message to view</p></div>
            </div></div>
          )}
        </div>
      </div>
      {showCompose && (<div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-lg modal-dialog-centered"><div className="modal-content">
          <div className="modal-header"><h5 className="modal-title">Compose Message</h5><button type="button" className="btn-close" onClick={() => setShowCompose(false)}></button></div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Recipients:</label>
              <select className="form-select" multiple value={recipients} onChange={(e) => setRecipients(Array.from(e.target.selectedOptions, option => parseInt(option.value)))}>
                {users.filter(u => u.id !== currentUser.id).map(user => (<option key={user.id} value={user.id}>{user.name} ({user.role})</option>))}
              </select>
              <small className="form-text text-muted">Hold Ctrl/Cmd to select multiple recipients</small>
            </div>
            <div className="mb-3">
              <label className="form-label">Message:</label>
              <textarea className="form-control" rows="5" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Type your message here..."></textarea>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={() => setShowCompose(false)}>Cancel</button>
            <button type="button" className="btn btn-primary" onClick={handleSendMessage} disabled={!newMessage.trim() || recipients.length === 0}>
              <i className="fas fa-paper-plane me-2"></i>Send Message
            </button>
          </div>
        </div></div>
      </div>)}
    </div>
  );
};
export default MessageCenter;