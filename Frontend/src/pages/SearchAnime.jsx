import React, { useCallback, useState } from 'react';
import { Check, Search } from 'lucide-react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import Animenotfound from '../components/Animenotfound';
import Navbar from '../components/Navbar.jsx';
import SearchResult from '../components/SearchResult.jsx';
import ActionButton from '../components/ActionButton.jsx';
import { CardsSkeleton } from '../components/Skeleton.jsx';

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

  const feedback = !name.trim()
    ? 'Type a title, then press Enter or Search.'
    : name.trim().length < 2
      ? 'Keep typing — at least 2 characters.'
      : `Ready to search Kitsu for “${name.trim()}”.`;

  return (
    <div className='site-shell'>
      <Navbar />
      <main className='page'>
        <div className='page-head'>
          <div>
            <p className='page-kicker'>KITSU CATALOGUE</p>
            <h1 className='page-title'>Find a title</h1>
          </div>
          <p className='page-note'>Search Kitsu. Rate a title to add it to your collection, or save it to your watchlist.</p>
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
            aria-describedby='search-feedback'
            autoComplete='off'
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <ActionButton variant='primary' magnetic disabled={loading} className='icon-morph-btn' type='submit'>
            <span className='icon-morph' aria-hidden='true'>
              <Search className='size-4 icon-default' />
              <Check className='size-4 icon-alt' />
            </span>
            <span>{loading ? 'Searching…' : 'Search'}</span>
          </ActionButton>
        </form>
        <p id='search-feedback' className='search-live' aria-live='polite'>{feedback}</p>

        <div style={{ marginTop: 20 }}>
          {loading && <CardsSkeleton count={6} />}

          {!loading && !searched && (
            <div key='search-idle' className='empty-state'>
              <span className='empty-mark' aria-hidden='true'>⌕</span>
              <h2 className='empty-title'>Search by title</h2>
              <p className='empty-copy'>Results come from Kitsu.</p>
            </div>
          )}
          {!loading && searched && result.length === 0 && (
            <Animenotfound
              key='search-none'
              title='No results'
              copy={`Nothing matched “${name.trim()}”. Try a different title.`}
              actionLabel='Clear search'
              actionTo='/search'
            />
          )}
          {!loading && result.length > 0 && (
            <div className='anime-grid' key='search-results' aria-label='Search results'>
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
