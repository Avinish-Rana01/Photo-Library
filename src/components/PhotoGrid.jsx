import { useMemo, useState, useCallback } from 'react';
import PhotoCard from './PhotoCard';
import PhotoModal from './PhotoModal';

/**
 * PhotoGrid — responsive grid filtered via useMemo.
 */
export default function PhotoGrid({
  photos,
  searchQuery,
  favourites,
  onToggleFavourite,
  showFavouritesOnly,
}) {
  const filteredPhotos = useMemo(() => {
    let result = photos;

    if (showFavouritesOnly) {
      result = result.filter((p) => favourites.has(p.id));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((p) => p.author.toLowerCase().includes(q));
    }

    return result;
  }, [photos, searchQuery, favourites, showFavouritesOnly]);

  // Modal State
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  const handleCardClick = useCallback((photo) => {
    const index = filteredPhotos.findIndex(p => p.id === photo.id);
    if (index !== -1) setSelectedPhotoIndex(index);
  }, [filteredPhotos]);

  const handleCloseModal = useCallback(() => setSelectedPhotoIndex(null), []);

  const handleNextPhoto = useCallback(() => {
    if (filteredPhotos.length === 0) return;
    setSelectedPhotoIndex((prev) => (prev + 1) % filteredPhotos.length);
  }, [filteredPhotos.length]);

  const handlePrevPhoto = useCallback(() => {
    if (filteredPhotos.length === 0) return;
    setSelectedPhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  }, [filteredPhotos.length]);

  if (filteredPhotos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        {/* Empty leaf illustration */}
        <div className="w-20 h-20 rounded-full bg-brand-50 border border-celebrare-border flex items-center justify-center mb-4 text-4xl">
          🌿
        </div>
        <p className="text-celebrare-heading font-semibold text-lg">No photos found</p>
        <p className="text-celebrare-muted text-sm mt-1 max-w-xs">
          {showFavouritesOnly
            ? "You haven't saved any favourites yet. Click the ♥ on any photo to save it!"
            : `No results for "${searchQuery}". Try searching for a different author name.`}
        </p>
      </div>
    );
  }

  return (
    <div
      id="photo-grid"
      className="
        grid gap-5
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
      "
    >
      {filteredPhotos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          isFavourite={favourites.has(photo.id)}
          onToggleFavourite={onToggleFavourite}
          onClick={handleCardClick}
        />
      ))}

      {/* Render Modal if a photo is selected */}
      {selectedPhotoIndex !== null && filteredPhotos[selectedPhotoIndex] && (
        <PhotoModal
          photo={filteredPhotos[selectedPhotoIndex]}
          isFavourite={favourites.has(filteredPhotos[selectedPhotoIndex].id)}
          onClose={handleCloseModal}
          onNext={handleNextPhoto}
          onPrev={handlePrevPhoto}
          onToggleFavourite={onToggleFavourite}
        />
      )}
    </div>
  );
}
