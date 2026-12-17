import React from 'react'
import { Link, useLocation } from 'react-router'

const Navbar = () => {
  const { pathname } = useLocation()

  return (
    <header className='site-header'>
      <nav className='site-nav' aria-label='Main navigation'>
        <Link to="/" className='brand'>
          <span>Anime List</span>
        </Link>

        <div className='nav-links'>
          <Link to="/" className='nav-link' aria-current={pathname === "/" ? "page" : undefined}>Collection</Link>
          <Link to="/watchlist" className='nav-link' aria-current={pathname === "/watchlist" ? "page" : undefined}>Watchlist</Link>
          <Link to="/search" className='nav-link' aria-current={pathname === "/search" ? "page" : undefined}>Search</Link>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
