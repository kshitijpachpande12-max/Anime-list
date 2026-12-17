import React, { useCallback, useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import Animenotfound from '../components/Animenotfound';
import Navbar from '../components/Navbar.jsx';
import SearchResult from '../components/SearchResult.jsx';

const SearchAnime = () => {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState([]);
  const [searched, setSearched] = useState(false);

  const fetch = useCallback(async (term) => {
    const q = (term ?? name).trim();
    if (!q) {
      setResult([]);
      setSearched(false);
      return;
    }
    try {
      setLoading(true);
      setSearched(true);
      const response = await api.get(`Anime-list/search/${encodeURIComponent(q)}`);
      setResult(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      toast.error('Search failed. Try again.');
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [name]);

  return (
    <div className='site-shell'>
      <Navbar />
      <main className='page'>
        <div className='page-head'>
          <div>
            <h1 className='page-title'>Find a title</h1>
          </div>
          <p className='page-note'>Search Kitsu, then add a title to your collection with a rating or save it to the watchlist.</p>
        </div>

        <form className='search-bar' role='search' onSubmit={(e) => { e.preventDefault(); fetch(); }}>
          <label className='sr-only' htmlFor='anime-search'>Search anime</label>
          <input
            id='anime-search'
            type='search'
            name='search'
            placeholder='Search by title'
            className='search-input'
            aria-label='Search anime'
            autoComplete='off'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type='submit' className='btn btn-primary' disabled={loading}>
            <Search className='size-[18px]' aria-hidden='true' />
            <span>{loading ? 'Searching…' : 'Search'}</span>
          </button>
        </form>

        <div style={{ marginTop: 28 }}>
          {loading && (
            <div className='loading-state' role='status' aria-live='polite'>
              <span className='spinner' aria-hidden='true' />
              <span>Searching the catalogue…</span>
            </div>
          )}
          {!loading && !searched && (
            <div className='empty-state'>
              <span className='empty-mark' aria-hidden='true'>⌕</span>
              <h2 className='empty-title'>Search the catalogue</h2>
              <p className='empty-copy'>Type a title to find anime from Kitsu.</p>
            </div>
          )}
          {!loading && searched && result.length === 0 && (
            <Animenotfound
              title='No results'
              copy={`Nothing matched “${name.trim()}”. Try a different title.`}
              actionLabel='Clear search'
              actionTo='/search'
            />
          )}
          {!loading && result.length > 0 && (
            <div className='anime-grid' aria-label='Search results'>
              {result.map((anime) => (
                <SearchResult key={anime.id} anime={anime} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SearchAnime;

