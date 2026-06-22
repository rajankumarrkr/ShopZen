/**
 * Loader.jsx
 *
 * Renders a responsive grid of animated skeleton cards
 * to fill the screen while products are being fetched.
 *
 * Props:
 *  - count {number} how many skeleton cards to show (default 8)
 */

/* ── Single skeleton card ─────────────────────────────────────────────────── */
const SkeletonCard = () => (
  <div className="bg-[#1a1b2e] border border-[#2a2b3d] rounded-2xl overflow-hidden">
    {/* Image placeholder */}
    <div className="h-56 skeleton" />

    <div className="p-5 space-y-3">
      {/* Category badge */}
      <div className="skeleton h-4 w-24 rounded-full" />
      {/* Title line 1 */}
      <div className="skeleton h-4 w-full rounded" />
      {/* Title line 2 */}
      <div className="skeleton h-4 w-3/4 rounded" />
      {/* Description */}
      <div className="skeleton h-3 w-5/6 rounded" />
      <div className="skeleton h-3 w-2/3 rounded" />

      {/* Rating */}
      <div className="flex gap-1 pt-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton w-4 h-4 rounded-sm" />
        ))}
      </div>

      {/* Price + button */}
      <div className="flex items-center justify-between pt-2">
        <div className="skeleton h-7 w-20 rounded" />
        <div className="skeleton h-10 w-32 rounded-xl" />
      </div>
    </div>
  </div>
);

/* ── Loader grid ─────────────────────────────────────────────────────────── */
const Loader = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {Array.from({ length: count }, (_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default Loader;
