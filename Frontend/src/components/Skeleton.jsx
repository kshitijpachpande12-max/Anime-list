import React from 'react';

export function ShelfSkeleton({ count = 6 }) {
  return (
    <div className='skeleton-shelf' aria-hidden='true'>
      <div className='skeleton-line' style={{ width: '18%' }} />
      <div className='skeleton-spines'>
        {Array.from({ length: count }, (_, i) => (
          <div className='skeleton-spine' key={i}>
            <span className='skeleton-shimmer' />
          </div>
        ))}
      </div>
      <div className='skeleton-plank' />
    </div>
  );
}

export function CardsSkeleton({ count = 6 }) {
  return (
    <div className='anime-grid' aria-hidden='true'>
      {Array.from({ length: count }, (_, i) => (
        <div className='skeleton-card' key={i}>
          <div className='skeleton-media'><span className='skeleton-shimmer' /></div>
          <div className='skeleton-body'>
            <div className='skeleton-line' style={{ width: '78%' }} />
            <div className='skeleton-line' style={{ width: '96%' }} />
            <div className='skeleton-line' style={{ width: '62%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className='skeleton-detail' aria-hidden='true'>
      <div className='skeleton-media'><span className='skeleton-shimmer' /></div>
      <div className='skeleton-body'>
        <div className='skeleton-line' style={{ width: '65%', height: 34 }} />
        <div className='skeleton-line' style={{ width: '95%' }} />
        <div className='skeleton-line' style={{ width: '88%' }} />
        <div className='skeleton-line' style={{ width: '70%' }} />
        <div className='skeleton-line' style={{ width: 130, height: 42 }} />
      </div>
    </div>
  );
}
