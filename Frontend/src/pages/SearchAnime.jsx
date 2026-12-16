import React, { useCallback, useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import Animenotfound from '../components/Animenotfound';
import Navbar from '../components/Navbar.jsx';
import SearchResult from '../components/SearchResult.jsx';

const SearchAnime = () => {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState([]);

  const fetch = useCallback(async () => {
    if (!name.trim()) {
      setResult([]);
      return;
    }
    try {
      setLoading(true);
      const resposne = await api.get(`Anime-list/search/${encodeURIComponent(name)}`);
      setResult(resposne.data);
    } catch (error) {
      toast.error("Error in fetching anime");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    function Handle(e) {
      if (e.target.tagName === "INPUT" && e.target.name !== "search") {
        return;
      }
      e.preventDefault()
      if (e.key === "Backspace") {
        setName(prev => prev.slice(0, -1));
      } else if (e.key === "Enter") {
        fetch();
      } else if (e.key.length === 1) {
        setName(prev => prev + e.key);
      }
    };
    document.addEventListener("keydown", Handle);
    return () => {
      document.removeEventListener("keydown", Handle);
    };
  }, [fetch])

  return (
    <div className='site-shell'>
      <Navbar />
      <main className='page'>
        <div className='page-head'>
          <div>
            <p className='page-kicker'>Kitsu catalogue</p>
            <h1 className='page-title'>Search Anime</h1>
          </div>
          <p className='page-note'>Find a title, rate it, and add it to your list or watchlist.</p>
        </div>

        <form
          className='search-bar'
          onSubmit={(e) => {
            e.preventDefault();
            fetch();
          }}
        >
          <input
            className='search-input'
            placeholder='Search anime by title'
            name='search'
            aria-label='Search anime by title'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type='submit' className='btn btn-primary'>
            <Search className='size-[18px]' aria-hidden='true' />
            <span>{loading ? 'Searching…' : 'Search'}</span>
          </button>
        </form>

        <div className='mt-10'>
          {loading && (
            <div className='loading-state' role='status'>
              <span className='spinner' aria-hidden='true' />
              <span>Searching…</span>
            </div>
          )}
          {!loading && result.length === 0 && <Animenotfound />}
          {!loading && result.length > 0 && (
            <div className='anime-grid'>
              {result.map((anime) => (
                <SearchResult key={anime.id} anime={anime} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default SearchAnime
