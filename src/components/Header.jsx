import SearchBar from './SearchBar';
import logo from '../assets/celebrare-logo.webp';

/**
 * Header — styled to match Celebrare's website.
 * Green announcement top bar + white sticky nav with logo + tabs.
 */
export default function Header({
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  totalPhotos,
  favouriteCount,
}) {
  return (
    <>
      {/* ── Top announcement bar (Celebrare green) ── */}
      <div className="bg-brand-600 text-white text-center text-xs py-2 px-4 font-medium tracking-wide">
        ✨ Photo Gallery &nbsp;·&nbsp; Browse, Search & Save your favourite photos
      </div>

      {/* ── Main sticky nav ── */}
      <header className="sticky top-0 z-20 bg-white shadow-nav border-b border-celebrare-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">

          {/* Logo row */}
          <div className="flex items-center justify-between py-3 border-b border-celebrare-border/60">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src={logo} 
                alt="Celebrare" 
                className="h-8 md:h-10 w-auto mix-blend-multiply" 
              />
            </div>

            {/* Right: photo count + favourites badge */}
            <div className="flex items-center gap-3 text-sm text-celebrare-muted">
              <span className="hidden sm:inline">{totalPhotos} photos</span>
              {favouriteCount > 0 && (
                <span className="flex items-center gap-1 bg-rose-50 text-rose-500 border border-rose-200 px-3 py-1 rounded-full text-xs font-medium">
                  <svg className="w-3.5 h-3.5 fill-rose-500" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {favouriteCount} saved
                </span>
              )}
            </div>
          </div>

          {/* Nav row: search + tabs */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 py-3">
            {/* Search */}
            <SearchBar query={searchQuery} onChange={onSearchChange} />

            {/* Tab navigation */}
            <nav className="flex items-center gap-1 bg-gray-50 border border-celebrare-border p-1 rounded-full flex-shrink-0">
              <button
                id="tab-all"
                onClick={() => onTabChange('all')}
                className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === 'all' ? 'tab-active' : 'tab-inactive'
                }`}
              >
                All Photos
              </button>
              <button
                id="tab-favourites"
                onClick={() => onTabChange('favourites')}
                className={`flex items-center gap-1.5 px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === 'favourites' ? 'tab-active' : 'tab-inactive'
                }`}
              >
                <svg
                  className={`w-3.5 h-3.5 ${
                    activeTab === 'favourites'
                      ? 'fill-white stroke-white'
                      : 'fill-transparent stroke-current'
                  }`}
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Favourites
                {favouriteCount > 0 && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                    activeTab === 'favourites'
                      ? 'bg-white/25 text-white'
                      : 'bg-rose-100 text-rose-500'
                  }`}>
                    {favouriteCount}
                  </span>
                )}
              </button>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
