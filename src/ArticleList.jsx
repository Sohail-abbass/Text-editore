import React from 'react';
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from 'react-router-dom';
import { deleteArticle } from './redux/articleSlice';
import './articleList.css';

const ArticleList = () => {
  const articles = useSelector((state) => state.article.list || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const handleDelete=(id)=>{
    if(window.confirm("Are your sure you want to delete this article?")){
      dispatch(deleteArticle(id))
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  return (
    <div className="article-list-container">
      <h2 className="list-title">📚 Published Articles</h2>
      <Link to='/' >back</Link>
      {articles.length === 0 ? (
        <p className="no-articles">No articles yet.</p>
      ) : (
        <ul className="article-list">
          {articles.map((article, index) => (
            <li key={article.id} className="article-item">
              <span className="article-index">{index+1}.</span>
              <Link to={`/articles/${article.id}`} className="article-link">
                {article.title}
              </Link>
              <div className="article-actions">
                <button onClick={() => handleEdit(article.id)} className="edit-btn">Edit</button>
                <button onClick={() => handleDelete(article.id)} className="delete-btn">Delete</button>

                {/* <Link to {`/edit/${article.id}`} >Edit</Link> */}
                <Link to={`/articles/${article.id}`} className="view-btn">View</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ArticleList;
