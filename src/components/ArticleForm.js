import React, { useState } from 'react';
import { createArticle } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function ArticleForm(){
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function onSubmit(e){
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const created = await createArticle({ title, body, author });
      navigate(`/article/${created.id}`);
    } catch (err) {
      setError(err.message || 'Error al crear artículo');
    } finally { setLoading(false); }
  }

  return (
    <form className="article-form" onSubmit={onSubmit}>
      <label>
        Título
        <input value={title} onChange={e => setTitle(e.target.value)} required />
      </label>

      <label>
        Autor
        <input value={author} onChange={e => setAuthor(e.target.value)} />
      </label>

      <label>
        Contenido
        <textarea value={body} onChange={e => setBody(e.target.value)} required />
      </label>

      {error && <p className="form-error">{error}</p>}
      <button type="submit" disabled={loading}>{loading ? 'Creando…' : 'Crear artículo'}</button>
    </form>
  );
}
