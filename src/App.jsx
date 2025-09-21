// src/App.jsx
import React, { useState, useEffect } from 'react';
import { AppProvider, useAppContext } from './contexts/AppContext';
import GlobalStyles from './styles/GlobalStyles';
import NotificationSystem from './components/common/NotificationSystem';
import Sidebar from './components/common/Sidebar';
import LandingPage from './components/pages/LandingPage';
import Login from './components/pages/Login';
import AdminDashboard from './components/admin/AdminDashboard';
import EventManagement from './components/coordinator/EventManagement';
import MessageCenter from './components/shared/MessageCenter';
import Reports from './components/shared/Reports';
import TaskManagement from './components/shared/TaskManagement';
import VolunteersManagement from './components/shared/VolunteersManagement';
import VolunteerDashboard from './components/volunteer/VolunteerDashboard';
import Profile from './components/volunteer/Profile';

// This component contains the main logic for switching views
const AppContent = () => {
  const { currentUser, isDarkMode, setIsDarkMode, handleLogout } = useAppContext();
  const [currentPage, setCurrentPage] = useState('landing');
  
  useEffect(() => {
      if (currentUser) {
          if (currentUser.role === 'Admin') setCurrentPage('admin-dashboard');
          else if (currentUser.role === 'Coordinator') setCurrentPage('event-management');
          else setCurrentPage('volunteer-dashboard');
      } else {
          setCurrentPage('landing');
      }
  }, [currentUser]);


  const renderPage = () => {
    switch (currentPage) {
      // Admin
      case 'admin-dashboard': return <AdminDashboard />;
      
      // Coordinator (and Admin)
      case 'event-management': return <EventManagement />;
      
      // Shared (Admin and Coordinator)
      case 'task-management': return <TaskManagement />;
      case 'volunteers': return <VolunteersManagement />;
      case 'reports': return <Reports />;
      
      // Shared (All logged in)
      case 'messages': return <MessageCenter />;
      
      // Volunteer
      case 'volunteer-dashboard': return <VolunteerDashboard />;
      case 'profile': return <Profile />;
      
      default: return <div>Page not found</div>;
    }
  };

  if (!currentUser) {
    if (currentPage === 'login') return <Login />;
    return <LandingPage onGetStarted={() => setCurrentPage('login')} />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <GlobalStyles isDarkMode={isDarkMode} />
      <div className="d-none d-md-block" style={{ flexShrink: 0, width: '280px' }}>
        <Sidebar 
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          isDarkMode={isDarkMode}
          toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          onLogout={handleLogout}
        />
      </div>
      <main className="flex-grow-1 p-4" style={{ overflowY: 'auto' }}>
        {renderPage()}
      </main>
    </div>
  );
};

// The main App component wraps everything in the provider
const App = () => (
  <AppProvider>
    <NotificationSystem />
    <AppContent />
  </AppProvider>
);

export default App;