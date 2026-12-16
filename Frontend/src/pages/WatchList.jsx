import React, { useEffect, useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import Animenotfound from '../components/Animenotfound';
import Navbar from '../components/Navbar.jsx';
import WatchResult from '../components/WatchResult.jsx';

const Watchlist = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState([]);

  const fetchWatchlist = async () => {
    try {
      setLoading(true);

      const res = await api.get('/Anime-list/watchlist');

      setResult(res.data);
    } catch (error) {
      toast.error("Error in fetching anime");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  return (
    <div className='site-shell'>
      <Navbar />
      <main className='page'>
        <div className='page-head'>
          <div>
            <p className='page-kicker'>Up next</p>
            <h1 className='page-title'>Watchlist</h1>
          </div>
          <p className='page-note'>Titles you want to watch. Move one to your list when you are ready to rate it.</p>
        </div>

        {loading && (
          <div className='loading-state' role='status'>
            <span className='spinner' aria-hidden='true' />
            <span>Loading your watchlist…</span>
          </div>
        )}
        {!loading && result.length === 0 && <Animenotfound />}
        {!loading && result.length > 0 && (
          <div className='anime-grid'>
            {result.map((anime) => (
              <WatchResult key={anime._id} anime={anime} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Watchlist;
