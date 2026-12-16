import React from 'react';
import { Link } from 'react-router';
import { Sparkles } from 'lucide-react';

const Animenotfound = () => {
  return (
    <div className='empty-state'>
      <span className='empty-mark' aria-hidden='true'>
        <Sparkles className='size-6' />
      </span>
      <h2 className='empty-title'>There are no animes in your list</h2>
      <p className='empty-copy'>Search for an anime and add it to your list or watchlist.</p>
      <Link to="/search" className='btn btn-primary'>Add your first anime</Link>
    </div>
  )
}

export default Animenotfound
