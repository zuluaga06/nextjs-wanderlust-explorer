'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { experiences } from '@/data/experiences';
import { useFavorites } from '@/context/FavoritesContext';

interface PageProps {
  params: {
    id: string;
  };
}

export default function ExperienceDetailPage({ params }: PageProps) {
  const { id } = params;
  const experience = experiences.find((exp) => exp.id === id);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    if (experience) {
      document.title = `${experience.title} | Wanderlust Explorer`;
    }
  }, [experience]);

  if (!experience) {
    return (
      <div className="min-h-screen bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Experiencia no encontrada</h1>
          <p className="text-gray-600 mb-8">
            La experiencia que buscas no existe o ha sido removida.
          </p>
          <Link
            href="/experiences"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Volver a Explorar
          </Link>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(experience.id);

  const handleFavoriteToggle = () => {
    if (favorite) {
      removeFavorite(experience.id);
    } else {
      addFavorite(experience.id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link
          href="/experiences"
          className="inline-block text-blue-600 hover:text-blue-700 font-semibold mb-6"
        >
          ← Volver a Explorar
        </Link>

        {/* Main Image */}
        <div className="relative overflow-hidden rounded-2xl h-96 mb-8 bg-gray-200">
          <picture>
            <img
              src={experience.imageUrl}
              alt={experience.title}
              className="w-full h-full object-cover"
            />
          </picture>
          <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full font-semibold">
            {experience.category}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{experience.title}</h1>

            {/* Destination and Rating */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 text-xl">★</span>
                <span className="text-lg font-semibold text-gray-900">{experience.rating}</span>
              </div>
              <span className="text-gray-600">{experience.destination}</span>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Descripción</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                {experience.description}
              </p>
              <p className="text-gray-600 leading-relaxed">
                Esta {experience.category.toLowerCase()} experiencia en {experience.destination} ofrece una oportunidad única de sumergirte en un viaje inolvidable. Con un precio de ${experience.price}, disfrutarás de una aventura curada y segura.
              </p>
            </div>

            {/* Additional Info */}
            <div className="bg-white rounded-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Información de la Experiencia</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Categoría</p>
                  <p className="text-gray-900 text-lg">{experience.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Destino</p>
                  <p className="text-gray-900 text-lg">{experience.destination}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Valoración</p>
                  <p className="text-gray-900 text-lg">{experience.rating} / 5</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-semibold">ID</p>
                  <p className="text-gray-900 text-lg">{experience.id}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Price Card */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6 sticky top-20">
              <p className="text-gray-600 text-sm mb-2">Precio</p>
              <p className="text-4xl font-bold text-blue-600 mb-6">${experience.price}</p>

              {/* Favorite Button */}
              <button
                onClick={handleFavoriteToggle}
                type="button"
                className={`w-full py-3 rounded-lg font-semibold transition-colors mb-4 ${
                  favorite
                    ? 'bg-red-100 text-red-600 hover:bg-red-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {favorite ? '❤️ Guardado en Favoritos' : '🤍 Guardar en Favoritos'}
              </button>

              {/* Back to Explore */}
              <Link
                href="/experiences"
                className="block text-center bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Ver Más Experiencias
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
