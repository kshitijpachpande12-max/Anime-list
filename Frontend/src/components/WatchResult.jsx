import React, { useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';

const WatchResult = ({ anime, setResult }) => {
  const [display, setDisplay] = useState(false);
  const [rating, setRating] = useState('');
  const [busy, setBusy] = useState('');

  const handleAdd = async (id) => {
    const value = Number(rating);
    if (rating === '' || Number.isNaN(value) || value < 0 || value > 10) {
      toast.error('Enter a rating from 0 to 10.');
      return;
    }
    try {
      setBusy('add');
      await api.post('/Anime-list', {
        title: anime.title,
        synopsis: anime.synopsis,
        img: anime.img,
        rating: value,
      });
      await api.delete(`/Anime-list/watchlist/${id}`);
      setResult((prev) => prev.filter((item) => item._id !== id));
      toast.success('Added to your collection.');
    } catch (error) {
      toast.error('Could not add this title.');
      console.log(error);
    } finally {
      setBusy('');
    }
  };

  const handleRemove = async (id) => {
    try {
      setBusy('remove');
      await api.delete(`/Anime-list/watchlist/${id}`);
      setResult((prev) => prev.filter((item) => item._id !== id));
      toast.success('Removed from watchlist.');
    } catch (error) {
      toast.error('Could not remove this title.');
      console.log(error);
    } finally {
      setBusy('');
    }
  };

  return (
    <article className='anime-card'>
      <div className='anime-media'>
        <img src={anime.img} alt={`Cover for ${anime.title}`} loading='lazy' />
      </div>
      <div className='anime-body'>
        <h3 className='anime-title'>{anime.title}</h3>
        <p className='anime-synopsis'>{anime.synopsis || 'No synopsis available.'}</p>
      </div>
      <div className='card-actions'>
        {!display ? (
          <button type='button' className='btn btn-secondary' onClick={() => setDisplay(true)}>
            Rate and add to collection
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
              aria-label={`Rating for ${anime.title}`}
              placeholder='Rating 0–10'
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            />
            <button type='button' className='btn btn-primary' disabled={busy === 'add'} onClick={() => handleAdd(anime._id)}>
              {busy === 'add' ? 'Saving…' : 'Save'}
            </button>
          </div>
        )}
        <button type='button' className='btn btn-ghost' disabled={busy === 'remove'} onClick={() => handleRemove(anime._id)}>
          {busy === 'remove' ? 'Removing…' : 'Remove from watchlist'}
        </button>
      </div>
    </article>
  );
};

export default WatchResult;
