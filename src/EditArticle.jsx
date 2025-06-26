import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { editArticle } from './redux/articleSlice';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './EditArticle.css'; // Optional styling

const EditArticle = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const article = useSelector((state) =>
    state.article.list.find((a) => a.id === id)
  );

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setContent(article.content);
    }
  }, [article]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(editArticle({ id, title, content }));
navigate(`/articles/${id}`);
  };

  if (!article) return <p>Article not found</p>;

  return (
    <div className="editor-container">
      <h2>Edit Article</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="title-input"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Edit title"
          required
        />
        <ReactQuill
          value={content}
          onChange={setContent}
          placeholder="Edit content"
        />
        <button type="submit" className="submit-btn">Update Article</button>
      </form>
    </div>
  );
};

export default EditArticle;
