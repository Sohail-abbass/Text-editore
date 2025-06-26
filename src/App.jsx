import { BrowserRouter, Routes, Route } from "react-router-dom";
import ArticlePage from "./ArticlePage";
import ArticleList from "./ArticleList";
import ArticleDetail from "./ArticleDetail";
import EditArticle from "./EditArticle";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ArticlePage />} />
        <Route path="/articles" element={<ArticleList />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
        <Route path="/edit/:id" element={<EditArticle />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
