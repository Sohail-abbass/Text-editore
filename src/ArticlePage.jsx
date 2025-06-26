import React, { useState } from "react";
import Header from "./Header";
import Editor from "./Editor";
import { useDispatch } from "react-redux";
import { publishArticle } from "./redux/articleSlice";
import { useNavigate } from "react-router-dom";

const ArticlePage = () => {
 const [article, setArticle] = useState({
  title: "",
  content: ""
});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlePublish = () => {
    console.log("is our button submitting");
dispatch(publishArticle(article));
    console.log('we have value of title and content',article);
    navigate("/articles");
  };

  return (
    <>
    
      <Header onPublish={handlePublish} />
     <Editor content={article} setContent={setArticle} />


    </>
  );
};

export default ArticlePage;
