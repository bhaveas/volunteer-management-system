// src/styles/GlobalStyles.jsx
import { useEffect } from 'react';

const GlobalStyles = ({ isDarkMode }) => {
  const styles = `
    :root {
      --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      --success-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    }
    .custom-gradient { background: var(--primary-gradient); color: white; }
    .custom-gradient-secondary { background: var(--secondary-gradient); color: white; }
    .custom-gradient-success { background: var(--success-gradient); color: white; }

    .status-open { background-color: #ffc107; color: black; }
    .status-in-progress { background-color: #0dcaf0; color: white; }
    .status-completed { background-color: #198754; color: white; }
    
    .priority-high { background: #dc3545; color: white; }
    .priority-medium { background: #ffc107; color: black; }
    .priority-low { background: #6c757d; color: white; }

    .overdue { border-left: 4px solid #dc3545 !important; background-color: rgba(220, 53, 69, 0.1) !important; }
    .achievement-badge { background: linear-gradient(45deg, #FFD700, #FFA500); color: #333; border: 2px solid #FFA500; }

    .fade-in { animation: fadeIn 0.4s ease-in; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

    .hover-lift { transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out; }
    .hover-lift:hover { transform: translateY(-5px); box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important; }
    
    ${isDarkMode ? `
      body { background-color: #1a1a1a !important; color: #e9ecef !important; }
      .sidebar { background-color: #212529 !important; border-right: 1px solid #343a40 !important; }
      .card, .modal-content { background-color: #2c2c2c !important; border-color: #404040 !important; color: #e9ecef !important; }
      .table { color: #e9ecef !important; --bs-table-striped-bg: rgba(255, 255, 255, 0.05); }
      .table-dark { --bs-table-bg: #212529; }
      .form-control, .form-select { background-color: #404040 !important; border-color: #555555 !important; color: #e9ecef !important; }
      .form-control:focus, .form-select:focus { border-color: #667eea !important; box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25) !important; }
      .nav-link { color: rgba(255, 255, 255, 0.65) !important; }
      .nav-link.active { background-color: #495057 !important; color: #ffffff !important; font-weight: bold; }
      .nav-link:hover { background-color: #343a40 !important; }
      .btn-close { filter: invert(1) grayscale(100%) brightness(200%); }
      .dropdown-menu { background-color: #2c2c2c; border-color: #404040; }
      .dropdown-item { color: #e9ecef; }
      .dropdown-item:hover { background-color: #343a40; color: #ffffff; }
      .sidebar a { color: rgba(255, 255, 255, 0.85) !important; }
    ` : `
      body { background-color: #f8f9fa !important; }
      .sidebar { background: #ffffff; border-right: 1px solid #dee2e6; }
      .nav-link { color: #495057 !important; }
      .nav-link.active { background-color: #e9ecef; color: #0d6efd !important; font-weight: bold; }
      .nav-link:hover { background-color: #f1f3f5; }
      .sidebar a { color: #212529 !important; }
    `}
  `;

  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.id = 'global-styles';
    styleElement.textContent = styles;
    document.head.appendChild(styleElement);
    return () => {
      const existingStyleElement = document.getElementById('global-styles');
      if (existingStyleElement) {
        document.head.removeChild(existingStyleElement);
      }
    };
  }, [isDarkMode]);

  return null;
};

export default GlobalStyles;