import { useReducer, useState, useCallback, useEffect } from 'react';
import { useFetchPhotos } from './hooks/useFetchPhotos';
import {
  favouritesReducer,
  loadFavouritesFromStorage,
  saveFavouritesToStorage,
} from './reducers/favouritesReducer';
import Header from './components/Header';
import PhotoGrid from './components/PhotoGrid';
import LoadingGrid from './components/LoadingGrid';
import logo from './assets/celebrare-logo.webp';

export default function App() {
  // ── Data fetching ───────────────────────────────────────────────────────────
  const { photos, loading, error } = useFetchPhotos();

  // ── Favourites (useReducer + localStorage) ──────────────────────────────────
  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    undefined,
    () => loadFavouritesFromStorage()
  );

  useEffect(() => {
    saveFavouritesToStorage(favourites);
  }, [favourites]);

  const handleToggleFavourite = useCallback((id) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: id });
  }, []);

  // ── Search ──────────────────────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('');
  const handleSearchChange = useCallback((value) => setSearchQuery(value), []);

  // ── Tabs ────────────────────────────────────────────────────────────────────
  const [activeTab, setActiveTab] = useState('all');
  const handleTabChange = useCallback((tab) => setActiveTab(tab), []);

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-celebrare-warm">
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        totalPhotos={photos.length}
        favouriteCount={favourites.size}
      />

      {/* Page hero strip */}
      <div className="bg-white border-b border-celebrare-border py-6 px-4 text-center mb-8 shadow-sm">
        <p className="text-xs font-medium text-brand-600 uppercase tracking-widest mb-1">
          🌿 Curated Collection
        </p>
        <h1 className="text-2xl md:text-3xl font-semibold text-celebrare-heading">
          Browse Our Photo Gallery
        </h1>
        <p className="text-sm text-celebrare-muted mt-1">
          Discover and save beautiful photos from our collection
        </p>
      </div>

      <main className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        {/* Error state */}
        {error && (
          <div className="flex items-center gap-3 p-4 mb-8 rounded-xl bg-red-50 border border-red-200 text-red-600">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-medium text-sm">Failed to load photos</p>
              <p className="text-xs text-red-400 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && <LoadingGrid />}

        {/* Photo grid */}
        {!loading && !error && (
          <PhotoGrid
            photos={photos}
            searchQuery={searchQuery}
            favourites={favourites}
            onToggleFavourite={handleToggleFavourite}
            showFavouritesOnly={activeTab === 'favourites'}
          />
        )}
      </main>

      {/* Footer — Celebrare style */}
      <footer className="bg-brand-600 text-white mt-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <img 
              src={logo} 
              alt="Celebrare" 
              className="h-8 brightness-0 invert opacity-90" 
            />
          </div>
          <p className="text-brand-100 text-xs">
            Copyright (c) 2024 Avinish Rana. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
