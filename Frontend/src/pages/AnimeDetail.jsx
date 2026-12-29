import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar.jsx';
import ActionButton from '../components/ActionButton.jsx';
import HoldButton from '../components/HoldButton.jsx';
import { DetailSkeleton } from '../components/Skeleton.jsx';
import { ArrowLeftIcon } from 'lucide-react';
import { burstParticles } from '../lib/motion.js';

const ratingLabel = (value) => {
  if (value === undefined || value === null || value === '') return 'Not rated';
  return `${value} / 10`;
};

const ratingState = (raw) => {
  if (raw === '' || raw === undefined || raw === null) {
    return { valid: false, message: 'Enter a rating from 0 to 10.', meter: 0 };
  }
  const n = Number(raw);
  if (!Number.isFinite(n)) return { valid: false, message: 'Numbers only, 0–10.', meter: 0 };
  if (n < 0 || n > 10) return { valid: false, message: 'Rating must be between 0 and 10.', meter: 0 };
  return { valid: true, message: `${n} / 10 — ready to save.`, meter: n / 10 };
};

const AnimeDetail = () => {
  const [anime, setAnime] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchAnime = async () => {
      try {
        setLoading(true);
        const res = await api.get(`Anime-list/${id}`);
        setAnime(res.data);
      } catch (error) {
        console.log(error);
        toast.error('Could not load this title.');
      } finally {
        setLoading(false);
      }
    };
    fetchAnime();
  }, [id]);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await api.delete(`/Anime-list/${id}`);
      toast.success('Removed from your collection.');
      navigate('/');
    } catch (error) {
      toast.error('Could not remove this title.');
      console.log(error);
    } finally {
      setDeleting(false);
    }
  };

  const state = ratingState(anime?.rating);

  const handleSave = async (e) => {
    if (!state.valid) {
      toast.error('Enter a rating from 0 to 10.');
      return;
    }
    const origin = e?.currentTarget;
    try {
      setSaving(true);
      await api.put(`/Anime-list/${id}`, { ...anime, rating: Number(anime.rating) });
      burstParticles(origin, 22);
      toast.success('Rating saved.');
      navigate('/');
    } catch (error) {
      toast.error('Could not save the rating.');
      console.log(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className='site-shell'>
      <Navbar />
      <main className='page max-w-[1120px]'>
        {loading ? (
          <>
            <p className='page-kicker'>TITLE FILE</p>
            <DetailSkeleton />
          </>
        ) : !anime ? (
          <div className='empty-state'>
            <span className='empty-mark' aria-hidden='true'>?</span>
            <h2 className='empty-title'>Title not found</h2>
            <p className='empty-copy'>This title could not be loaded.</p>
            <ActionButton as='link' to='/' variant='primary' magnetic>Back to collection</ActionButton>
          </div>
        ) : (
          <>
            <div className='mb-7 flex flex-wrap items-center justify-between gap-3'>
              <Link to='/' className='btn btn-ghost'>
                <ArrowLeftIcon className='size-4' aria-hidden='true' />
                Back to collection
              </Link>
              <div className='flex flex-wrap items-center gap-2'>
                {confirmingDelete ? (
                  <>
                    <span className='meta-label' style={{ fontSize: 13 }}>Remove this title?</span>
                    <button type='button' onClick={handleDelete} className='btn btn-danger' disabled={deleting}>
                      {deleting ? 'Removing…' : 'Confirm remove'}
                    </button>
                    <button type='button' className='btn btn-ghost' onClick={() => setConfirmingDelete(false)}>Cancel</button>
                  </>
                ) : (
                  <HoldButton
                    onHold={handleDelete}
                    onRequestConfirm={() => setConfirmingDelete(true)}
                    disabled={deleting}
                  />
                )}
              </div>
            </div>

            <article className='detail-card'>
              <img src={anime.img} alt={`Cover for ${anime.title}`} className='detail-image' />
              <div className='detail-body'>
                <p className='page-kicker'>TITLE FILE · RATING {ratingLabel(anime.rating)}</p>
                <h1 className='detail-title'>{anime.title}</h1>
                <p className='detail-synopsis'>{anime.synopsis || 'No synopsis available.'}</p>

                <div className='mb-6'>
                  <label className='field-label' htmlFor='anime-rating'>Rating (0–10)</label>
                  <input
                    id='anime-rating'
                    type='number'
                    min={0}
                    max={10}
                    step='0.1'
                    inputMode='decimal'
                    className={`rating-input max-w-[180px] ${anime.rating !== '' ? (state.valid ? 'is-valid' : 'is-invalid') : ''}`}
                    value={anime.rating ?? ''}
                    placeholder='0–10'
                    aria-invalid={anime.rating !== '' && !state.valid}
                    aria-describedby='detail-rating-feedback'
                    onChange={(e) => setAnime({ ...anime, rating: e.target.value })}
                  />
                  <span id='detail-rating-feedback' className={`input-feedback ${anime.rating !== '' ? (state.valid ? 'is-valid' : 'is-invalid') : ''}`}>
                    {anime.rating !== '' ? state.message : ' '}
                  </span>
                  <span className='rating-meter' style={{ maxWidth: 180 }} aria-hidden='true'>
                    <span className='rating-meter-fill' style={{ '--meter': state.meter }} />
                  </span>
                </div>

                <div className='flex flex-wrap items-center gap-3'>
                  <ActionButton variant='primary' magnetic disabled={saving || !state.valid} onClick={handleSave}>
                    {saving ? 'Saving…' : 'Save rating'}
                  </ActionButton>
                  <span className='meta-label' style={{ fontSize: 13 }}>Changes save to your collection.</span>
                </div>
              </div>
            </article>
          </>
        )}
      </main>
    </div>
  );
};

export default AnimeDetail;
