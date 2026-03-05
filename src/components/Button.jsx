import React from 'react';
import './Button.css';

/**
 * COMPONENTE REUTILIZABLE: BOTÓN
 * Proporciona un botón estilizado consistente en toda la aplicación.
 * Props: children (contenido), onClick, type, className
 */
export default function Button({ children, onClick, type = 'button', className = '' }) {
  return (
    <button type={type} onClick={onClick} className={`btn ${className}`}> 
      {children}
    </button>
  );
}
