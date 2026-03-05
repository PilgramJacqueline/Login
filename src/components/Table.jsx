import React from 'react';
import './Table.css';

/*
 - COMPONENTE REUTILIZABLE: TABLA
 - Renderiza una tabla dinámica usando .map sobre los datos.
 - IMPORTANTE: Esta tabla es utilizada en la página /admin para mostrar
 - todos los usuarios del sistema (username, fullName, role).
 - Props: columns (array de {header, accessor}), data (array de objetos)
 */
export default function Table({ columns, data }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.accessor}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx}>
            {columns.map((col) => (
              <td key={col.accessor}>{row[col.accessor]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
