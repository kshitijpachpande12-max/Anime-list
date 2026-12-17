import React, { useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';

const SearchResult = ({ anime }) => {
  const [display, setDisplay] = useState(false);
  const [rating, setRating] = useState('');
  const [busy, setBusy] = useState('');

  const navigate = useNavigate();
  const title = anime.attributes?.titles?.en || anime.attributes?.canonicalTitle || 'Untitled';
  const synopsis = anime.attributes?.synopsis || 'No synopsis available.';
  const img = anime.attributes?.posterImage?.medium || anime.attributes?.posterImage?.original || '';

  const handleAdd = async () => {
    const value = Number(rating);
    if (rating === '' || Number.isNaN(value) || value < 0 || value > 10) {
      toast.error('Enter a rating from 0 to 10.');
      return;
    }
    try {
      setBusy('add');
      await api.post('/Anime-list', { title, synopsis, img, rating: value });
      toast.success('Added to your collection.');
      navigate('/');
    } catch (error) {
      toast.error('Could not add this title.');
      console.log(error);
    } finally {
      setBusy('');
    }
  };

  const handleWatchlist = async () => {
    try {
      setBusy('watch');
      await api.post('/Anime-list/watchlist', { title, synopsis, img });
      toast.success('Saved to watchlist.');
    } catch (error) {
      toast.error('Could not save to watchlist.');
      console.log(error);
    } finally {
      setBusy('');
    }
  };

  return (
    <article className='anime-card'>
      <div className='anime-media'>
        {img ? <img src={img} alt={`Cover for ${title}`} loading='lazy' /> : null}
      </div>
      <div className='anime-body'>
        <h3 className='anime-title'>{title}</h3>
        <p className='anime-synopsis'>{synopsis}</p>
      </div>
      <div className='card-actions'>
        {!display ? (
          <button type='button' className='btn btn-secondary' onClick={() => setDisplay(true)}>
            Add to collection
          </button>
        ) : (
          <div className='rating-row'>
            <input
              type='number'
              className='rating-input'
              min={0}
              max={10}
              step='0.1'
              inputMode='decimal'
              aria-label={`Rating for ${title}`}
              placeholder='Rating 0–10'
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            />
            <button type='button' className='btn btn-primary' disabled={busy === 'add'} onClick={handleAdd}>
              {busy === 'add' ? 'Saving…' : 'Save'}
            </button>
          </div>
        )}
        <button type='button' className='btn btn-ghost' disabled={busy === 'watch'} onClick={handleWatchlist}>
          {busy === 'watch' ? 'Saving…' : 'Save to watchlist'}
        </button>
      </div>
    </article>
  );
};

export default SearchResult;
