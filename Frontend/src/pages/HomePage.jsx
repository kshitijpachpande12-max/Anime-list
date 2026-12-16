import React, { useEffect, useState } from 'react';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar.jsx';
import Animenotfound from '../components/Animenotfound.jsx';
import Animecard from '../components/Animecard.jsx';

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [animes, setAnimes] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get("/Anime-list");
        setAnimes(res.data);
      } catch {
        console.log("error finding Animes");
        toast.error("Error in finding animes");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [])

  return (
    <div className='site-shell'>
      <Navbar />

      <main className='page'>
        <div className='page-head'>
          <div>
            <p className='page-kicker'>Your collection</p>
            <h1 className='page-title'>Anime List</h1>
          </div>
          <p className='page-note'>Keep your rated anime together, and use the watchlist for what you want to see next.</p>
        </div>

        {loading && (
          <div className='loading-state' role='status'>
            <span className='spinner' aria-hidden='true' />
            <span>Loading your anime…</span>
          </div>
        )}
        {!loading && animes.length === 0 && <Animenotfound />}
        {!loading && animes.length > 0 && (
          <div className='anime-grid'>
            {animes.map((anime) => (
              <Animecard key={anime._id} anime={anime} setAnimes={setAnimes} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default HomePage
