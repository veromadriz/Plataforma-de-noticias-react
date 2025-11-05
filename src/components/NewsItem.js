import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components.css';

export default function NewsItem({ article }){
  return (
    <article className="news-card">
      {article.imageUrl && <img src={article.imageUrl} alt={article.title} className="news-image" />}
      <div className="news-body">
        <h3 className="news-title"><Link to={`/article/${article.id}`}>{article.title}</Link></h3>
        <p className="news-meta">{article.author} · {article.createdAt}</p>
        <p className="news-excerpt">{article.body?.slice(0, 180)}{article.body && article.body.length > 180 ? '…' : ''}</p>
      </div>
    </article>
  );
}
