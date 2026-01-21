import React from 'react';
import './Sidebar.css';
import { Settings, BookOpen, ShieldCheck, LayoutDashboard } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <Settings className="sidebar-icon" />
        <span className="sidebar-title">Sistemas V</span>
      </div>
      
      <div className="sidebar-menu">
        <button 
          onClick={() => setActiveTab('tutorial')}
          className={`sidebar-btn ${activeTab === 'tutorial' ? 'active' : ''}`}
        >
          <BookOpen size={20} />
          <span>Tutorial Teórico</span>
        </button>
        <button 
          onClick={() => setActiveTab('auditoria')}
          className={`sidebar-btn ${activeTab === 'auditoria' ? 'active' : ''}`}
        >
          <ShieldCheck size={20} />
          <span>Herramienta Auditoría</span>
        </button>
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`sidebar-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
        >
          <LayoutDashboard size={20} />
          <span>Gestión Mantenimiento</span>
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;