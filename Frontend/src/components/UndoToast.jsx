import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Undo2, X } from 'lucide-react';

function UndoToast({ t, message, onUndo, duration = 7000 }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setLeaving(true), duration - 180);
    return () => clearTimeout(id);
  }, [duration]);

  const undo = () => {
    setLeaving(true);
    setTimeout(() => toast.dismiss(t.id), 160);
    onUndo?.();
  };

  return (
    <div className={`ink-toast ${leaving ? 'is-leaving' : ''}`} role='status'>
      <span className='ink-toast-bar' aria-hidden='true' style={{ animationDuration: `${duration}ms` }} />
      <span className='ink-toast-text'>{message}</span>
      <button type='button' className='ink-toast-undo' onClick={undo}>
        <Undo2 className='size-4' aria-hidden='true' />
        Undo
      </button>
      <button type='button' className='ink-toast-close' onClick={() => toast.dismiss(t.id)} aria-label='Dismiss'>
        <X className='size-3.5' aria-hidden='true' />
      </button>
    </div>
  );
}

export function showUndoToast(message, onUndo) {
  return toast.custom((t) => <UndoToast t={t} message={message} onUndo={onUndo} />);
}
