import React, { useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';
import { BookmarkPlus, Check, Plus, Star } from 'lucide-react';
import ActionButton from './ActionButton.jsx';
import { burstParticles, useSpotlight } from '../lib/motion.js';

const ratingState = (raw) => {
  if (raw === '') return { valid: false, message: 'Enter a rating from 0 to 10.', meter: 0 };
  const n = Number(raw);
  if (!Number.isFinite(n)) return { valid: false, message: 'Numbers only, 0–10.', meter: 0 };
  if (n < 0 || n > 10) return { valid: false, message: 'Rating must be between 0 and 10.', meter: 0 };
  return { valid: true, message: `${n} / 10 — ready to add.`, meter: n / 10 };
};

const SearchResult = ({ anime }) => {
  const [display, setDisplay] = useState(false);
  const [rating, setRating] = useState('');
  const [busy, setBusy] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [watchSaved, setWatchSaved] = useState(false);
  const spot = useSpotlight();
  const navigate = useNavigate();
  const title = anime.attributes?.titles?.en || anime.attributes?.canonicalTitle || 'Untitled';
  const synopsis = anime.attributes?.synopsis || 'No synopsis available.';
  const img = anime.attributes?.posterImage?.medium || anime.attributes?.posterImage?.original || '';
  const state = ratingState(rating);

  const handleAdd = async (e) => {
    if (!state.valid) {
      toast.error('Enter a rating from 0 to 10.');
      return;
    }
    const origin = e?.currentTarget;
    try {
      setBusy('add');
      await api.post('/Anime-list', { title, synopsis, img, rating: Number(rating) });
      burstParticles(origin, 22);
      toast.success('Added to your collection.');
      navigate('/');
    } catch (error) {
      toast.error('Could not add this title.');
      console.log(error);
    } finally {
      setBusy('');
    }
  };

  const handleWatchlist = async (e) => {
    const origin = e?.currentTarget;
    try {
      setBusy('watch');
      await api.post('/Anime-list/watchlist', { title, synopsis, img });
      setWatchSaved(true);
      burstParticles(origin, 12);
      toast.success('Saved to watchlist.');
    } catch (error) {
      toast.error('Could not save to watchlist.');
      console.log(error);
    } finally {
      setBusy('');
    }
  };

  return (
    <article className='anime-card' {...spot}>
      <div className='anime-media'>
        {img ? <img src={img} alt={`Cover for ${title}`} loading='lazy' /> : null}
      </div>
      <div className='anime-body'>
        <h3 className='anime-title'>{title}</h3>
        <p className={`anime-synopsis ${expanded ? '' : 'is-clamped'}`}>{synopsis}</p>
        {synopsis.length > 180 && (
          <button type='button' className='expand-link' aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
            {expanded ? 'Collapse' : 'Read more'}
          </button>
        )}
      </div>
      <div className='card-actions'>
        {!display ? (
          <ActionButton variant='secondary' magnetic onClick={() => setDisplay(true)}>
            <span className='icon-morph' aria-hidden='true'>
              <Plus className='size-4 icon-default' />
              <Star className='size-4 icon-alt' />
            </span>
            Add to collection
          </ActionButton>
        ) : (
          <div className='rating-group'>
            <div className='rating-row'>
              <input
                type='number'
                className={`rating-input ${rating !== '' ? (state.valid ? 'is-valid' : 'is-invalid') : ''}`}
                min={0}
                max={10}
                step='0.1'
                inputMode='decimal'
                aria-label={`Rating for ${title}`}
                aria-invalid={rating !== '' && !state.valid}
                aria-describedby={`feedback-${anime.id}`}
                placeholder='Rating 0–10'
                autoFocus
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              />
              <ActionButton variant='primary' disabled={busy === 'add' || !state.valid} onClick={handleAdd}>
                {busy === 'add' ? 'Saving…' : 'Save'}
              </ActionButton>
            </div>
            <span id={`feedback-${anime.id}`} className={`input-feedback ${rating !== '' ? (state.valid ? 'is-valid' : 'is-invalid') : ''}`}>
              {rating !== '' ? state.message : ' '}
            </span>
            <span className='rating-meter' aria-hidden='true'>
              <span className='rating-meter-fill' style={{ '--meter': state.meter }} />
            </span>
          </div>
        )}
        <button
          type='button'
          className={`btn btn-ghost ${watchSaved ? 'is-done' : ''}`}
          disabled={busy === 'watch' || watchSaved}
          onClick={handleWatchlist}
        >
          <span className='icon-morph' aria-hidden='true'>
            <BookmarkPlus className='size-4 icon-default' />
            <Check className='size-4 icon-alt' />
          </span>
          {busy === 'watch' ? 'Saving…' : watchSaved ? 'Saved to watchlist' : 'Save to watchlist'}
        </button>
      </div>
    </article>
  );
};

export default SearchResult;
