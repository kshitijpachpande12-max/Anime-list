import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, ChevronDown, ChevronUp, GripVertical, Layers, List, Plus, X } from 'lucide-react';
import api from '../lib/axios.js';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar.jsx';
import Animenotfound from '../components/Animenotfound.jsx';
import ActionButton from '../components/ActionButton.jsx';
import HoldButton from '../components/HoldButton.jsx';
import SelectionToolbar from '../components/SelectionToolbar.jsx';
import { ShelfSkeleton } from '../components/Skeleton.jsx';
import { showUndoToast } from '../components/UndoToast.jsx';
import { useCounter, useElasticOverscroll, useFlipList, useReducedMotion } from '../lib/motion.js';

const ratingLabel = (value) => {
  if (value === undefined || value === null || value === '') return 'Not rated';
  return `${value} / 10`;
};

const numericRating = (a) => {
  const n = Number(a?.rating);
  return Number.isFinite(n) ? n : -1;
};

function SwipeRow({
  anime,
  index,
  total,
  selected,
  onToggleSelect,
  onAskRemove,
  confirming,
  busy,
  onConfirmRemove,
  onCancelConfirm,
  onMove,
  dragProps,
  isDragging,
  isDragOver,
}) {
  const [swipe, setSwipe] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const ptr = useRef(null);
  const SWIPE_MAX = 112;

  const onPointerDown = (e) => {
    if (e.pointerType === 'touch' && false) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (e.target.closest('button, a, input')) return;
    ptr.current = { x: e.clientX, start: swipe, moved: false };
  };

  const onPointerMove = (e) => {
    if (!ptr.current) return;
    const dx = e.clientX - ptr.current.x;
    if (!ptr.current.moved && Math.abs(dx) < 6) return;
    ptr.current.moved = true;
    setSwiping(true);
    const next = Math.min(0, Math.max(-SWIPE_MAX, ptr.current.start + dx));
    setSwipe(next);
  };

  const endSwipe = () => {
    if (!ptr.current) return;
    ptr.current = null;
    setSwiping(false);
    setSwipe((x) => (x < -SWIPE_MAX * 0.45 ? -SWIPE_MAX : 0));
  };

  const style = {
    '--swipe-x': `${swipe}px`,
    '--swipe-opacity': String(Math.min(1, Math.abs(swipe) / (SWIPE_MAX * 0.7))),
  };

  return (
    <div
      className={`list-row ${swiping ? 'is-swiping' : ''} ${isDragging ? 'is-dragging' : ''} ${isDragOver ? 'is-drag-over' : ''}`}
      data-flip-key={anime._id}
      {...dragProps}
    >
      <div className='list-swipe-bg' aria-hidden='true'>Remove</div>
      <div
        className='list-row-content'
        style={style}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endSwipe}
        onPointerCancel={endSwipe}
        onPointerLeave={endSwipe}
      >
        <div className='list-leading'>
          <span
            className='drag-handle'
            draggable
            onDragStart={(e) => dragProps.onDragStart?.(e)}
            onDragEnd={(e) => dragProps.onDragEnd?.(e)}
            title='Drag to reorder'
            aria-hidden='true'
          >
            <GripVertical className='size-4' />
          </span>
          <button
            type='button'
            className='list-check'
            aria-pressed={selected}
            aria-label={`${selected ? 'Deselect' : 'Select'} ${anime.title}`}
            onClick={() => onToggleSelect(anime._id)}
          >
            <Check className='size-3.5' aria-hidden='true' />
          </button>
        </div>

        <img className='list-thumb' src={anime.img} alt='' loading='lazy' />

        <div className='list-meta-col' style={{ minWidth: 0 }}>
          <h2 className='list-title'>{anime.title}</h2>
          <p className='list-synopsis'>{anime.synopsis || 'No synopsis available.'}</p>
          <span className='list-rating-inline' aria-hidden='true'>{ratingLabel(anime.rating)}</span>
        </div>

        <div className='list-rating-col'>
          <span className='list-cell-label'>Rating</span>
          <span className='list-rating'>{anime.rating ?? '—'}<span style={{ color: 'var(--ink-faint)', fontSize: 12 }}> / 10</span></span>
          <span className='rating-meter' aria-hidden='true'>
            <span className='rating-meter-fill' style={{ '--meter': Math.max(0, Math.min(1, numericRating(anime) / 10)) }} />
          </span>
        </div>

        <div className='list-actions'>
          <button
            type='button'
            className='list-move'
            disabled={index === 0}
            onClick={() => onMove(anime._id, -1)}
            title='Move up'
            aria-label={`Move ${anime.title} up`}
          >
            <ArrowUp className='size-3.5' aria-hidden='true' />
          </button>
          <button
            type='button'
            className='list-move'
            disabled={index === total - 1}
            onClick={() => onMove(anime._id, 1)}
            title='Move down'
            aria-label={`Move ${anime.title} down`}
          >
            <ArrowDown className='size-3.5' aria-hidden='true' />
          </button>
          <Link to={`/anime/${anime._id}`} className='list-link'>Open</Link>
          {confirming ? (
            <>
              <button type='button' className='btn btn-danger btn-small' disabled={busy} onClick={() => onConfirmRemove(anime._id)}>
                {busy ? 'Removing…' : 'Confirm'}
              </button>
              <button type='button' className='btn btn-ghost btn-small' onClick={onCancelConfirm}>Cancel</button>
            </>
          ) : (
            <HoldButton
              className='btn-small'
              label='Remove'
              holdingLabel='Hold…'
              disabled={busy}
              onHold={() => onConfirmRemove(anime._id)}
              onRequestConfirm={onAskRemove}
            />
          )}
        </div>
      </div>
    </div>
  );
}

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [animes, setAnimes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [view, setView] = useState('shelf');
  const [confirmingId, setConfirmingId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState('rating-desc');
  const [customOrder, setCustomOrder] = useState(null);
  const [selectMode, setSelectMode] = useState(false);
  const [selection, setSelection] = useState([]);
  const [synopsisExpanded, setSynopsisExpanded] = useState(false);
  const [dragId, setDragId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);

  const reduced = useReducedMotion();
  const shelfRef = useRef(null);
  const tabsRef = useRef(null);
  const elastic = useElasticOverscroll(reduced);
  const displayCount = useCounter(animes.length);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get('/Anime-list');
        const data = Array.isArray(res.data) ? res.data : [];
        setAnimes(data);
        setCustomOrder(data.map((a) => a._id));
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
    const base = q ? animes.filter((a) => (a.title || '').toLowerCase().includes(q)) : animes;
    const list = [...base];
    if (sort === 'custom' && customOrder) {
      const rank = new Map(customOrder.map((id, i) => [id, i]));
      list.sort((a, b) => (rank.get(a._id) ?? 9999) - (rank.get(b._id) ?? 9999));
    } else if (sort === 'rating-asc') {
      list.sort((a, b) => numericRating(a) - numericRating(b));
    } else if (sort === 'title') {
      list.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    } else {
      list.sort((a, b) => numericRating(b) - numericRating(a));
    }
    return list;
  }, [animes, filter, sort, customOrder]);

  useEffect(() => {
    if (!filtered.length) {
      setSelectedId(null);
      return;
    }
    if (!selectedId || !filtered.some((a) => a._id === selectedId)) {
      setSelectedId(filtered[0]._id);
    }
  }, [filtered, selectedId]);

  useEffect(() => {
    setSelection((prev) => prev.filter((id) => animes.some((a) => a._id === id)));
  }, [animes]);

  // Animated tab indicator for Shelf / List toggle
  const [tabIndicator, setTabIndicator] = useState({ x: 0, w: 0 });
  useLayoutEffect(() => {
    const active = tabsRef.current?.querySelector('[aria-pressed="true"]');
    if (!active || !tabsRef.current) return;
    const cr = tabsRef.current.getBoundingClientRect();
    const ar = active.getBoundingClientRect();
    setTabIndicator({ x: ar.left - cr.left, w: ar.width });
  }, [view]);

  // Connected progress: 10 segments tied to the real ratings on the shelf
  const progressSegments = useMemo(() => {
    const rated = animes.map(numericRating).filter((n) => n >= 0);
    const avg = rated.length ? rated.reduce((s, n) => s + n, 0) / rated.length : 0;
    const segments = Array.from({ length: 10 }, (_, i) =>
      rated.length ? rated.filter((n) => n >= i + 1).length / rated.length : 0,
    );
    return { avg, segments, ratedCount: rated.length };
  }, [animes]);

  // FLIP reposition whenever order changes
  const listRef = useRef(null);
  useFlipList(listRef, `${view}:${sort}:${filtered.map((a) => a._id).join(',')}`);

  const restoreTitles = useCallback(async (removed) => {
    if (!removed.length) return;
    try {
      await Promise.all(
        removed.map((item) =>
          api.post('/Anime-list', {
            title: item.title,
            synopsis: item.synopsis,
            img: item.img,
            rating: item.rating,
          }),
        ),
      );
      const res = await api.get('/Anime-list');
      if (Array.isArray(res.data)) {
        setAnimes(res.data);
        setCustomOrder(res.data.map((a) => a._id));
      }
      toast.success('Restored to your collection.');
    } catch {
      toast.error('Could not restore those titles.');
    }
  }, []);

  const handleDelete = async (ids) => {
    const list = (Array.isArray(ids) ? ids : [ids]).map(String);
    if (!list.length) return;
    const removed = animes.filter((a) => list.includes(String(a._id)));
    try {
      setBusyId(list[0]);
      await Promise.all(list.map((id) => api.delete(`/Anime-list/${id}`)));
      setAnimes((prev) => prev.filter((a) => !list.includes(String(a._id))));
      setSelection((prev) => prev.filter((id) => !list.includes(String(id))));
      setConfirmingId(null);
      showUndoToast(
        removed.length === 1 ? `Removed “${removed[0].title}”.` : `Removed ${removed.length} titles.`,
        () => restoreTitles(removed),
      );
    } catch (error) {
      console.error(error);
      toast.error('Could not remove this title.');
    } finally {
      setBusyId(null);
    }
  };

  const toggleSelection = (id) => {
    setSelection((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const moveItem = (id, delta) => {
    setCustomOrder((prev) => {
      const base = prev && prev.length === animes.length ? [...prev] : animes.map((a) => a._id);
      const from = base.indexOf(id);
      const to = from + delta;
      if (from < 0 || to < 0 || to >= base.length) return base;
      [base[from], base[to]] = [base[to], base[from]];
      return base;
    });
    setSort('custom');
  };

  const reorder = (fromId, toId) => {
    if (!fromId || !toId || fromId === toId) return;
    setCustomOrder((prev) => {
      const base = prev && prev.length === animes.length ? [...prev] : animes.map((a) => a._id);
      const from = base.indexOf(fromId);
      const to = base.indexOf(toId);
      if (from < 0 || to < 0) return base;
      const [moved] = base.splice(from, 1);
      base.splice(to, 0, moved);
      return base;
    });
    setSort('custom');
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

  const scrollShelf = (dir) => {
    shelfRef.current?.scrollBy({ left: dir * 340, behavior: reduced ? 'auto' : 'smooth' });
  };

  const selected = useMemo(
    () => filtered.find((a) => a._id === selectedId) || null,
    [filtered, selectedId]
  );
  const selectedItems = useMemo(
    () => animes.filter((a) => selection.includes(a._id)),
    [animes, selection]
  );

  const emptyStateKey = loading
    ? 'loading'
    : animes.length === 0
      ? 'none'
      : filtered.length === 0
        ? 'no-match'
        : 'content';

  return (
    <div className='site-shell'>
      <Navbar />

      <main className='page'>
        <div className='page-head'>
          <div>
            <p className='page-kicker'>MY COLLECTION · ISSUE 01</p>
            <h1 className='page-title'>The shelf</h1>
          </div>
          <p className='page-note'>Select a spine to open a title. Hold a remove button to delete, or click it for an explicit confirmation.</p>
        </div>

        <div className='collection-bar' aria-label='Collection controls'>
          <div className='collection-meta'>
            <span className='meta-count'>{Math.round(displayCount)}</span>
            <span className='meta-label'>
              {animes.length === 1 ? 'title' : 'titles'}
              {filter.trim() ? ` matching “${filter.trim()}”` : ' on the shelf'}
            </span>
          </div>
          <div className='collection-controls'>
            <label className='sr-only' htmlFor='collection-filter'>Filter collection</label>
            <input
              id='collection-filter'
              type='search'
              className='rating-input toolbar-input'
              placeholder='Filter titles'
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-describedby='filter-feedback'
            />
            <div className='tab-bar' ref={tabsRef} role='group' aria-label='View'>
              <span className='tab-indicator' aria-hidden='true' style={{ width: `${tabIndicator.w}px`, transform: `translateX(${tabIndicator.x}px)` }} />
              <button type='button' className='tab-btn' aria-pressed={view === 'shelf'} onClick={() => setView('shelf')}>
                <span><Layers className='size-3.5 inline-block mr-1' aria-hidden='true' />Shelf</span>
              </button>
              <button type='button' className='tab-btn' aria-pressed={view === 'list'} onClick={() => setView('list')}>
                <span><List className='size-3.5 inline-block mr-1' aria-hidden='true' />List</span>
              </button>
            </div>
            <label className='sort-control'>
              <span>Sort</span>
              <select
                value={sort}
                aria-label='Sort collection'
                onChange={(e) => setSort(e.target.value)}
              >
                <option value='rating-desc'>Rating ↓</option>
                <option value='rating-asc'>Rating ↑</option>
                <option value='title'>Title A–Z</option>
                <option value='custom'>My order</option>
              </select>
              <ChevronDown className='size-3.5' aria-hidden='true' />
            </label>
            <button
              type='button'
              className='btn btn-secondary btn-small select-toggle'
              aria-pressed={selectMode}
              onClick={() => { setSelectMode((s) => !s); setSelection([]); }}
            >
              <Check className='size-3.5' aria-hidden='true' />
              Select
            </button>
          </div>
        </div>

        <span id='filter-feedback' className='sr-only' aria-live='polite'>
          {filter.trim() ? `${filtered.length} matching titles` : `${animes.length} titles on the shelf`}
        </span>

        {!loading && animes.length > 0 && (
          <div className='collection-progress' aria-label='Collection rating progress'>
            <span>Avg {progressSegments.avg.toFixed(1)} / 10</span>
            <div className='collection-progress-track'>
              {progressSegments.segments.map((fill, i) => (
                <span className='collection-progress-seg' key={i} title={`${i + 1}+: ${Math.round(fill * progressSegments.ratedCount)} titles`}>
                  <span style={{ '--seg': fill }} />
                </span>
              ))}
            </div>
            <span>{progressSegments.ratedCount} rated</span>
          </div>
        )}

        {loading && <ShelfSkeleton count={view === 'list' ? 5 : 7} />}

        {!loading && emptyStateKey !== 'content' && (
          <div key={emptyStateKey}>
            {animes.length === 0 && (
              <Animenotfound
                title='Nothing on this shelf yet'
                copy='Titles you rate will line up here. Search the catalogue to add the first one.'
                actionLabel='Find an anime'
                actionTo='/search'
              />
            )}
            {animes.length > 0 && filtered.length === 0 && (
              <div className='empty-state'>
                <span className='empty-mark' aria-hidden='true'>?</span>
                <h2 className='empty-title'>No matching titles</h2>
                <p className='empty-copy'>Nothing in your collection matches “{filter.trim()}”.</p>
                <button type='button' className='btn btn-secondary' onClick={() => setFilter('')}>Clear filter</button>
              </div>
            )}
          </div>
        )}

        {!loading && filtered.length > 0 && view === 'shelf' && (
          <section className='shelf-wrap' aria-label='Shelf view'>
            <div className='shelf-rail-label'>
              <span>{filtered.length} {filtered.length === 1 ? 'spine' : 'spines'} · use ← → to browse</span>
              <div className='shelf-nav'>
                <button type='button' className='shelf-nav-btn' onClick={() => scrollShelf(-1)} aria-label='Scroll shelf left'>
                  <ArrowLeft className='size-4' aria-hidden='true' />
                </button>
                <button type='button' className='shelf-nav-btn' onClick={() => scrollShelf(1)} aria-label='Scroll shelf right'>
                  <ArrowRight className='size-4' aria-hidden='true' />
                </button>
              </div>
            </div>

            <div
              className='shelf'
              ref={(node) => { shelfRef.current = node; elastic.attach(node); }}
              role='list'
              aria-label='Anime spines'
              onPointerDown={elastic.onPointerDown}
              onPointerMove={elastic.onPointerMove}
              onPointerUp={elastic.onPointerUp}
              onPointerCancel={elastic.onPointerCancel}
              onClickCapture={elastic.onClickCapture}
            >
              {filtered.map((anime, index) => {
                const isSelected = anime._id === selectedId;
                const isChecked = selection.includes(anime._id);
                return (
                  <div className='spine-slot' key={anime._id} role='listitem'>
                    <button
                      id={`spine-${anime._id}`}
                      type='button'
                      className='spine'
                      aria-expanded={isSelected}
                      aria-controls='shelf-pullout'
                      aria-label={`${anime.title}, ${ratingLabel(anime.rating)}`}
                      onClick={() => { setSelectedId(anime._id); setConfirmingId(null); setSynopsisExpanded(false); }}
                      onKeyDown={(e) => onSpineKeyDown(e, index)}
                    >
                      <img className='spine-art' src={anime.img} alt='' loading='lazy' />
                      <span className='spine-sheen' aria-hidden='true' />
                      <span className='spine-index' aria-hidden='true'>{String(index + 1).padStart(2, '0')}</span>
                      <span className='spine-title'>{anime.title}</span>
                      <span className='spine-rating' aria-hidden='true'>{anime.rating ?? '—'}</span>
                      <span className='spine-meter' aria-hidden='true'>
                        <span style={{ '--meter': Math.max(0, Math.min(1, numericRating(anime) / 10)) }} />
                      </span>
                    </button>
                    {selectMode && (
                      <button
                        type='button'
                        className='spine-select'
                        aria-pressed={isChecked}
                        aria-label={`${isChecked ? 'Deselect' : 'Select'} ${anime.title}`}
                        onClick={() => toggleSelection(anime._id)}
                      >
                        <Check className='size-3' aria-hidden='true' />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            <div className='shelf-plank' aria-hidden='true' />

            {selected && (
              <article className='pullout' id='shelf-pullout' key={selected._id} aria-live='polite' aria-label={`Details for ${selected.title}`}>
                <div className='pullout-media'>
                  <img src={selected.img} alt={`Cover for ${selected.title}`} />
                </div>
                <div className='pullout-body'>
                  <div className='pullout-top'>
                    <div>
                      <p className='pullout-kicker'>SELECTED TITLE · {ratingLabel(selected.rating)}</p>
                      <h2 className='pullout-title'>{selected.title}</h2>
                    </div>
                    <button type='button' className='pullout-close' onClick={() => setSelectedId(null)} aria-label='Close details'>
                      <X className='size-4 inline-block mr-1' aria-hidden='true' />Close
                    </button>
                  </div>

                  <p className={`pullout-synopsis ${synopsisExpanded ? '' : 'is-clamped'}`}>
                    {selected.synopsis || 'No synopsis available.'}
                  </p>
                  {(selected.synopsis || '').length > 180 && (
                    <button type='button' className='expand-link' aria-expanded={synopsisExpanded} onClick={() => setSynopsisExpanded((v) => !v)}>
                      {synopsisExpanded ? 'Collapse synopsis' : 'Expand synopsis'}
                      {synopsisExpanded ? <ChevronUp className='size-3 inline-block ml-1' aria-hidden='true' /> : <ChevronDown className='size-3 inline-block ml-1' aria-hidden='true' />}
                    </button>
                  )}

                  <div className='pullout-fields'>
                    <div className='field'>
                      <span className='field-label'>Rating</span>
                      <span className='field-value rating-value'>{ratingLabel(selected.rating)}</span>
                      <span className='rating-meter' aria-hidden='true'>
                        <span className='rating-meter-fill' style={{ '--meter': Math.max(0, Math.min(1, numericRating(selected) / 10)) }} />
                      </span>
                    </div>
                  </div>

                  <div className='pullout-actions'>
                    <ActionButton as='link' to={`/anime/${selected._id}`} variant='primary' magnetic>
                      Open details
                      <ArrowRight className='size-4' aria-hidden='true' />
                    </ActionButton>
                    <div className='spacer' />
                    {confirmingId === selected._id ? (
                      <>
                        <span className='meta-label' style={{ fontSize: 13 }}>Remove this title?</span>
                        <button type='button' className='btn btn-danger btn-small' disabled={busyId === selected._id} onClick={() => handleDelete(selected._id)}>
                          {busyId === selected._id ? 'Removing…' : 'Confirm remove'}
                        </button>
                        <button type='button' className='btn btn-ghost btn-small' onClick={() => setConfirmingId(null)}>Cancel</button>
                      </>
                    ) : (
                      <HoldButton
                        onHold={() => handleDelete(selected._id)}
                        onRequestConfirm={() => setConfirmingId(selected._id)}
                        disabled={busyId === selected._id}
                      />
                    )}
                  </div>
                </div>
              </article>
            )}
          </section>
        )}

        {!loading && filtered.length > 0 && view === 'list' && (
          <section className='list-view' aria-label='List view'>
            <div className='shelf-rail-label'>
              <span>Swipe a row left to remove · drag the handle or use ↑ ↓ to reorder (this session)</span>
            </div>
            <div ref={listRef}>
              {filtered.map((anime, index) => (
                <SwipeRow
                  key={anime._id}
                  anime={anime}
                  index={index}
                  total={filtered.length}
                  selected={selection.includes(anime._id)}
                  onToggleSelect={toggleSelection}
                  onAskRemove={(id) => setConfirmingId(id)}
                  confirming={confirmingId === anime._id}
                  busy={busyId === anime._id}
                  onConfirmRemove={(id) => handleDelete(id)}
                  onCancelConfirm={() => setConfirmingId(null)}
                  onMove={moveItem}
                  isDragging={dragId === anime._id}
                  isDragOver={dragOverId === anime._id && dragId !== anime._id}
                  dragProps={{
                    onDragStart: (e) => {
                      setDragId(anime._id);
                      e.dataTransfer.effectAllowed = 'move';
                      e.dataTransfer.setData('text/plain', anime._id);
                    },
                    onDragOver: (e) => { e.preventDefault(); setDragOverId(anime._id); },
                    onDragLeave: () => setDragOverId((cur) => (cur === anime._id ? null : cur)),
                    onDrop: (e) => {
                      e.preventDefault();
                      reorder(e.dataTransfer.getData('text/plain') || dragId, anime._id);
                      setDragId(null);
                      setDragOverId(null);
                    },
                    onDragEnd: () => { setDragId(null); setDragOverId(null); },
                  }}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <SelectionToolbar
        items={selectedItems}
        onClear={() => setSelection([])}
        onToggle={toggleSelection}
        busy={busyId !== null}
        onRemove={() => handleDelete(selection)}
      />
    </div>
  );
};

export default HomePage;
