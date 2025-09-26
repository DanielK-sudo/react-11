import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import PostsPage from "./pages/PostsPage";

export default function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Главная</Link> | <Link to="/posts">Посты</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Добро пожаловать!</h1>} />
        <Route path="/posts" element={<PostsPage />} />
      </Routes>
    </Router>
  );
}
