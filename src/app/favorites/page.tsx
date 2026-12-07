'use client';

import Link from 'next/link';
import { experiences } from '@/data/experiences';
import { useFavorites } from '@/context/FavoritesContext';
import { ExperienceCard } from '@/components/ExperienceCard';

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  const favoriteExperiences = experiences.filter((exp) => favorites.includes(exp.id));

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Mis Favoritos</h1>
          <p className="text-gray-600">
            {favorites.length > 0
              ? `Tienes ${favorites.length} experiencia${favorites.length !== 1 ? 's' : ''} guardada${favorites.length !== 1 ? 's' : ''}`
              : 'Aún no has guardado ninguna experiencia'}
          </p>
        </div>

        {/* Grid */}
        {favoriteExperiences.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteExperiences.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="mb-6">
              <span className="text-6xl">❤️</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No hay favoritos aún</h2>
            <p className="text-gray-600 mb-8">
              Comienza a explorar experiencias y guarda tus preferidas
            </p>
            <Link
              href="/experiences"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Explorar Experiencias
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
