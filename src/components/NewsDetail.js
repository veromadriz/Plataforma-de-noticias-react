import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchArticle } from '../services/api';

export default function NewsDetail(){
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    fetchArticle(id)
      .then(data => { setArticle(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, [id]);

  if (loading) return <p>Cargando artículo…</p>;
  if (error) return <p>Error: {error}</p>;
  if (!article) return <p>Artículo no encontrado.</p>;

  return (
    <article className="article-detail container">
      <h2>{article.title}</h2>
      <p className="news-meta">{article.author} · {article.createdAt}</p>
      {article.imageUrl && <img src={article.imageUrl} alt={article.title} className="article-image" />}
      <div className="article-body">
        <p>{article.body}</p>
      </div>
    </article>
  );
}
