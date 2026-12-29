import React, { useState } from 'react';
import { Link } from 'react-router';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import { ArrowRight, Star } from 'lucide-react';
import ActionButton from './ActionButton.jsx';
import HoldButton from './HoldButton.jsx';
import { showUndoToast } from './UndoToast.jsx';
import { useSpotlight } from '../lib/motion.js';

const Animecard = ({ anime, setAnimes }) => {
  const [confirming, setConfirming] = useState(false);
  const spot = useSpotlight();

  const handleDelete = async () => {
    try {
      await api.delete(`Anime-list/${anime._id}`);
      setAnimes((prev) => prev.filter((item) => item._id !== anime._id));
      showUndoToast(`Removed “${anime.title}”.`, async () => {
        await api.post('/Anime-list', {
          title: anime.title,
          synopsis: anime.synopsis,
          img: anime.img,
          rating: anime.rating,
        });
        const res = await api.get('/Anime-list');
        if (Array.isArray(res.data)) setAnimes(res.data);
      });
    } catch (error) {
      toast.error('Failed to remove Anime');
      console.error(error);
    }
  };

  return (
    <article className='anime-card' {...spot}>
      <Link to={`/anime/${anime._id}`} className='contents' aria-label={`Open ${anime.title}`}>
        <div className='anime-media'>
          <img src={anime.img} alt={anime.title} className='aspect-[4/5]' />
        </div>
        <div className='anime-body'>
          <h3 className='anime-title'>{anime.title}</h3>
          <p className='anime-synopsis is-clamped'>{anime.synopsis}</p>
        </div>
      </Link>
      <div className='anime-meta px-[18px] pb-[18px]'>
        <span className='rating'>
          <Star className='size-4' fill='currentColor' aria-hidden='true' />
          <span>{anime.rating ?? '—'}</span>
        </span>
        <ActionButton as='link' to={`/anime/${anime._id}`} variant='secondary' className='btn-small'>
          Open <ArrowRight className='size-3.5' aria-hidden='true' />
        </ActionButton>
        {confirming ? (
          <>
            <button type='button' className='btn btn-danger btn-small' onClick={handleDelete}>Confirm</button>
            <button type='button' className='btn btn-ghost btn-small' onClick={() => setConfirming(false)}>Cancel</button>
          </>
        ) : (
          <HoldButton onHold={handleDelete} onRequestConfirm={() => setConfirming(true)} label='Remove' className='btn-small' />
        )}
      </div>
    </article>
  );
};

export default Animecard;
