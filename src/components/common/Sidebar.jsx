// src/components/common/Sidebar.jsx
import React from 'react';
import { useAppContext } from '../../contexts/AppContext';

const Sidebar = ({ currentPage, setCurrentPage, isDarkMode, toggleDarkMode, onLogout }) => {
  const { currentUser } = useAppContext();
  const isAdmin = currentUser?.role === 'Admin';
  const isCoordinator = currentUser?.role === 'Coordinator';

  const NavItem = ({ page, icon, children }) => (
    <li className="nav-item">
      <button className={`nav-link btn text-start w-100 ${currentPage === page ? 'active' : ''}`} onClick={() => setCurrentPage(page)}>
        <i className={`fas ${icon} fa-fw me-2`}></i>{children}
      </button>
    </li>
  );

  return (
    <div className="d-flex flex-column flex-shrink-0 p-3 sidebar" style={{ height: '100vh' }}>
      <a href="#" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-decoration-none" onClick={(e) => { e.preventDefault(); setCurrentPage(isAdmin ? 'admin-dashboard' : (isCoordinator ? 'event-management' : 'volunteer-dashboard')); }}>
        <i className="fas fa-hands-helping fs-4 me-2"></i>
        <span className="fs-4">VolunteerHub</span>
      </a>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        {isAdmin && (
          <>
            <NavItem page="admin-dashboard" icon="fa-tachometer-alt">Dashboard</NavItem>
            <NavItem page="task-management" icon="fa-tasks">Tasks</NavItem>
            <NavItem page="event-management" icon="fa-calendar-alt">Events</NavItem>
            <NavItem page="volunteers" icon="fa-users">Volunteers</NavItem>
            <NavItem page="reports" icon="fa-chart-bar">Reports</NavItem>
            <NavItem page="messages" icon="fa-envelope">Messages</NavItem>
          </>
        )}
        {isCoordinator && (
          <>
            <NavItem page="event-management" icon="fa-calendar-alt">Events</NavItem>
            <NavItem page="task-management" icon="fa-tasks">Tasks</NavItem>
            <NavItem page="volunteers" icon="fa-users">Volunteers</NavItem>
            <NavItem page="messages" icon="fa-envelope">Messages</NavItem>
          </>
        )}
        {currentUser?.role === 'Volunteer' && (
          <>
            <NavItem page="volunteer-dashboard" icon="fa-tachometer-alt">Dashboard</NavItem>
            <NavItem page="profile" icon="fa-user">Profile</NavItem>
            <NavItem page="messages" icon="fa-envelope">Messages</NavItem>
          </>
        )}
      </ul>
      <hr />
      <div className="d-flex justify-content-between align-items-center">
        <div className="dropdown">
            <a href="#" className="d-flex align-items-center text-decoration-none dropdown-toggle" data-bs-toggle="dropdown">
                <i className="fas fa-user-circle fs-4 me-2"></i>
                <strong>{currentUser?.name}</strong>
            </a>
            <ul className="dropdown-menu text-small shadow">
                <li><span className="dropdown-item-text"><small className="text-muted">{currentUser?.role}</small></span></li>
                <li><hr className="dropdown-divider"/></li>
                <li><button className="dropdown-item" onClick={onLogout}><i className="fas fa-sign-out-alt me-2"></i>Logout</button></li>
            </ul>
        </div>
        <div className="form-check form-switch">
          <input className="form-check-input" type="checkbox" role="switch" id="darkModeSwitch" checked={isDarkMode} onChange={toggleDarkMode} />
          <label className="form-check-label" htmlFor="darkModeSwitch"><i className={`fas fa-${isDarkMode ? 'sun' : 'moon'}`}></i></label>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;