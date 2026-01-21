import React from 'react';
import './MaintenanceDashboard.css';
import TicketForm from '../TicketForm/TicketForm';
import TicketList from '../TicketList/TicketList';

const MaintenanceDashboard = ({ tickets, addTicket, deleteTicket, toggleStatus }) => {
  const openTickets = tickets.filter(t => t.status === 'Abierto').length;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h2>Gestión de Mantenimiento</h2>
          <p>Control de deuda técnica y evolutivos.</p>
        </div>
        <div className="stats-container">
          <div className="stat-card">
            <p className="stat-label">Total</p>
            <p className="stat-value">{tickets.length}</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Abiertos</p>
            <p className="stat-value open">{openTickets}</p>
          </div>
        </div>
      </div>

      <TicketForm addTicket={addTicket} />
      <TicketList 
        tickets={tickets} 
        deleteTicket={deleteTicket} 
        toggleStatus={toggleStatus} 
      />
    </div>
  );
};

export default MaintenanceDashboard;