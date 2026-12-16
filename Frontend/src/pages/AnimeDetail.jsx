import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar.jsx';
import { ArrowLeftIcon, LoaderIcon, Star, Trash2Icon } from "lucide-react";

const AnimeDetail = () => {
  const [anime, setAnime] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchAnime = async () => {
      try {
        const res = await api.get(`Anime-list/${id}`);
        setAnime(res.data);
      } catch {
        toast.error("Error in fetching anime");
      } finally {
        setLoading(false);
      }
    }
    fetchAnime();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to remove this anime from your list?")) return;
    try {
      await api.delete(`/Anime-list/${id}`);
      toast.success("Anime removed successfully");
      navigate("/");
    } catch (error) {
      toast.error("Error in removing the anime");
      console.log(error);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await api.put(`/Anime-list/${id}`, anime);
      toast.success("Rating updated successfully");
      navigate("/");
    } catch (error) {
      toast.error("Cannot update the rating");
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
          <div className='loading-state' role='status'>
            <LoaderIcon className='animate-spin size-8 text-[var(--action)]' aria-hidden='true' />
            <span>Loading anime…</span>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className='site-shell'>
      <Navbar />
      <main className='page max-w-[860px]'>
        <div className='mb-7 flex flex-wrap items-center justify-between gap-3'>
          <Link to="/" className='btn btn-quiet'>
            <ArrowLeftIcon className='size-4' aria-hidden='true' />
            Back to your list
          </Link>
          <button type='button' onClick={handleDelete} className='btn btn-danger'>
            <Trash2Icon className='size-4' aria-hidden='true' />
            Remove anime
          </button>
        </div>

        <article className='detail-card'>
          <img src={anime.img} alt={anime.title} className='detail-image' />
          <div className='detail-body'>
            <h1 className='detail-title'>{anime.title}</h1>
            <p className='detail-synopsis'>{anime.synopsis}</p>

            <div className='mb-6'>
              <label className='field-label' htmlFor='anime-rating'>
                <span className='inline-flex items-center gap-2'>
                  Rating
                  <Star className='size-4 text-[var(--action)]' aria-hidden='true' />
                </span>
              </label>
              <input
                id='anime-rating'
                type='number'
                className='rating-input max-w-[180px]'
                value={anime.rating}
                placeholder='rating'
                onChange={(e) => setAnime({ ...anime, rating: e.target.value })}
              />
            </div>

            <div className='flex justify-end'>
              <button type='button' className='btn btn-primary' disabled={saving} onClick={handleSave}>
                {saving ? "Saving…" : "Save changes"}
              </button>
            </div>
          </div>
        </article>
      </main>
    </div>
  )
}

export default AnimeDetail
