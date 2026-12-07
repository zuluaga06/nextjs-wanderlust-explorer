'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SearchBar } from '@/components/SearchBar';
import { FilterBar } from '@/components/FilterBar';
import { ExperienceCard } from '@/components/ExperienceCard';
import { useExperiences } from '@/hooks/useExperiences';

function ExperiencesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [destination, setDestination] = useState(searchParams.get('destination') || '');

  const filteredExperiences = useExperiences(searchTerm, category, destination);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (category) params.set('category', category);
    if (destination) params.set('destination', destination);

    const queryString = params.toString();
    const newUrl = queryString ? `/experiences?${queryString}` : '/experiences';
    router.push(newUrl);
  }, [searchTerm, category, destination, router]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Explorar Experiencias</h1>
          <p className="text-gray-600">Descubre aventuras increíbles alrededor del mundo</p>
        </div>

        {/* Search Bar */}
        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        {/* Filter Bar */}
        <FilterBar
          selectedCategory={category}
          onCategoryChange={setCategory}
          selectedDestination={destination}
          onDestinationChange={setDestination}
        />

        {/* Results Count */}
        <div className="mb-6 text-gray-600">
          <p className="text-sm">
            Mostrando <span className="font-semibold text-gray-900">{filteredExperiences.length}</span> experiencia{filteredExperiences.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Grid */}
        {filteredExperiences.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredExperiences.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600 font-semibold">No se encontraron resultados</p>
            <p className="text-gray-500 mt-2">Intenta cambiar tus filtros de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExperiencesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 py-8">Cargando...</div>}>
      <ExperiencesContent />
    </Suspense>
  );
}
