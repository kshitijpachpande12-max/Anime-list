import React, { useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { ArrowRight, Check, Plus, Star } from 'lucide-react';
import ActionButton from './ActionButton.jsx';
import HoldButton from './HoldButton.jsx';
import { showUndoToast } from './UndoToast.jsx';
import { burstParticles, useSpotlight } from '../lib/motion.js';

const ratingState = (raw) => {
  if (raw === '') return { valid: false, message: 'Enter a rating from 0 to 10.', meter: 0 };
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0 || n > 10) return { valid: false, message: 'Rating must be between 0 and 10.', meter: 0 };
  return { valid: true, message: `${n} / 10 — ready to add.`, meter: n / 10 };
};

const WatchResult = ({ anime, setResult }) => {
  const [display, setDisplay] = useState(false);
  const [rating, setRating] = useState('');
  const [busy, setBusy] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const spot = useSpotlight();
  const state = ratingState(rating);

  const restore = async (item) => {
    try {
      await api.post('/Anime-list/watchlist', {
        title: item.title,
        synopsis: item.synopsis,
        img: item.img,
      });
      const res = await api.get('/Anime-list/watchlist');
      if (Array.isArray(res.data)) setResult(res.data);
      toast.success('Restored to watchlist.');
    } catch {
      toast.error('Could not restore this title.');
    }
  };

  const handleAdd = async (e) => {
    if (!state.valid) {
      toast.error('Enter a rating from 0 to 10.');
      return;
    }
    const origin = e?.currentTarget;
    try {
      setBusy('add');
      await api.post('/Anime-list', {
        title: anime.title,
        synopsis: anime.synopsis,
        img: anime.img,
        rating: Number(rating),
      });
      await api.delete(`/Anime-list/watchlist/${anime._id}`);
      burstParticles(origin, 22);
      setResult((prev) => prev.filter((item) => item._id !== anime._id));
      toast.success('Added to your collection.');
    } catch (error) {
      toast.error('Could not add this title.');
      console.log(error);
    } finally {
      setBusy('');
    }
  };

  const handleRemove = async () => {
    try {
      setBusy('remove');
      await api.delete(`/Anime-list/watchlist/${anime._id}`);
      setResult((prev) => prev.filter((item) => item._id !== anime._id));
      showUndoToast(`Removed “${anime.title}” from watchlist.`, () => restore(anime));
    } catch (error) {
      toast.error('Could not remove this title.');
      console.log(error);
    } finally {
      setBusy('');
    }
  };

  return (
    <article className='anime-card' {...spot}>
      <div className='anime-media'>
        <img src={anime.img} alt={`Cover for ${anime.title}`} loading='lazy' />
      </div>
      <div className='anime-body'>
        <h3 className='anime-title'>{anime.title}</h3>
        <p className={`anime-synopsis ${expanded ? '' : 'is-clamped'}`}>{anime.synopsis || 'No synopsis available.'}</p>
        {(anime.synopsis || '').length > 180 && (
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
            Rate and add to collection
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
                aria-label={`Rating for ${anime.title}`}
                aria-invalid={rating !== '' && !state.valid}
                aria-describedby={`feedback-${anime._id}`}
                placeholder='Rating 0–10'
                autoFocus
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              />
              <ActionButton variant='primary' disabled={busy === 'add' || !state.valid} onClick={handleAdd}>
                {busy === 'add' ? 'Saving…' : 'Save'}
                <ArrowRight className='size-4' aria-hidden='true' />
              </ActionButton>
            </div>
            <span id={`feedback-${anime._id}`} className={`input-feedback ${rating !== '' ? (state.valid ? 'is-valid' : 'is-invalid') : ''}`}>
              {rating !== '' ? state.message : ' '}
            </span>
            <span className='rating-meter' aria-hidden='true'>
              <span className='rating-meter-fill' style={{ '--meter': state.meter }} />
            </span>
          </div>
        )}
        {confirming ? (
          <div className='inline-confirm'>
            <span className='meta-label'>Remove this title?</span>
            <button type='button' className='btn btn-danger btn-small' disabled={busy === 'remove'} onClick={handleRemove}>
              {busy === 'remove' ? 'Removing…' : 'Confirm remove'}
            </button>
            <button type='button' className='btn btn-ghost btn-small' onClick={() => setConfirming(false)}>Cancel</button>
          </div>
        ) : (
          <HoldButton
            label='Remove from watchlist'
            holdingLabel='Hold to remove…'
            disabled={busy === 'remove' || busy === 'add'}
            onHold={handleRemove}
            onRequestConfirm={() => setConfirming(true)}
          />
        )}
      </div>
    </article>
  );
};

export default WatchResult;
