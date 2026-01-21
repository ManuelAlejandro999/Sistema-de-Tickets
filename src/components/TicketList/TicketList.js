import React from 'react';
import './TicketList.css';
import { AlertCircle, Settings, CheckCircle2, Trash2 } from 'lucide-react';

const TicketList = ({ tickets, deleteTicket, toggleStatus }) => {
  if (tickets.length === 0) {
    return (
      <div className="empty-tickets">
        El backlog está vacío. ¡Buen trabajo!
      </div>
    );
  }

  return (
    <div className="ticket-list">
      {tickets.map(ticket => (
        <div 
          key={ticket.id} 
          className={`ticket-item ${ticket.status === 'Resuelto' ? 'resolved' : ''}`}
        >
          <div className="ticket-info">
            <div className={`ticket-icon ${ticket.type.toLowerCase()}`}>
              {ticket.type === 'Correctivo' ? <AlertCircle size={24} /> : <Settings size={24} />}
            </div>
            <div>
              <h4 className={ticket.status === 'Resuelto' ? 'resolved' : ''}>
                {ticket.title}
              </h4>
              <div className="ticket-meta">
                <span>{ticket.type}</span>
                <span className="dot"></span>
                <span>{ticket.date}</span>
              </div>
            </div>
          </div>
          
          <div className="ticket-actions">
            <button 
              onClick={() => toggleStatus(ticket.id)}
              className={`status-btn ${ticket.status === 'Abierto' ? 'open' : 'closed'}`}
            >
              <CheckCircle2 size={18} />
              {ticket.status === 'Abierto' ? 'Resolver' : 'Reabrir'}
            </button>
            <button 
              onClick={() => deleteTicket(ticket.id)}
              className="delete-btn"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TicketList;
