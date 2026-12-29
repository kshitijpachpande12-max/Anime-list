import React from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { AppProvider, DirectionPage } from './lib/AppContext.jsx';
import HomePage from './pages/HomePage.jsx';
import SearchAnime from './pages/SearchAnime.jsx';
import AnimeDetail from './pages/AnimeDetail.jsx';
import WatchList from './pages/WatchList.jsx';
import ThemePreview from './theme-preview/ThemePreview.jsx';

const App = () => {
  const { pathname } = useLocation();
  return (
    <AppProvider>
      <div data-theme="anime" className='site-shell'>
        <DirectionPage pathname={pathname}>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/search' element={<SearchAnime />} />
            <Route path='/anime/:id' element={<AnimeDetail />} />
            <Route path='/watchlist' element={<WatchList />} />
            <Route path='/theme-preview' element={<ThemePreview />} />
          </Routes>
        </DirectionPage>
      </div>
    </AppProvider>
  );
};

export default App;
