// components/Navbar.jsx
"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const pathname = usePathname();
  
  // Check conditions FIRST, before any hooks
  const isAuthPage = pathname === '/login' || pathname === '/signup';
  const isDashboardPage = pathname === '/dashboard';
  
  // If it's an auth page or dashboard, return null immediately (BEFORE hooks)
  if (isAuthPage || isDashboardPage) {
    return null;
  }

  // Now we can safely use hooks - this code only runs if we're NOT on auth/dashboard pages
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const userDropdownRef = useRef(null);
  const { user, logout } = useAuth(); // Assumed useAuth provides a clean logout function

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Collections', href: '/collections' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Threshold lowered for a quick transition to dark
      setIsScrolled(window.scrollY > 5); 
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setIsUserDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      setSearchQuery('');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setIsUserDropdownOpen(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getUserInitials = (displayName) => {
    if (!displayName) return 'U';
    return displayName
      .split(' ')
      .map(name => name[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      // Base dark background, slightly transparent and blurred
      isScrolled 
        ? 'bg-gray-900/90 backdrop-blur-lg shadow-xl border-b border-cyan-800/20' 
        : 'bg-gray-950/80 backdrop-blur-md' 
    }`}>
      
      {/* 1. HERO SECTION BACKGROUND EFFECT (Aqua Side Shades) */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Main dark background fill */}
        <div className="absolute inset-0 bg-gray-950"></div>
        
        {/* Subtle Aqua Shades on Sides - Narrow and Blurry */}
        {/* Left Shade */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-cyan-900/40 to-transparent blur-3xl opacity-50"></div>
        {/* Right Shade */}
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-cyan-900/40 to-transparent blur-3xl opacity-50"></div>
      </div>


      {/* 2. MAIN CONTENT WRAPPER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Updated to use Cyan/Purple gradient */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Storefront
              </span>
            </Link>
          </div>

          {/* Desktop Navigation - Updated Colors */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  pathname === item.href
                    ? 'text-cyan-400 bg-cyan-900/30' 
                    : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800/50' 
                }`}
              >
                {item.name}
                {pathname === item.href && (
                  <span className="absolute inset-x-2 -bottom-1 h-0.5 bg-cyan-400 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  className="w-48 pl-10 pr-4 py-2 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-sm transition-all duration-200 bg-gray-800 text-white placeholder-gray-500"
                />
              </div>
            </form>

            {/* User account with dropdown */}
            <div className="relative" ref={userDropdownRef}>
              <button 
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className={`flex items-center space-x-2 p-2 rounded-lg transition-all duration-200 group ${
                  isUserDropdownOpen 
                    ? 'text-cyan-400 bg-gray-800' 
                    : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800/50'
                }`}
              >
                {user ? (
                  <>
                    <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {getUserInitials(user.displayName)}
                    </div>
                    <span className="hidden sm:block text-sm font-medium">
                      {user.displayName?.split(' ')[0] || 'User'}
                    </span>
                  </>
                ) : (
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform text-gray-400 group-hover:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
              </button>

              {/* Dropdown Menu */}
              {isUserDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-xl border border-gray-700 py-2 z-50">
                  {user ? (
                    <>
                      <div className="px-4 py-3 border-b border-gray-700">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                            {getUserInitials(user.displayName)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-white truncate">
                              {user.displayName || 'User'}
                            </p>
                            <p className="text-xs text-gray-400 truncate">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <Link href="/dashboard" className="flex items-center px-4 py-3 text-sm text-gray-300 hover:bg-gray-700/50 hover:text-cyan-400 transition-colors group" onClick={() => setIsUserDropdownOpen(false)}>
                        <svg className="w-4 h-4 mr-3 text-gray-500 group-hover:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                        Dashboard
                      </Link>
                      
                      <Link href="/profile" className="flex items-center px-4 py-3 text-sm text-gray-300 hover:bg-gray-700/50 hover:text-cyan-400 transition-colors group" onClick={() => setIsUserDropdownOpen(false)}>
                        <svg className="w-4 h-4 mr-3 text-gray-500 group-hover:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        My Profile
                      </Link>
                      
                      <Link href="/orders" className="flex items-center px-4 py-3 text-sm text-gray-300 hover:bg-gray-700/50 hover:text-cyan-400 transition-colors group" onClick={() => setIsUserDropdownOpen(false)}>
                        <svg className="w-4 h-4 mr-3 text-gray-500 group-hover:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                        My Orders
                      </Link>
                      
                      <div className="border-t border-gray-700 pt-2">
                        <button onClick={handleLogout} className="w-full flex items-center px-4 py-3 text-sm text-red-400 hover:bg-red-900/50 transition-colors group">
                          <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                          Sign Out
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <Link href="/login" className="flex items-center px-4 py-3 text-sm text-gray-300 hover:bg-gray-700/50 hover:text-cyan-400 transition-colors group" onClick={() => setIsUserDropdownOpen(false)}>
                        <svg className="w-4 h-4 mr-3 text-gray-500 group-hover:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" /></svg>
                        Login
                      </Link>
                      
                      <Link href="/signup" className="flex items-center px-4 py-3 text-sm text-gray-300 hover:bg-gray-700/50 hover:text-cyan-400 transition-colors group" onClick={() => setIsUserDropdownOpen(false)}>
                        <svg className="w-4 h-4 mr-3 text-gray-500 group-hover:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <button className="relative p-2.5 rounded-lg text-gray-300 hover:text-cyan-400 hover:bg-gray-800/50 transition-all duration-200 group">
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {/* Vibrant Badge */}
              <span className="absolute -top-1 -right-1 bg-gradient-to-br from-cyan-500 to-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium shadow-md">
                3
              </span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2.5 rounded-lg text-gray-300 hover:text-cyan-400 hover:bg-gray-800/50 transition-all duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-700 bg-gray-900/90 backdrop-blur-md">
            <div className="px-2 pt-2 pb-4 space-y-1">
              {/* Mobile Search Bar */}
              <div className="px-4 py-2">
                <form onSubmit={handleSearchSubmit}>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search"
                      className="w-full pl-10 pr-4 py-2 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-sm bg-gray-800 text-white placeholder-gray-500"
                    />
                  </div>
                </form>
              </div>
              
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-4 py-3 rounded-lg text-base font-semibold transition-all duration-200 ${
                    pathname === item.href
                      ? 'text-cyan-400 bg-gray-800 border-l-4 border-cyan-400'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800 border-l-4 border-transparent'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile User Section */}
              {user ? (
                <div className="border-t border-gray-700 pt-4 mt-4">
                  <div className="px-4 py-2">
                    <p className="text-sm font-semibold text-white">{user.displayName}</p>
                    <p className="text-xs text-gray-400">{user.email}</p>
                  </div>
                  <Link href="/dashboard" className="block px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-gray-800 border-l-4 border-transparent" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                  <Link href="/profile" className="block px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-gray-800 border-l-4 border-transparent" onClick={() => setIsMenuOpen(false)}>My Profile</Link>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-red-400 hover:bg-red-900/50 border-l-4 border-transparent">Sign Out</button>
                </div>
              ) : (
                <div className="border-t border-gray-700 pt-4 mt-4">
                  <Link href="/login" className="block px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-gray-800 border-l-4 border-transparent" onClick={() => setIsMenuOpen(false)}>Login</Link>
                  <Link href="/signup" className="block px-4 py-3 text-gray-300 hover:text-cyan-400 hover:bg-gray-800 border-l-4 border-transparent" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;