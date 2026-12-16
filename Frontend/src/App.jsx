import React from 'react';
import { Route, Routes } from 'react-router';
import HomePage from "./pages/HomePage.jsx";
import SearchAnime from './pages/SearchAnime.jsx';
import AnimeDetail from './pages/AnimeDetail.jsx';
import WatchList from './pages/WatchList.jsx';

const App = () => {
  return (
    <div data-theme="anime" className="site-shell">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchAnime />} />
        <Route path="/anime/:id" element={<AnimeDetail />} />
        <Route path="/watchlist" element={<WatchList />} />
      </Routes>
    </div>
  )
}

export default App
