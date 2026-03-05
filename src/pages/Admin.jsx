import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Table from '../components/Table';
import './Admin.css';

/**
 * PÁGINA DE DASHBOARD PARA ADMINISTRADORES
 * IMPORTANTE: Solo accesible si el usuario tiene rol 'admin'.
 * Muestra:
 * 1. Una tabla con todos los usuarios (username, fullName, role) usando .map
 * 2. Sección de perfil del admin autenticado
 */
export default function Admin() {
  const { currentUser, users } = useContext(AuthContext);

  // IMPORTANTE: Proteger esta página incluso aquí (aunque ProtectedRoute ya lo hace)
  if (!currentUser || currentUser.role !== 'admin') {
    return <p>Debes iniciar sesión como administrador para acceder a esta página.</p>;
  }

  // Definir estructura de columnas para la tabla de usuarios
  // IMPORTANTE: El accessor debe coincidir con las propiedades del objeto usuario
  const columns = [
    { header: 'Usuario', accessor: 'username' },
    { header: 'Nombre completo', accessor: 'fullName' },
    { header: 'Rol', accessor: 'role' },
  ];

  return (
    <div className="admin-container">
      <h2>Dashboard de Admin</h2>
      <Table columns={columns} data={users} />
      <div className="profile-section">
        <h3>Tu perfil</h3>
        <p><strong>Nombre:</strong> {currentUser.fullName}</p>
        <p><strong>Usuario:</strong> {currentUser.username}</p>
        <p><strong>Rol:</strong> {currentUser.role}</p>
      </div>
    </div>
  );
}
