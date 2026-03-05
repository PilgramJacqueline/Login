import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import './Login.css';

/*
 - PÁGINA DE LOGIN
 - Única ruta pública de la aplicación.
 - IMPORTANTE: Si el usuario ya está autenticado, se redirige automáticamente
 - a su ruta correspondiente según su rol.
 */
export default function Login() {
  const { currentUser, login } = useContext(AuthContext);
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // IMPORTANTE: Redirigir automáticamente si ya hay sesión activa
  // Esto evita que un usuario autenticado pueda ver el formulario de login
  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/profile', { replace: true });
      }
    }
  }, [currentUser, navigate]);

  // Actualizar formulario cuando el usuario escriba (y limpiar errores anteriores)
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  // Manejar envío del formulario de login
  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(form.username, form.password);
    if (!success) {
      setError('Credenciales inválidas');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Iniciar sesión</h2>
        <Input
          label="Usuario"
          name="username"
          value={form.username}
          onChange={handleChange}
        />
        <Input
          label="Contraseña"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />
        {error && <p className="error-message">{error}</p>}
        <Button type="submit">Entrar</Button>
      </form>
    </div>
  );
}
