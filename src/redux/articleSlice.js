import { createSlice, nanoid } from '@reduxjs/toolkit';

const storedArticles = JSON.parse(localStorage.getItem('articles')) || [];
const articleSlice = createSlice({
  name: 'article',
  initialState: {
    list: storedArticles,
  },
  reducers: {
   publishArticle: (state, { payload }) => {
  const { title, content } = payload;
  const newArticle = {
    id: nanoid(),
    title,
    content,
    createdAt: new Date().toISOString(),
  };
  state.list.push(newArticle);
  localStorage.setItem('articles', JSON.stringify(state.list));
},

      deleteArticle: (state, action) => {
      state.list = state.list.filter(article => article.id !== action.payload);
      localStorage.setItem('articles', JSON.stringify(state.list));
    },
    editArticle: (state, action) => {
      const { id, title, content } = action.payload;
      const index = state.list.findIndex(article => article.id === id);
      if (index !== -1) {
state.list[index] = {
  ...state.list[index],
  title,
  content,
  updatedAt: new Date().toISOString()
};
        localStorage.setItem('articles', JSON.stringify(state.list));
      }
    }
  },
});

export const { publishArticle,editArticle,deleteArticle } = articleSlice.actions;
export default articleSlice.reducer;
