import React, { useState } from 'react';
import './AuditTool.css';
import { Search, CheckCircle2 } from 'lucide-react';
import { runCodeAudit } from '../../utils/auditRules';

const AuditTool = () => {
  const [codeToAudit, setCodeToAudit] = useState('// Pega tu código aquí\nvar x = 10;\nfunction test(){\n  if(x == 10){\n    alert("Error");\n  }\n}');
  const [auditResults, setAuditResults] = useState([]);

  const handleRunAudit = () => {
    const findings = runCodeAudit(codeToAudit);
    setAuditResults(findings);
  };

  return (
    <div className="audit-container">
      <h2>Linter Básico de Auditoría</h2>
      <div className="audit-grid">
        <div className="editor-section">
          <label>Código a analizar (JS/HTML)</label>
          <textarea 
            className="code-editor"
            value={codeToAudit}
            onChange={(e) => setCodeToAudit(e.target.value)}
          />
          <button 
            onClick={handleRunAudit}
            className="audit-button"
          >
            <Search size={20} /> Ejecutar Auditoría
          </button>
        </div>

        <div className="results-section">
          <div className="results-header">
            <h3>Hallazgos de Seguridad/Calidad</h3>
            <span className="results-count">{auditResults.length}</span>
          </div>
          <div className="results-list">
            {auditResults.length === 0 ? (
              <div className="empty-results">
                <CheckCircle2 className="empty-icon" size={48} />
                <p>No se encontraron problemas evidentes.</p>
              </div>
            ) : (
              auditResults.map((res, i) => (
                <div key={i} className={`result-item ${res.severity === 'Media' ? 'medium' : 'low'}`}>
                  <div className="result-header">
                    <span>Línea {res.line}</span>
                    <span className={`severity ${res.severity === 'Media' ? 'medium' : 'low'}`}>{res.severity}</span>
                  </div>
                  <p>{res.msg}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditTool;