# Wanderlust Explorer

Wanderlust Explorer es una plataforma web moderna para descubrir y explorar experiencias de viaje únicas alrededor del mundo. Permite a los usuarios buscar, filtrar y descubrir experiencias en diferentes categorías: aventura, cultura, gastronomía, bienestar y naturaleza.

## Tecnologías Utilizadas

- **Next.js 15+** - Framework de React para aplicaciones web
- **TypeScript** - Tipado estático y seguridad de tipos
- **TailwindCSS** - Framework de CSS utilitario (configurado)
- **React 19** - Biblioteca UI moderna

## Características Implementadas

### Rutas Implementadas

1. **Home** (`/`) - Página de inicio con hero section y accesos visuales a categorías
2. **Explorar** (`/experiences`) - Vista de todas las 100 experiencias con búsqueda y filtros
3. **Detalles** (`/experiences/[id]`) - Página detallada de cada experiencia
4. **Favoritos** (`/favorites`) - Galería de experiencias guardadas
5. **Perfil** (`/profile`) - Perfil de usuario simulado

### Funcionalidades

- **Sincronización de URL**: Los filtros se sincronizan automáticamente con parámetros GET
- **Sistema de Favoritos**: Context de React para gestionar favoritos durante la sesión
- **Búsqueda y Filtros**: Por título, categoría y destino con expresiones regulares
- **Componentes Reutilizables**: Navbar, ExperienceCard, SearchBar, FilterBar
- **Diseño Responsive**: Mobile-first desde 375px hasta desktop
- **Hook Personalizado**: useExperiences para encapsular lógica de filtrado

## Estructura del Proyecto

```
src/
├── types/           # Definiciones de TypeScript
│   └── experience.ts
├── data/            # Datos estáticos
│   └── experiences.ts (100 experiencias)
├── context/         # Context de React
│   └── FavoritesContext.tsx
├── hooks/           # Hooks personalizados
│   └── useExperiences.ts
├── components/      # Componentes reutilizables
│   ├── Navbar.tsx
│   ├── ExperienceCard.tsx
│   ├── SearchBar.tsx
│   └── FilterBar.tsx
└── app/             # Rutas y páginas Next.js
    ├── page.tsx                 (Home)
    ├── experiences/
    │   ├── page.tsx            (Explorar)
    │   └── [id]/page.tsx       (Detalle)
    ├── favorites/
    │   └── page.tsx            (Favoritos)
    └── profile/
        └── page.tsx            (Perfil)
```

## Iniciando el Servidor de Desarrollo

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
# o
bun dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Design References

Inspiración visual y de UX tomada de estas plataformas líderes:

### [GetYourGuide](https://www.getyourguide.com/es-ES/)
Referencia para el diseño de tarjetas de experiencias, sistema de filtros intuitivo y presentación de precios con calificaciones. Inspiración en la navegación limpia y la estructura de búsqueda avanzada.

### [Atlas Obscura](https://www.atlasobscura.com/experiences)
Inspiración en la curaduría de contenido de alta calidad, descripciones inmersivas y énfasis en experiencias únicas y auténticas. Referencia para el tono editorial y la narrativa visual.

### [Airbnb Experiences](https://www.airbnb.com/s/experiences)
Modelo de galería de imágenes de alta calidad, sistema de clasificación por estrellas, detalles del anfitrión y diseño responsivo. Inspiración en la experiencia de usuario fluida y el layout visual.

## Learn More

Para aprender más sobre Next.js:

- [Next.js Documentation](https://nextjs.org/docs) - características y API
- [Learn Next.js](https://nextjs.org/learn) - tutorial interactivo

## Deploy on Vercel

La forma más fácil de desplegar tu app es usando [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) de los creadores de Next.js.
