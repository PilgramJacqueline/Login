import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

/*
 - BARRA DE NAVEGACIÓN GLOBAL
 - IMPORTANTE: Solo se renderiza cuando hay un usuario autenticado.
 - Muestra diferentes opciones según el rol del usuario.
 */
export default function Navbar() {
  const { currentUser, logout } = useContext(AuthContext);

  // Solo mostrar navbar si hay usuario logueado
  if (!currentUser) return null;

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/profile">Perfil</Link>
        {/* IMPORTANTE: Solo administradores ven el enlace a /admin */}
        {currentUser.role === 'admin' && <Link to="/admin">Admin</Link>}
      </div>
      {/* Botón para cerrar sesión disponible para todos */}
      <button className="nav-logout" onClick={logout}>Cerrar sesión</button>
    </nav>
  );
}
