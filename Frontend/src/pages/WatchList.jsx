import React, { useEffect, useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import Animenotfound from '../components/Animenotfound';
import Navbar from '../components/Navbar.jsx';
import WatchResult from '../components/WatchResult.jsx';
import { CardsSkeleton } from '../components/Skeleton.jsx';
import { useCounter } from '../lib/motion.js';

const Watchlist = () => {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState([]);
  const displayCount = useCounter(result.length);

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
            <p className='page-kicker'>FOR LATER · ISSUE 01</p>
            <h1 className='page-title'>Watchlist</h1>
          </div>
          <p className='page-note'>Rate a title to move it into your collection. Hold a remove button to delete, or click it to confirm.</p>
        </div>

        {!loading && result.length > 0 && (
          <div className='collection-bar'>
            <div className='collection-meta'>
              <span className='meta-count'>{Math.round(displayCount)}</span>
              <span className='meta-label'>{result.length === 1 ? 'title' : 'titles'} saved for later</span>
            </div>
          </div>
        )}

        {loading && <CardsSkeleton count={4} />}
        {!loading && result.length === 0 && (
          <Animenotfound
            title='Your watchlist is empty'
            copy='Save titles from search when you want to come back to them later.'
            actionLabel='Search anime'
            actionTo='/search'
          />
        )}
        {!loading && result.length > 0 && (
          <div className='anime-grid' key='watchlist-content' aria-label='Watchlist titles'>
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
