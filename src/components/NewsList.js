import React, { useEffect, useState } from 'react';
import { fetchArticles } from '../services/api';
import NewsItem from './NewsItem';

export default function NewsList(){
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchArticles()
      .then(data => { if(mounted){ setArticles(data); setLoading(false); } })
      .catch(err => { if(mounted){ setError(err.message); setLoading(false); } });
    return () => { mounted = false; };
  }, []);

  if (loading) return <p>Cargando noticias...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!articles.length) return <p>No hay artículos aún.</p>;

  return (
    <section className="news-list">
      {articles.map(a => <NewsItem key={a.id} article={a} />)}
    </section>
  );
}
