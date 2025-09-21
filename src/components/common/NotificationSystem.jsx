// src/components/common/NotificationSystem.jsx
import React, { useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';

const NotificationSystem = () => {
  const { notifications, removeNotification } = useAppContext();

  useEffect(() => {
    notifications.forEach(notification => {
      if (notification.autoClose) {
        const timer = setTimeout(() => {
          removeNotification(notification.id);
        }, 4000);
        return () => clearTimeout(timer);
      }
    });
  }, [notifications, removeNotification]);

  return (
    <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 9999 }}>
      {notifications.map(notification => (
        <div key={notification.id} className={`toast show fade-in align-items-center text-bg-${notification.type} border-0`} role="alert">
          <div className="d-flex">
            <div className="toast-body">
              {notification.title && <strong className="me-auto">{notification.title}</strong>}
              <div className="pt-1">{notification.message}</div>
            </div>
            <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => removeNotification(notification.id)}></button>
          </div>
        </div>
      ))}
    </div>
  );
};
export default NotificationSystem;