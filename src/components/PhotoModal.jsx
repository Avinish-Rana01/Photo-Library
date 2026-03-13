import { useEffect, useCallback } from 'react';

export default function PhotoModal({
  photo,
  isFavourite,
  onClose,
  onNext,
  onPrev,
  onToggleFavourite,
}) {
  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrev]);

  // Prevent clicks inside the modal content from closing the modal
  const handleContentClick = (e) => e.stopPropagation();

  // High-resolution image url for modal
  const imageUrl = `https://picsum.photos/id/${photo.id}/1200/800`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8 animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Close button top right */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/70 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
        aria-label="Close modal"
      >
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Main modal container */}
      <div
        className="relative w-full max-w-5xl bg-celebrare-warm rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-full animate-in zoom-in-95 duration-200"
        onClick={handleContentClick}
      >
        {/* Image wrapper */}
        <div className="relative flex-1 bg-black/5 min-h-0 flex items-center justify-center overflow-hidden">
          <img
            src={imageUrl}
            alt={`Photo by ${photo.author}`}
            className="w-full h-full object-contain max-h-[70vh]"
          />

          {/* Navigation Arrows */}
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-md transition-all shadow-lg"
            aria-label="Previous photo"
          >
            <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-md transition-all shadow-lg"
            aria-label="Next photo"
          >
            <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Modal footer / details */}
        <div className="bg-white p-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-celebrare-border">
          <div className="flex items-center gap-4">
             {/* Author avatar */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-lg font-bold text-white shadow-sm">
              {photo.author.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-celebrare-heading leading-tight">
                {photo.author}
              </h2>
              <p className="text-sm text-celebrare-muted mt-0.5">Photo ID: #{photo.id}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button
              onClick={() => onToggleFavourite(photo.id)}
              className={`
                flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all shadow-sm
                ${isFavourite 
                  ? 'bg-rose-50 text-rose-500 border border-rose-200 hover:bg-rose-100' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }
              `}
            >
              <svg
                className={`w-5 h-5 ${isFavourite ? 'fill-rose-500 stroke-rose-400' : 'fill-transparent stroke-gray-400'}`}
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {isFavourite ? 'Saved to Favourites' : 'Add to Favourites'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
