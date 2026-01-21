import React from 'react';
import './TutorialSection.css';
import { Code, LayoutDashboard } from 'lucide-react';

const TutorialSection = () => {
  return (
    <div className="tutorial-container">
      <header>
        <h1>Tutorial de Implementación</h1>
        <p>Aprendiendo a auditar y mantener software profesionalmente.</p>
      </header>

      <section className="tutorial-card">
        <div className="card-header">
          <Code size={24} />
          <h2>1. ¿Cómo funciona la Auditoría de Código?</h2>
        </div>
        <p>
          La auditoría estática de código consiste en analizar el código fuente sin ejecutarlo. 
          Se buscan patrones que violen las "reglas de negocio" o "estándares de la industria".
        </p>
        <ul className="tutorial-grid">
          <li className="tutorial-quote">
            "El auditor no es un enemigo, es el primer filtro de calidad antes de producción."
          </li>
          <li className="tutorial-tip">
            <strong>Regla de Oro:</strong> Automatiza lo que puedas, revisa manualmente lo lógico.
          </li>
        </ul>
      </section>

      <section className="tutorial-card">
        <div className="card-header">
          <LayoutDashboard size={24} />
          <h2>2. El Ciclo de Vida del Mantenimiento</h2>
        </div>
        <p>
          Para gestionar el mantenimiento eficazmente, cada solicitud debe ser categorizada y priorizada. 
          No es lo mismo un error que impide cobrar (Correctivo Crítico) que una mejora estética (Perfectivo Baja).
        </p>
        <div className="tag-container">
          <span className="tag tag-corrective">Correctivo</span>
          <span className="tag tag-adaptive">Adaptativo</span>
          <span className="tag tag-perfective">Perfectivo</span>
          <span className="tag tag-preventive">Preventivo</span>
        </div>
      </section>
    </div>
  );
};

export default TutorialSection;