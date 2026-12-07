'use client';

import Link from 'next/link';
import { Experience } from '@/types/experience';
import { useFavorites } from '@/context/FavoritesContext';

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(experience.id);

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (favorite) {
      removeFavorite(experience.id);
    } else {
      addFavorite(experience.id);
    }
  };

  return (
    <Link href={`/experiences/${experience.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow h-full cursor-pointer">
        {/* Image */}
        <div className="relative overflow-hidden h-48 bg-gray-200">
          <picture>
            <img
              src={experience.imageUrl}
              alt={experience.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </picture>
          
          {/* Favorite Button */}
          <button
            onClick={handleFavoriteToggle}
            className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
            type="button"
            aria-label="Guardar como favorito"
          >
            <span className={favorite ? 'text-red-500 text-xl' : 'text-gray-400 text-xl'}>
              {favorite ? '♥' : '♡'}
            </span>
          </button>

          {/* Category Badge */}
          <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {experience.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">
            {experience.title}
          </h3>
          
          <p className="text-gray-600 text-sm mb-2">{experience.destination}</p>
          
          <p className="text-gray-700 text-sm mb-3 line-clamp-2">
            {experience.description}
          </p>

          {/* Footer */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-yellow-500">★</span>
              <span className="text-sm font-semibold text-gray-900">
                {experience.rating}
              </span>
            </div>
            <span className="text-lg font-bold text-blue-600">
              ${experience.price}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
