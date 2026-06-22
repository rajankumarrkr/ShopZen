/**
 * EmptyState.jsx
 *
 * Versatile empty / error state component.
 *
 * Props:
 *  - type    {'cart'|'search'|'error'}  determines icon + messaging
 *  - message {string}                   optional override message
 *  - onAction {fn}                      optional CTA callback
 *  - actionLabel {string}               CTA button text
 */

/* ── Inline SVG illustrations ─────────────────────────────────────────────── */
const CartIllustration = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-32 h-32 opacity-80">
    {/* Bag */}
    <rect x="20" y="45" width="80" height="55" rx="8" fill="url(#bg)" opacity="0.15" stroke="url(#gr)" strokeWidth="2"/>
    {/* Handle */}
    <path d="M45 45 C45 30 75 30 75 45" stroke="url(#gr)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    {/* Sad face */}
    <circle cx="52" cy="68" r="3" fill="#6366f1"/>
    <circle cx="68" cy="68" r="3" fill="#6366f1"/>
    <path d="M50 80 Q60 74 70 80" stroke="#8b5cf6" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <defs>
      <linearGradient id="gr" x1="20" y1="45" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366f1"/>
        <stop offset="1" stopColor="#8b5cf6"/>
      </linearGradient>
      <linearGradient id="bg" x1="20" y1="45" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366f1"/>
        <stop offset="1" stopColor="#8b5cf6"/>
      </linearGradient>
    </defs>
  </svg>
);

const SearchIllustration = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-32 h-32 opacity-80">
    <circle cx="52" cy="52" r="28" stroke="url(#sgr)" strokeWidth="2.5" fill="#6366f110"/>
    <line x1="72" y1="72" x2="95" y2="95" stroke="url(#sgr)" strokeWidth="3" strokeLinecap="round"/>
    <path d="M43 48 Q52 42 61 48" stroke="#6366f1" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <circle cx="46" cy="53" r="2.5" fill="#8b5cf6"/>
    <circle cx="58" cy="53" r="2.5" fill="#8b5cf6"/>
    <path d="M44 62 Q52 68 60 62" stroke="#8b5cf6" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <defs>
      <linearGradient id="sgr" x1="24" y1="24" x2="95" y2="95" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366f1"/>
        <stop offset="1" stopColor="#8b5cf6"/>
      </linearGradient>
    </defs>
  </svg>
);

const ErrorIllustration = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-32 h-32 opacity-80">
    <circle cx="60" cy="60" r="40" stroke="url(#egr)" strokeWidth="2.5" fill="#ef444410"/>
    <line x1="60" y1="38" x2="60" y2="68" stroke="#ef4444" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="60" cy="78" r="3" fill="#ef4444"/>
    <defs>
      <linearGradient id="egr" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ef4444"/>
        <stop offset="1" stopColor="#f97316"/>
      </linearGradient>
    </defs>
  </svg>
);

/* ── Config per type ──────────────────────────────────────────────────────── */
const CONFIG = {
  cart: {
    illustration: <CartIllustration />,
    title:        'Your cart is empty',
    subtitle:     'Looks like you haven\'t added anything yet. Go explore our products!',
    defaultLabel: 'Browse Products',
  },
  search: {
    illustration: <SearchIllustration />,
    title:        'No results found',
    subtitle:     'Try adjusting your search terms or browse a different category.',
    defaultLabel: 'Clear Filters',
  },
  error: {
    illustration: <ErrorIllustration />,
    title:        'Something went wrong',
    subtitle:     'We couldn\'t load the products. Please check your connection and try again.',
    defaultLabel: 'Try Again',
  },
};

/* ── Component ───────────────────────────────────────────────────────────── */
const EmptyState = ({
  type        = 'search',
  message,
  onAction,
  actionLabel,
}) => {
  const cfg = CONFIG[type] ?? CONFIG.search;

  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center animate-fade-in">
      {/* Glowing ring behind illustration */}
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-indigo-500/10 blur-2xl scale-150" />
        {cfg.illustration}
      </div>

      <h2 className="text-2xl font-bold text-white mb-3">{cfg.title}</h2>
      <p className="text-gray-400 max-w-sm leading-relaxed mb-8">
        {message ?? cfg.subtitle}
      </p>

      {onAction && (
        <button onClick={onAction} className="btn-primary px-8 py-3 text-base">
          {actionLabel ?? cfg.defaultLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
