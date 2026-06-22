/**
 * Navbar.jsx
 *
 * Fixed top navigation bar with:
 *  - ShopZen brand logo
 *  - Home and Cart links with active-state highlighting
 *  - Animated cart item count badge
 *  - Smooth backdrop-blur glass effect
 */

import { Link, useLocation } from 'react-router-dom';
import useCart from '../hooks/useCart';

/* ─── SVG Icon components (inline, no extra dependency) ─────────────────── */
const IconBag = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

const IconHome = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const IconZap = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

/* ─── Navbar ─────────────────────────────────────────────────────────────── */
const Navbar = () => {
  const { totalItems } = useCart();
  const { pathname }   = useLocation();

  const navLink = (to, label, Icon) => {
    const active = pathname === to;
    return (
      <Link
        to={to}
        className={`relative flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm
                    transition-all duration-200 ease-in-out
                    ${active
                      ? 'bg-indigo-500/20 text-indigo-400'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
      >
        <Icon />
        <span className="hidden sm:inline">{label}</span>

        {/* Cart badge */}
        {to === '/cart' && totalItems > 0 && (
          <span className="absolute -top-1.5 -right-1.5
                           min-w-[20px] h-5 px-1
                           bg-gradient-to-r from-indigo-500 to-purple-600
                           text-white text-[10px] font-bold rounded-full
                           flex items-center justify-center
                           animate-scale-in shadow-lg shadow-indigo-500/40">
            {totalItems > 99 ? '99+' : totalItems}
          </span>
        )}
      </Link>
    );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50
                    bg-[#12131f]/90 backdrop-blur-xl
                    border-b border-[#2a2b3d]">
      <div className="section-container">
        <div className="flex items-center justify-between h-16">

          {/* ── Brand ── */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl
                            bg-gradient-to-br from-indigo-500 to-purple-600
                            flex items-center justify-center
                            shadow-lg shadow-indigo-500/30
                            group-hover:shadow-indigo-500/50
                            transition-shadow duration-300">
              <IconZap size={17} />
            </div>
            <span className="text-xl font-bold tracking-tight
                             bg-gradient-to-r from-indigo-400 to-purple-400
                             bg-clip-text text-transparent">
              ShopZen
            </span>
          </Link>

          {/* ── Nav links ── */}
          <div className="flex items-center gap-1">
            {navLink('/',     'Home', IconHome)}
            {navLink('/cart', 'Cart', IconBag)}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
