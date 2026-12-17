import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar.jsx';
import { ArrowLeftIcon, LoaderIcon } from 'lucide-react';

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

  const handleSave = async () => {
    const value = Number(anime?.rating);
    if (anime?.rating === '' || anime?.rating === undefined || Number.isNaN(value) || value < 0 || value > 10) {
      toast.error('Enter a rating from 0 to 10.');
      return;
    }
    try {
      setSaving(true);
      await api.put(`/Anime-list/${id}`, { ...anime, rating: value });
      toast.success('Rating saved.');
      navigate('/');
    } catch (error) {
      toast.error('Could not save the rating.');
      console.log(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className='site-shell'>
        <Navbar />
        <main className='page'>
          <div className='loading-state' role='status' aria-live='polite'>
            <LoaderIcon className='animate-spin size-5 text-[var(--accent)]' aria-hidden='true' />
            <span>Loading title…</span>
          </div>
        </main>
      </div>
    );
  }

  if (!anime) {
    return (
      <div className='site-shell'>
        <Navbar />
        <main className='page'>
          <div className='empty-state'>
            <span className='empty-mark' aria-hidden='true'>?</span>
            <h2 className='empty-title'>Title not found</h2>
            <p className='empty-copy'>This title could not be loaded.</p>
            <Link to='/' className='btn btn-primary'>Back to collection</Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className='site-shell'>
      <Navbar />
      <main className='page max-w-[1120px]'>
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
                  {deleting ? 'Removing…' : 'Remove'}
                </button>
                <button type='button' className='btn btn-ghost' onClick={() => setConfirmingDelete(false)}>Cancel</button>
              </>
            ) : (
              <button type='button' onClick={() => setConfirmingDelete(true)} className='btn btn-danger'>
                Remove
              </button>
            )}
          </div>
        </div>

        <article className='detail-card'>
          <img src={anime.img} alt={`Cover for ${anime.title}`} className='detail-image' />
          <div className='detail-body'>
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
                className='rating-input max-w-[180px]'
                value={anime.rating ?? ''}
                placeholder='0–10'
                onChange={(e) => setAnime({ ...anime, rating: e.target.value })}
              />
            </div>

            <div className='flex flex-wrap items-center gap-3'>
              <button type='button' className='btn btn-primary' disabled={saving} onClick={handleSave}>
                {saving ? 'Saving…' : 'Save rating'}
              </button>
              <span className='meta-label' style={{ fontSize: 13 }}>Changes save to your collection.</span>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
};

export default AnimeDetail;

