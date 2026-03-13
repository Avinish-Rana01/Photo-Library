import { useCallback, useState } from 'react';

/**
 * PhotoCard — styled to match Celebrare's clean, light aesthetic.
 * White card with soft green shadow and animated heart.
 */
export default function PhotoCard({ photo, isFavourite, onToggleFavourite, onClick }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [heartAnimating, setHeartAnimating] = useState(false);

  const imageUrl = `https://picsum.photos/id/${photo.id}/400/300`;

  const handleToggle = useCallback((e) => {
    e.stopPropagation(); // don't open modal when clicking favourite
    onToggleFavourite(photo.id);
    setHeartAnimating(true);
    setTimeout(() => setHeartAnimating(false), 300);
  }, [photo.id, onToggleFavourite]);

  return (
    <article 
      className="photo-card group animate-slide-up cursor-pointer"
      onClick={() => onClick && onClick(photo)}
    >
      {/* Image container */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
        {/* Skeleton */}
        {!imgLoaded && (
          <div className="absolute inset-0 skeleton" />
        )}

        <img
          src={imageUrl}
          alt={`Photo by ${photo.author}`}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={`
            w-full h-full object-cover
            transition-transform duration-500 ease-out
            group-hover:scale-105
            ${imgLoaded ? 'opacity-100' : 'opacity-0'}
          `}
        />

        {/* Gradient overlay on hover */}
        <div className="
          absolute inset-0
          bg-gradient-to-t from-black/30 via-transparent to-transparent
          opacity-0 group-hover:opacity-100 transition-opacity duration-300
        " />

        {/* Favourite button */}
        <button
          id={`fav-btn-${photo.id}`}
          onClick={handleToggle}
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className="
            absolute top-2.5 right-2.5
            w-8 h-8 flex items-center justify-center
            rounded-full bg-white/90 hover:bg-white
            shadow-sm hover:shadow
            border border-white/60
            transition-all duration-200 hover:scale-110 active:scale-95
          "
        >
          <svg
            className={`
              w-4 h-4 transition-all duration-200
              ${heartAnimating ? 'animate-heart-pop' : ''}
              ${isFavourite
                ? 'fill-rose-500 stroke-rose-400'
                : 'fill-transparent stroke-gray-400 group-hover:stroke-rose-400'
              }
            `}
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Card footer */}
      <div className="px-3.5 py-3 flex items-center gap-2.5">
        {/* Author avatar */}
        <div className="
          w-7 h-7 rounded-full flex-shrink-0
          bg-gradient-to-br from-brand-400 to-brand-600
          flex items-center justify-center
          text-xs font-bold text-white
        ">
          {photo.author.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-celebrare-heading truncate leading-tight">
            {photo.author}
          </p>
          <p className="text-xs text-celebrare-muted">#{photo.id}</p>
        </div>
        {isFavourite && (
          <span className="
            text-xs font-medium text-rose-500 bg-rose-50
            border border-rose-100 px-2 py-0.5 rounded-full flex-shrink-0
          ">
            ♥ Saved
          </span>
        )}
      </div>
    </article>
  );
}
