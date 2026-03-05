import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Button from '../components/Button';
import './Profile.css';

/**
 * PÁGINA DE PERFIL DE USUARIO
 * Accesible por cualquier usuario autenticado (user o admin).
 * Muestra la información básica del usuario: nombre completo, usuario y rol.
 */
export default function Profile() {
  const { currentUser, logout } = useContext(AuthContext);

  if (!currentUser) {
    return <p>Debes iniciar sesión para ver tu perfil.</p>;
  }

  return (
    <div className="profile-container">
      <div className="profile-avatar">
        {currentUser.fullName.charAt(0).toUpperCase()}
      </div>
      <h2>Perfil</h2>
      <p><strong>Nombre completo:</strong> {currentUser.fullName}</p>
      <p><strong>Usuario:</strong> {currentUser.username}</p>
      <p><strong>Rol:</strong> {currentUser.role}</p>
      <Button onClick={logout}>Cerrar sesión</Button>
    </div>
  );
}
