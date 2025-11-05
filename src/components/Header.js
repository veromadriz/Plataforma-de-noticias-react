import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components.css';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <h1 className="logo"><Link to="/">Plataforma de Noticias</Link></h1>
        <nav>
          <Link to="/">Inicio</Link>
          <Link to="/create">Crear</Link>
        </nav>
      </div>
    </header>
  );
}
