import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import './articleDetail.css';

function ArticleDetail() {
  const { id } = useParams();
  const article = useSelector((state) =>
    state.article.list.find((a) => a.id === id)
  );

  if (!article) return <p className="not-found">Article not found</p>;

  return (
    <div className="article-detail-container">
      <Link to="/articles" className="back-link">← Back to Articles</Link>
      <h1 className="article-title">{article.title}</h1>
      <div
        className="article-content"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </div>
  );
}

export default ArticleDetail;
