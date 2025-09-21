// src/contexts/AppContext.jsx
import React, { createContext, useState, useContext } from 'react';
import { mockData } from '../data/mockData';

const AppContext = createContext();

export const useAppContext = () => {
  return useContext(AppContext);
};

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [tasks, setTasks] = useState(mockData.tasks);
  const [users, setUsers] = useState(mockData.users);
  const [events, setEvents] = useState(mockData.events);
  const [messages, setMessages] = useState(mockData.messages);
  const [auditLog, setAuditLog] = useState(mockData.auditLog);

  const addNotification = (notification) => {
    const newNotification = { ...notification, id: Date.now() };
    setNotifications(prev => [newNotification, ...prev]);
  };
  const removeNotification = (id) => setNotifications(prev => prev.filter(n => n.id !== id));
  
  const addAuditLog = (action) => {
    const newLog = { id: Date.now(), action, timestamp: new Date().toISOString(), user: currentUser?.name || 'System' };
    setAuditLog(prev => [newLog, ...prev].slice(0, 20));
  };
  
  const handleLogin = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const updatedUser = { ...user, lastLogin: new Date().toISOString().split('T')[0] };
      setUsers(users.map(u => u.id === user.id ? updatedUser : u));
      setCurrentUser(updatedUser);
      addNotification({ type: 'success', title: 'Welcome', message: `Welcome back, ${user.name}!`, autoClose: true });
      return updatedUser;
    }
    addNotification({ type: 'danger', title: 'Login Failed', message: 'Invalid email or password.', autoClose: true });
    return null;
  };
  
  const handleLogout = () => {
    addNotification({ type: 'info', title: 'Logged Out', message: 'You have been logged out.', autoClose: true });
    setCurrentUser(null);
  };

  const addTask = (taskData) => {
    const newTask = { ...taskData, id: Date.now(), status: 'Open', assignedTo: null, createdDate: new Date().toISOString().split('T')[0] };
    setTasks(prev => [newTask, ...prev]);
    addAuditLog(`Created task: ${newTask.title}`);
  };

  const updateTask = (taskId, updates) => {
    let taskTitle = '';
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        taskTitle = task.title;
        return { ...task, ...updates };
      }
      return task;
    }));
    if (updates.status) addAuditLog(`Updated status of "${taskTitle}" to ${updates.status}`);
  };

  const deleteTask = (taskId) => {
    const taskToDelete = tasks.find(t => t.id === taskId);
    setTasks(prev => prev.filter(task => task.id !== taskId));
    addAuditLog(`Deleted task: ${taskToDelete.title}`);
  };

  const addEvent = (eventData) => {
      const newEvent = { ...eventData, id: Date.now(), registeredAttendees: 0, status: 'Open' };
      setEvents(prev => [newEvent, ...prev]);
      addAuditLog(`Created event: ${newEvent.title}`);
  };
  
  const updateEvent = (eventId, updates) => {
      setEvents(prev => prev.map(event => event.id === eventId ? { ...event, ...updates } : event));
      addAuditLog(`Updated event: ${updates.title}`);
  };
  
  const deleteEvent = (eventId) => {
      const eventToDelete = events.find(e => e.id === eventId);
      setEvents(prev => prev.filter(event => event.id !== eventId));
      addAuditLog(`Deleted event: ${eventToDelete.title}`);
  };
  
  const addMessage = (messageData) => {
      const newMessage = { ...messageData, id: Date.now() };
      setMessages(prev => [newMessage, ...prev]);
  };
  
  const updateUser = (userData) => {
    setUsers(prev => prev.map(user => (user.id === userData.id ? userData : user)));
    setCurrentUser(userData);
    addAuditLog(`Updated profile for ${userData.name}`);
  };

  const value = {
    currentUser, tasks, users, events, messages, auditLog, notifications, isDarkMode,
    setIsDarkMode, addNotification, removeNotification, addTask, updateTask, deleteTask,
    addEvent, updateEvent, deleteEvent, addMessage, addAuditLog, updateUser,
    handleLogin, handleLogout
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};