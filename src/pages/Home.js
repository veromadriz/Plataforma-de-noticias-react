import React from 'react';
import NewsList from '../components/NewsList';

export default function Home(){
  return (
    <div className="home container">
      <h2>Últimas noticias</h2>
      <NewsList />
    </div>
  );
}
