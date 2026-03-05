import React from 'react';
import './Input.css';

/*
 - COMPONENTE REUTILIZABLE: INPUT DE FORMULARIO
 - Proporciona campos de entrada estilizados con etiqueta.
 - Props: label, value, onChange, type, name
 */
export default function Input({ label, value, onChange, type = 'text', name }) {
  return (
    <div className="input-group">
      {label && <label htmlFor={name}>{label}</label>}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className="input-field"
      />
    </div>
  );
}
