'use client';

import Link from 'next/link';
import { useFavorites } from '@/context/FavoritesContext';

export default function ProfilePage() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Cover */}
          <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>

          {/* Profile Content */}
          <div className="px-6 md:px-12 py-8">
            {/* Avatar and Basic Info */}
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6 pb-8 border-b border-gray-200">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-5xl -mt-16 shadow-lg">
                🧑
              </div>

              {/* Info */}
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Alex Traveler</h1>
                <p className="text-gray-600 text-lg">📍 San Francisco, California</p>
              </div>
            </div>

            {/* Bio Section */}
            <div className="py-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Sobre Mí</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Soy un viajero apasionado que busca experiencias auténticas en cada rincón del mundo. Me encanta explorar nuevas culturas, probar gastronomía local y desafiarme en aventuras al aire libre. Wanderlust Explorer es mi compañero perfecto para descubrir los mejores lugares y experiencias.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 font-semibold mb-2">Viajes Completados</p>
                  <p className="text-3xl font-bold text-blue-600">27</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 font-semibold mb-2">Experiencias Favoritas</p>
                  <p className="text-3xl font-bold text-purple-600">{favorites.length}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 font-semibold mb-2">Categoría Favorita</p>
                  <p className="text-3xl font-bold text-green-600">Adventure</p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="py-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Información de Contacto</h2>
              <div className="space-y-3">
                <p className="text-gray-700">
                  <span className="font-semibold">Email:</span> alex.traveler@wanderlust.com
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Ubicación:</span> San Francisco, California, USA
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Miembro desde:</span> Enero 2024
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row gap-4">
              <Link
                href="/favorites"
                className="flex-1 text-center bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Ver Mis Favoritos ({favorites.length})
              </Link>
              <Link
                href="/experiences"
                className="flex-1 text-center bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                Explorar Más
              </Link>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Preferencias de Viaje</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="font-semibold text-gray-900 mb-2">Categorías Favoritas</p>
              <div className="flex flex-wrap gap-2">
                {['Adventure', 'Nature', 'Culture'].map((cat) => (
                  <span key={cat} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="font-semibold text-gray-900 mb-2">Destinos Visitados</p>
              <div className="flex flex-wrap gap-2">
                {['Japan', 'Peru', 'France'].map((dest) => (
                  <span key={dest} className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
                    {dest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
