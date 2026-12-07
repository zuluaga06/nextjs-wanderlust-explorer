import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Descubre Experiencias Únicas
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Wanderlust Explorer te lleva a través de aventuras inolvidables alrededor del mundo. Desde escaladas de montaña hasta experiencias gastronómicas, encuentra lo que hace latir tu corazón viajero.
              </p>
              <Link
                href="/experiences"
                className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-lg"
              >
                Comienza a Explorar →
              </Link>
            </div>

            {/* Right Visual */}
            <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl h-80 md:h-96 flex items-center justify-center text-white text-center p-8">
              <div>
                <div className="text-6xl mb-4">🌍</div>
                <p className="text-2xl font-bold">100+ Experiencias</p>
                <p className="text-lg mt-2 opacity-90">En más de 30 destinos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Explora por Categoría
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { name: 'Adventure', emoji: '🧗', color: 'from-orange-400 to-red-500' },
              { name: 'Culture', emoji: '🎭', color: 'from-purple-400 to-pink-500' },
              { name: 'Food', emoji: '🍽️', color: 'from-yellow-400 to-orange-500' },
              { name: 'Wellness', emoji: '🧘', color: 'from-green-400 to-teal-500' },
              { name: 'Nature', emoji: '🌲', color: 'from-blue-400 to-green-500' },
            ].map((cat) => (
              <Link
                key={cat.name}
                href={`/experiences?category=${cat.name}`}
                className="group"
              >
                <div
                  className={`bg-gradient-to-br ${cat.color} rounded-xl p-8 text-white text-center cursor-pointer hover:shadow-xl transition-all transform hover:scale-105`}
                >
                  <div className="text-5xl mb-3">{cat.emoji}</div>
                  <p className="text-xl font-semibold">{cat.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para tu próxima aventura?</h2>
          <p className="text-lg mb-8 opacity-90">
            Explora nuestras 100 experiencias seleccionadas en destinos inspiradores
          </p>
          <Link
            href="/experiences"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Ver Todas las Experiencias
          </Link>
        </div>
      </section>
    </div>
  );
}
