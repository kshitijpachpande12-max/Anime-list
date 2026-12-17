import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar.jsx';
import Animenotfound from '../components/Animenotfound.jsx';

const ratingLabel = (value) => {
  if (value === undefined || value === null || value === '') return 'Not rated';
  return `${value} / 10`;
};

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [animes, setAnimes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [view, setView] = useState('shelf');
  const [confirmingId, setConfirmingId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get('/Anime-list');
        const data = Array.isArray(res.data) ? res.data : [];
        setAnimes(data);
        setSelectedId(data[0]?._id ?? null);
      } catch (error) {
        console.error('error finding Animes', error);
        toast.error('Could not load your collection.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return animes;
    return animes.filter((a) => (a.title || '').toLowerCase().includes(q));
  }, [animes, filter]);

  useEffect(() => {
    if (!filtered.length) {
      setSelectedId(null);
      return;
    }
    if (!selectedId || !filtered.some((a) => a._id === selectedId)) {
      setSelectedId(filtered[0]._id);
    }
  }, [filtered, selectedId]);

  const selected = useMemo(
    () => filtered.find((a) => a._id === selectedId) || null,
    [filtered, selectedId]
  );

  const handleDelete = async (id) => {
    try {
      setBusyId(id);
      await api.delete(`/Anime-list/${id}`);
      setAnimes((prev) => prev.filter((a) => a._id !== id));
      setConfirmingId(null);
      toast.success('Removed from your collection.');
    } catch (error) {
      console.error(error);
      toast.error('Could not remove this title.');
    } finally {
      setBusyId(null);
    }
  };

  const onSpineKeyDown = (e, index) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    let nextIndex = index;
    if (e.key === 'ArrowRight') nextIndex = Math.min(filtered.length - 1, index + 1);
    if (e.key === 'ArrowLeft') nextIndex = Math.max(0, index - 1);
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = filtered.length - 1;
    const next = filtered[nextIndex];
    if (next) {
      setSelectedId(next._id);
      document.getElementById(`spine-${next._id}`)?.focus();
    }
  };

  return (
    <div className='site-shell'>
      <Navbar />

      <main className='page'>
        <div className='page-head'>
          <div>
            <p className='page-kicker'>Your collection</p>
            <h1 className='page-title'>The shelf</h1>
          </div>
          <p className='page-note'>Titles you have rated. Pick a spine to see the cover, notes, and rating.</p>
        </div>

        <div className='collection-bar' aria-label='Collection controls'>
          <div className='collection-meta'>
            <span className='meta-count'>{filtered.length}</span>
            <span className='meta-label'>
              {filtered.length === 1 ? 'title' : 'titles'}
              {filter.trim() ? ` matching “${filter.trim()}”` : ' on the shelf'}
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <label className='sr-only' htmlFor='collection-filter'>Filter collection</label>
            <input
              id='collection-filter'
              type='search'
              className='rating-input'
              style={{ width: 220, minHeight: 38 }}
              placeholder='Filter titles'
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
            <div className='view-toggle' role='group' aria-label='View'>
              <button type='button' className='view-btn' aria-pressed={view === 'shelf'} onClick={() => setView('shelf')}>Shelf</button>
              <button type='button' className='view-btn' aria-pressed={view === 'list'} onClick={() => setView('list')}>List</button>
            </div>
          </div>
        </div>

        {loading && (
          <div className='loading-state' role='status' aria-live='polite'>
            <span className='spinner' aria-hidden='true' />
            <span>Loading your collection…</span>
          </div>
        )}

        {!loading && animes.length === 0 && (
          <Animenotfound
            title='Nothing on this shelf yet'
            copy='Titles you rate will line up here. Search the catalogue to add the first one.'
            actionLabel='Find an anime'
            actionTo='/search'
          />
        )}

        {!loading && animes.length > 0 && filtered.length === 0 && (
          <div className='empty-state'>
            <span className='empty-mark' aria-hidden='true'>?</span>
            <h2 className='empty-title'>No matching titles</h2>
            <p className='empty-copy'>Nothing in your collection matches “{filter.trim()}”.</p>
            <button type='button' className='btn btn-secondary' onClick={() => setFilter('')}>Clear filter</button>
          </div>
        )}

        {!loading && filtered.length > 0 && view === 'shelf' && (
          <section className='shelf-wrap' aria-label='Shelf view'>
            <div className='shelf-rail-label'>
              <span>Collection</span>
              <span>{filtered.length} {filtered.length === 1 ? 'spine' : 'spines'}</span>
            </div>

            <div className='shelf' role='list' aria-label='Anime spines'>
              {filtered.map((anime, index) => {
                const isSelected = anime._id === selectedId;
                return (
                  <button
                    key={anime._id}
                    id={`spine-${anime._id}`}
                    role='listitem'
                    type='button'
                    className='spine'
                    aria-expanded={isSelected}
                    aria-controls='shelf-pullout'
                    aria-label={`${anime.title}, ${ratingLabel(anime.rating)}`}
                    onClick={() => { setSelectedId(anime._id); setConfirmingId(null); }}
                    onKeyDown={(e) => onSpineKeyDown(e, index)}
                  >
                    <img className='spine-art' src={anime.img} alt='' loading='lazy' />
                    <span className='spine-sheen' aria-hidden='true' />
                    <span className='spine-index' aria-hidden='true'>{String(index + 1).padStart(2, '0')}</span>
                    <span className='spine-title'>{anime.title}</span>
                    <span className='spine-rating' aria-hidden='true'>{anime.rating ?? '—'}</span>
                  </button>
                );
              })}
            </div>
            <div className='shelf-plank' aria-hidden='true' />

            {selected && (
              <article className='pullout' id='shelf-pullout' aria-live='polite' aria-label={`Details for ${selected.title}`}>
                <div className='pullout-media'>
                  <img src={selected.img} alt={`Cover for ${selected.title}`} />
                </div>
                <div className='pullout-body'>
                  <div className='pullout-top'>
                    <div>
                      <h2 className='pullout-title'>{selected.title}</h2>
                    </div>
                    <button type='button' className='pullout-close' onClick={() => setSelectedId(null)} aria-label='Close details'>
                      Close
                    </button>
                  </div>

                  <p className='pullout-synopsis'>{selected.synopsis || 'No synopsis available.'}</p>

                  <div className='pullout-fields'>
                    <div className='field'>
                      <span className='field-label'>Rating</span>
                      <span className='field-value rating-value'>{ratingLabel(selected.rating)}</span>
                    </div>
                  </div>

                  <div className='pullout-actions'>
                    <Link to={`/anime/${selected._id}`} className='btn btn-primary'>Open details</Link>
                    <div className='spacer' />
                    {confirmingId === selected._id ? (
                      <>
                        <span className='meta-label' style={{ fontSize: 13 }}>Remove this title?</span>
                        <button type='button' className='btn btn-danger btn-small' disabled={busyId === selected._id} onClick={() => handleDelete(selected._id)}>
                          {busyId === selected._id ? 'Removing…' : 'Remove'}
                        </button>
                        <button type='button' className='btn btn-ghost btn-small' onClick={() => setConfirmingId(null)}>Cancel</button>
                      </>
                    ) : (
                      <button type='button' className='btn btn-ghost' onClick={() => setConfirmingId(selected._id)}>Remove</button>
                    )}
                  </div>
                </div>
              </article>
            )}
          </section>
        )}

        {!loading && filtered.length > 0 && view === 'list' && (
          <section className='list-view' aria-label='List view'>
            {filtered.map((anime) => (
              <div className='list-row' key={anime._id}>
                <img className='list-thumb' src={anime.img} alt='' loading='lazy' />
                <div style={{ minWidth: 0 }}>
                  <h2 className='list-title'>{anime.title}</h2>
                  <p className='list-synopsis'>{anime.synopsis || 'No synopsis available.'}</p>
                </div>
                <div>
                  <span className='list-cell-label'>Rating</span>
                  <span className='list-rating'>{anime.rating ?? '—'}<span style={{ color: 'var(--ink-faint)', fontSize: 12 }}> / 10</span></span>
                </div>
                <div className='list-actions'>
                  <Link to={`/anime/${anime._id}`} className='list-link'>Open</Link>
                  {confirmingId === anime._id ? (
                    <>
                      <button type='button' className='btn btn-danger btn-small' disabled={busyId === anime._id} onClick={() => handleDelete(anime._id)}>
                        {busyId === anime._id ? 'Removing…' : 'Remove'}
                      </button>
                      <button type='button' className='btn btn-ghost btn-small' onClick={() => setConfirmingId(null)}>Cancel</button>
                    </>
                  ) : (
                    <button type='button' className='btn btn-ghost btn-small' onClick={() => setConfirmingId(anime._id)}>Remove</button>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
};

export default HomePage;
