import { useEffect, useState } from 'react';
import { API_ENDPOINTS } from '../constants/config.js';
import { FALLBACK_CATEGORIES, FALLBACK_SERVICES } from '../constants/fallbackCatalog.js';
import { apiRequest } from '../helpers/apiClient.js';

export function useCatalog() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [usingOfflinePreview, setUsingOfflinePreview] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [catRes, svcRes] = await Promise.all([
          apiRequest(API_ENDPOINTS.catalog.categories),
          apiRequest(API_ENDPOINTS.catalog.services),
        ]);
        if (!active) return;
        if (catRes.categories?.length) setCategories(catRes.categories);
        if (svcRes.services?.length) {
          setServices(
            svcRes.services.map((s) => ({
              ...s,
              mrp: s.mrp ?? Math.round(Number(s.price) * 1.15),
              image_url:
                s.image_url ||
                FALLBACK_SERVICES.find((fb) => fb.category_slug === s.category_slug)?.image_url ||
                '/images/services/ac-service.jpg',
            }))
          );
        }
        setUsingOfflinePreview(false);
      } catch {
        if (!active) return;
        setUsingOfflinePreview(true);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return { categories, services, usingOfflinePreview };
}
