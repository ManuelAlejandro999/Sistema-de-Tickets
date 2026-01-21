import React, { useState } from 'react';
import './TicketForm.css';
import { PlusCircle } from 'lucide-react';

const TicketForm = ({ addTicket }) => {
  const [newTicket, setNewTicket] = useState({ 
    title: '', 
    type: 'Correctivo', 
    priority: 'Media' 
  });

  const handleSubmit = () => {
    if (!newTicket.title) return;
    addTicket(newTicket);
    setNewTicket({ title: '', type: 'Correctivo', priority: 'Media' });
  };

  return (
    <div className="ticket-form">
      <div className="form-group">
        <label>Descripción del Cambio / Error</label>
        <input 
          type="text"
          placeholder="Ej: Error 404 al loguearse..."
          value={newTicket.title}
          onChange={(e) => setNewTicket({...newTicket, title: e.target.value})}
        />
      </div>
      <div className="form-group">
        <label>Tipo</label>
        <select 
          value={newTicket.type}
          onChange={(e) => setNewTicket({...newTicket, type: e.target.value})}
        >
          <option>Correctivo</option>
          <option>Adaptativo</option>
          <option>Perfectivo</option>
          <option>Preventivo</option>
        </select>
      </div>
      <button 
        onClick={handleSubmit}
        className="submit-button"
      >
        <PlusCircle size={20} /> Crear Ticket
      </button>
    </div>
  );
};

export default TicketForm;