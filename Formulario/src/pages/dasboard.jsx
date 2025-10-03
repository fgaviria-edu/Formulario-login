import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  // Obtener el nombre del usuario desde localStorage
  const usuario = localStorage.getItem('usuario');

  // Función para cerrar sesión
  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    navigate('/login');
  };

  return (
    <div className="container text-center mt-5">
      <h1 className="text-success">Bienvenido, {usuario || 'Invitado'} 👋</h1>
      <p className="lead">Este es tu panel de control.</p>
      <button className="btn btn-danger mt-3" onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </div>
  );
}
