'use client';

import { useMemo } from 'react';
import { experiences } from '@/data/experiences';

interface FilterBarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedDestination: string;
  onDestinationChange: (destination: string) => void;
}

export function FilterBar({
  selectedCategory,
  onCategoryChange,
  selectedDestination,
  onDestinationChange,
}: FilterBarProps) {
  const categories = ['Adventure', 'Culture', 'Food', 'Wellness', 'Nature'];

  const destinations = useMemo(() => {
    const dests = [...new Set(experiences.map((exp) => exp.destination))];
    return dests.sort();
  }, []);

  return (
    <div className="mb-6 grid gap-4 md:grid-cols-2">
      {/* Category Filter */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Categoría
        </label>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Todas las categorías</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Destination Filter */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Destino
        </label>
        <select
          value={selectedDestination}
          onChange={(e) => onDestinationChange(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Todos los destinos</option>
          {destinations.map((dest) => (
            <option key={dest} value={dest}>
              {dest}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
