import React from 'react';
import { Link } from 'react-router';

const Animenotfound = ({
  title = 'Nothing on this shelf yet',
  copy = 'Search the catalogue and add a title to your collection or watchlist.',
  actionLabel = 'Search anime',
  actionTo = '/search',
}) => {
  return (
    <div className='empty-state'>
      <span className='empty-mark' aria-hidden='true'>?</span>
      <h2 className='empty-title'>{title}</h2>
      <p className='empty-copy'>{copy}</p>
      <Link to={actionTo} className='btn btn-primary'>{actionLabel}</Link>
    </div>
  )
}

export default Animenotfound
