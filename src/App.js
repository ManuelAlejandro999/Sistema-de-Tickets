import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import TutorialSection from './components/TutorialSection/TutorialSection';
import AuditTool from './components/AuditTool/AuditTool';
import MaintenanceDashboard from './components/MaintenanceDashboard/MaintenanceDashboard';
import { subscribeToTickets, createTicket, removeTicket, updateTicketStatus } from './services/firebaseService';

const App = () => {
  const [activeTab, setActiveTab] = useState('tutorial');
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribeToTickets(setTickets);
    return () => unsubscribe();
  }, []);

  const handleAddTicket = async (ticketData) => {
    const result = await createTicket(ticketData);
    if (!result.success) {
      alert('No se pudo crear el ticket. Revisa la consola para más detalles.');
    }
  };

  const handleDeleteTicket = async (id) => {
    await removeTicket(id);
  };

  const handleToggleStatus = async (id) => {
    const ticket = tickets.find(t => t.id === id);
    if (ticket) {
      await updateTicketStatus(id, ticket.status);
    }
  };

  return (
    <div className="app">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="main-content">
        {activeTab === 'tutorial' && <TutorialSection />}
        {activeTab === 'auditoria' && <AuditTool />}
        {activeTab === 'dashboard' && (
          <MaintenanceDashboard 
            tickets={tickets}
            addTicket={handleAddTicket}
            deleteTicket={handleDeleteTicket}
            toggleStatus={handleToggleStatus}
          />
        )}
      </main>

      <footer className="footer">
        Unidad 5: Mantenimiento - Ingeniería de Sistemas &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;