import React from 'react';
import '../styles/components.css';

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container">© {new Date().getFullYear()} Plataforma de Noticias</div>
    </footer>
  );
}
