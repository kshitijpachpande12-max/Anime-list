import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useCounter } from '../lib/motion';
import HoldButton from './HoldButton';

const SelectionToolbar = ({ items, onClear, onRemove, onToggle, busy }) => {
  const [confirming, setConfirming] = useState(false);
  const count = useCounter(items.length, 300);
  if (items.length === 0) return null;

  return (
    <div className='selection-toolbar' role='region' aria-label='Selection actions'>
      <div className='selection-stack' aria-label='Selected titles'>
        {items.slice(0, 4).map((anime, i) => (
          <button
            key={anime._id}
            type='button'
            className='selection-chip'
            style={{ '--chip-i': i }}
            onClick={() => onToggle(anime._id)}
            title={`Deselect ${anime.title}`}
            aria-label={`Deselect ${anime.title}`}
          >
            <img src={anime.img} alt='' />
          </button>
        ))}
        {items.length > 4 && <span className='selection-more'>+{items.length - 4}</span>}
      </div>
      <span className='selection-count' aria-live='polite'>
        <strong>{Math.round(count)}</strong> selected
      </span>
      <div className='selection-actions'>
        {confirming ? (
          <>
            <button type='button' className='btn btn-ghost btn-small' onClick={() => setConfirming(false)}>Cancel</button>
            <button type='button' className='btn btn-danger btn-small' disabled={busy} onClick={() => { onRemove(); setConfirming(false); }}>
              {busy ? 'Removing…' : 'Confirm remove'}
            </button>
          </>
        ) : (
          <>
            <button type='button' className='btn btn-ghost btn-small' onClick={() => { onClear(); setConfirming(false); }}>
              <X className='size-4' aria-hidden='true' /> Clear
            </button>
            <HoldButton
              label='Remove selected'
              holdingLabel='Hold to remove…'
              disabled={busy}
              className='btn-small'
              onHold={() => { onRemove(); setConfirming(false); }}
              onRequestConfirm={() => setConfirming(true)}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default SelectionToolbar;
