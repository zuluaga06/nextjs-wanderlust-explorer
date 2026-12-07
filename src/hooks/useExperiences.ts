import { useMemo } from 'react';
import { experiences } from '@/data/experiences';
import { Experience } from '@/types/experience';

export function useExperiences(
  searchTerm: string = '',
  category: string = '',
  destination: string = ''
): Experience[] {
  return useMemo(() => {
    let filtered = [...experiences];

    // Filter by search term (title)
    if (searchTerm.trim()) {
      try {
        const regex = new RegExp(searchTerm, 'i');
        filtered = filtered.filter((exp) => regex.test(exp.title));
      } catch {
        // If regex is invalid, fall back to empty results
        return [];
      }
    }

    // Filter by category
    if (category && category !== '') {
      filtered = filtered.filter((exp) => exp.category === category);
    }

    // Filter by destination (city or country)
    if (destination.trim()) {
      try {
        const regex = new RegExp(destination, 'i');
        filtered = filtered.filter((exp) => regex.test(exp.destination));
      } catch {
        // If regex is invalid, fall back to empty results
        return [];
      }
    }

    return filtered;
  }, [searchTerm, category, destination]);
}
