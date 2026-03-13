import { useState, useEffect } from 'react';

/**
 * Custom hook to fetch photos from Picsum Photos API.
 * Returns { photos, loading, error }.
 */
export function useFetchPhotos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchPhotos = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('https://picsum.photos/v2/list?page=2&limit=60');
        // const response = await fetch('https://picsum.photos/v2/list?limit=60');
        if (!response.ok) {
          throw new Error(`Failed to fetch photos (status ${response.status})`);
        }
        const data = await response.json();
        if (!cancelled) {
          setPhotos(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Something went wrong.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchPhotos();

    return () => {
      cancelled = true;
    };
  }, []);

  return { photos, loading, error };
}
