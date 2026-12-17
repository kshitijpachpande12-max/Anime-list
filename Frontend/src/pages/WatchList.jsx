import React, { useEffect, useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import Animenotfound from '../components/Animenotfound';
import Navbar from '../components/Navbar.jsx';
import WatchResult from '../components/WatchResult.jsx';

const Watchlist = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState([]);

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        setLoading(true);
        const res = await api.get('/Anime-list/watchlist');
        setResult(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        toast.error('Could not load your watchlist.');
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchWatchlist();
  }, []);

  return (
    <div className='site-shell'>
      <Navbar />
      <main className='page'>
        <div className='page-head'>
          <div>
            <h1 className='page-title'>Watchlist</h1>
          </div>
          <p className='page-note'>Titles you saved to watch. Rate one to move it into your collection.</p>
        </div>

        {loading && (
          <div className='loading-state' role='status' aria-live='polite'>
            <span className='spinner' aria-hidden='true' />
            <span>Loading your watchlist…</span>
          </div>
        )}
        {!loading && result.length === 0 && (
          <Animenotfound
            title='Your watchlist is empty'
            copy='Save titles from search when you want to come back to them later.'
            actionLabel='Search anime'
            actionTo='/search'
          />
        )}
        {!loading && result.length > 0 && (
          <div className='anime-grid' aria-label='Watchlist titles'>
            {result.map((anime) => (
              <WatchResult key={anime._id} anime={anime} setResult={setResult} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Watchlist;

