import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

/*
 - COMPONENTE PARA RUTAS PROTEGIDAS
 -  Este componente envuelve rutas que requieren autenticación.
 - Si no hay usuario: redirige a /login
 - Si requiere rol específico y no coincide: redirige a /profile
 - Esto implementa el control de acceso por roles de la aplicación.
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const { currentUser } = useContext(AuthContext);
  
  // Si no hay usuario autenticado, no puede acceder a rutas protegidas
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  // Validar que el usuario tiene el rol requerido
  // Esto protege rutas como /admin de usuarios normales
  if (requiredRole && currentUser.role !== requiredRole) {
    return <Navigate to="/profile" replace />;
  }
  
  return children;
}
