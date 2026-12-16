import React from 'react'
import { Link, useLocation } from 'react-router'
import { Search } from "lucide-react"

const Navbar = () => {
  const { pathname } = useLocation()

  return (
    <header className='site-header'>
      <nav className='site-nav' aria-label='Main navigation'>
        <Link to="/" className='brand'>
          <span className='brand-mark' aria-hidden='true'>AL</span>
          <span>Anime List</span>
        </Link>

        <div className='nav-links'>
          <Link to="/" className='nav-link' aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
          <Link to="/watchlist" className='nav-link' aria-current={pathname === "/watchlist" ? "page" : undefined}>Watchlist</Link>
          <Link to="/search" className='btn btn-primary' aria-current={pathname === "/search" ? "page" : undefined}>
            <Search className="size-[18px]" aria-hidden='true' />
            <span>Search</span>
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
