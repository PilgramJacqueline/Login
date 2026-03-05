import { createContext, useState, useEffect } from 'react';
import { users as defaultUsers } from '../data/users';
import { useNavigate } from 'react-router-dom';

/*
 - CONTEXTO GLOBAL DE AUTENTICACIÓN
 - Proporciona el estado global de sesión y métodos para login/logout.
 - IMPORTANTE: Este contexto envolverá toda la aplicación para que cualquier
 - componente pueda acceder al estado de autenticación sin prop drilling.
 */
export const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Estado que almacena el usuario autenticado actualmente
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  // IMPORTANTE: Restaurar sesión desde sessionStorage al cargar la página
  // Esto mantiene al usuario logueado incluso si actualiza el navegador
  useEffect(() => {
    const saved = sessionStorage.getItem('currentUser');
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
  }, []);

  // Sincronizar sessionStorage cuando cambien los datos del usuario
  // Esto asegura la persistencia de la sesión entre recargas
  useEffect(() => {
    if (currentUser) {
      sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      sessionStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  /**
   - Función de login simulado
   - IMPORTANTE: En producción, esto sería una llamada a un backend con hash de contraseña
   - Aquí comparamos directamente contra el arreglo de usuarios en memoria
   */
  const login = (username, password) => {
    const user = defaultUsers.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  // Función para cerrar sesión: limpia el estado y redirige al login
  const logout = () => {
    setCurrentUser(null);
    navigate('/');
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, login, logout, users: defaultUsers }}>
      {children}
    </AuthContext.Provider>
  );
}
