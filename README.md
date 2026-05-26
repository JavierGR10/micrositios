# Micrositios CVA

Repositorio Astro 6 para micrositios dinámicos por marca y por plan, con renderizado orientado a configuración. El proyecto concentra contenido, rutas, theming y assets de marcas como Dell, Huawei y Lenovo dentro de una sola base mantenible y escalable.

---

## 📖 Tabla de Contenidos

1. [Resumen del Proyecto](#resumen-del-proyecto)
2. [Arquitectura del Sistema (4 Capas)](#arquitectura-del-sistema-4-capas)
3. [Matriz de Capacidades por Plan](#matriz-de-capacidades-por-plan)
4. [Estructura del Workspace](#estructura-del-workspace)
5. [Guía de Onboarding: Cómo Crear/Modificar una Marca](#guía-de-onboarding-cómo-crear/modificar-una-marca)
6. [Manejo de Rutas Dinámicas (Detalles de Producto)](#manejo-de-rutas-dinámicas-detalles-de-producto)
7. [Sistema de Temas y Tokens Visuales](#sistema-de-temas-y-tokens-visuales)
8. [Imágenes Responsive En Hero Y Carousel](#imágenes-responsive-en-hero-y-carousel)
9. [Runbook de Comandos y Validación](#runbook-de-comandos-y-validación)
10. [Deuda Técnica y Roadmap del Módulo](#deuda-técnica-y-roadmap-del-módulo)

---

## 🛠️ Resumen del Proyecto

Este proyecto está construido sobre **Astro 6**, **React 19**, **Tailwind CSS 4**, **GSAP**, y **Lenis** (para scroll suave). Su objetivo principal es permitir la creación y publicación rápida de micrositios promocionales y corporativos para diferentes marcas aliadas de Grupo CVA.

En lugar de crear páginas `.astro` complejas y duplicar código por cada marca, el sistema es **Config-driven** (dirigido por configuración). Las marcas heredan la estructura visual y lógica de uno de los tres planes disponibles (`professional`, `business`, o `premium`), y toda su información, colores, e imágenes se resuelven a través de archivos de datos declarativos.

---

## 🏗️ Arquitectura del Sistema (4 Capas)

La arquitectura de micrositios está estructurada en cuatro niveles de abstracción:

```mermaid
graph TD
    A[Capas de Capacidad - domain.ts] --> B[Registro Central - brands.ts]
    B --> C[Configuración por Marca - config-by-plan/*.config.ts]
    C --> D[Renderers e Layouts - plans/]
```

1. **Domain & Capabilities (`src/microsites/config/domain.ts`)**: Define las reglas de juego globales. Qué páginas y secciones son obligatorias u opcionales según el plan contratado (`professional`, `business`, `premium`).
2. **Registro Central de Marcas (`src/microsites/config/brands.ts`)**: El catálogo activo de marcas publicadas. Define el plan de la marca, su slug, estado (`draft`/`active`/`archived`), y las páginas habilitadas en navegación (`enabledPages`).
3. **Contenido de Marca (`src/microsites/config/data/*.config.ts`)**: El contenido crudo (textos, sliders, imágenes, especificaciones, y tokens de diseño) estructurado según el tipo del plan correspondiente.
4. **Renderers de Plan (`src/microsites/plans/`)**: Los componentes Astro que leen la configuración y renderizan el DOM. Cada plan posee su propio renderizador principal (`ProfessionalPlan.astro`, `BusinessPlan.astro`, `PremiumPlan.astro`) reutilizando bloques de construcción compartidos.

---

## 📊 Matriz de Capacidades por Plan

El repositorio soporta oficialmente tres planes. A continuación, se detalla qué características y páginas tiene habilitadas cada uno:

| Característica / Capacidad                 |             `professional`             |                     `business`                      |                            `premium`                            |
| :----------------------------------------- | :------------------------------------: | :-------------------------------------------------: | :-------------------------------------------------------------: |
| **Páginas Obligatorias**                   |                 `home`                 |                       `home`                        |                             `home`                              |
| **Páginas Opcionales**                     |                `detail`                |          `detail`, `about`, `catalogue`             |           `detail`, `products`, `about`, `catalogue`            |
| **Secciones Obligatorias**                 |       `hero`, `events`, `footer`       | `hero`, `products`, `catalogue`, `events`, `footer` | `hero`, `products`, `services`, `catalogue`, `events`, `footer` |
| **Secciones Opcionales**                   |      `products`, `services`            |  `video`, `services`, `cta`, `social`, `popup`     |           `popup`, `video`, `cta`, `social`, `about`            |
| **Detalle de Producto (`productDetails`)** |                   Sí                   |                         Sí                          |                               Sí                                |
| **Página "Nosotros" dedicada**             |                   No                   |                         Sí                          |                               Sí                                |
| **Página "Productos" dedicada**            |                   No                   |                         No                          |                               Sí                                |
| **Popup Promocional**                      |                   No                   |                         Sí                          |                               Sí                                |

---

## 📂 Estructura del Workspace

```text
src/
 ├── assets/microsites/
 │    └── <brand>/                      # Carpetas de imágenes por marca (Logos, banners, etc.)
 ├── components/sections/microsites/
 │    ├── config/                       # Sistema central de configuración
 │    │    ├── config-by-plan/          # Archivos de datos declarativos por marca (.config.ts)
 │    │    ├── brand-configs.ts         # Resolución de esquemas y getStaticPaths
 │    │    ├── brands.ts                # Registro e índice único de marcas
 │    │    ├── domain.ts                # Matriz de capacidades de planes
 │    │    └── types.ts                 # Tipos comunes de datos
 │    ├── plans/                        # Renderizadores de planes y componentes
 │    │    ├── professional/            # Código para el plan Professional
 │    │    ├── business/                # Código para el plan Business
 │    │    ├── premium/                 # Código para el plan Premium
 │    │    └── components/              # Componentes de UI compartidos (Navbar, Footer, Video, etc.)
 ├── layouts/
 │    └── MicrositeLayout.astro         # Layout base (inyección de fuentes, SEO y WhatsApp)
 └── pages/micrositios/
      └── <brand>/                      # Rutas físicas de Astro por marca (archivos índice muy delgados)
```

---

## 🚀 Guía de Onboarding: Cómo Crear/Modificar una Marca

Para integrar una nueva marca o modificar una existente, sigue estrictamente este orden:

### Paso 1: Subir e Importar Assets

Sube los recursos gráficos en `src/assets/microsites/{marca}/` respetando las reglas de la [Convención de Nomenclatura de Assets](src/assets/microsites/ASSETS_NAMING_CONVENTION.md).

- Los logos deben ir en `logos/`.
- Las imágenes del home en `index/`.
- Las imágenes de productos en `details/{producto}/`.

### Paso 2: Crear el Archivo de Configuración

Crea un archivo `{marca}.config.ts` dentro de `src/microsites/config/data/` exportando la configuración correspondiente. Ejemplo para un plan Business:

```typescript
import type { BusinessMicrositeConfig } from '@/microsites/plans/business/types';
import { withBasePathConfig } from '@/microsites/config/path-utils';
import LogoHeader from '@/assets/microsites/mi-marca/logos/logo-header.png';

export const miMarcaConfig = withBasePathConfig({
  brand: { slug: 'mi-marca', name: 'Mi Marca', plan: 'business' },
  meta: { title: 'Mi Marca - CVA', description: '...', favicon: '...' },
  branding: {
    logos: { header: { src: LogoHeader.src, alt: 'Logo' }, footer: { ... } },
    theme: { primaryColor: '#000000', accentColor: '#FF0000', ... }
  },
  navigation: { basePath: '/micrositios/mi-marca', items: [...] },
  sections: { ... }
} satisfies BusinessMicrositeConfig);
```

### Paso 3: Registrar la Marca en el Índice Central

1. Abre `src/microsites/config/brand-configs.ts`, importa el nuevo archivo de configuración y regístrala en el objeto `BRAND_CONFIGS`.
2. Abre `src/microsites/config/brands.ts` y añade la marca en `BRAND_REGISTRY` especificando sus páginas habilitadas:

```typescript
mi-marca: {
  slug: 'mi-marca',
  name: 'Mi Marca',
  plan: 'business',
  basePath: withBasePath('/micrositios/mi-marca'),
  status: 'active',
  configKey: 'mi-marca',
  enabledPages: ['home', 'detail'],
}
```

### Paso 4: Crear los Archivos de Ruta (Astro Wrappers)

Crea la carpeta de rutas física `src/pages/micrositios/{marca}/`. Los archivos de ruta deben ser sumamente delgados y simplemente importar y envolver el renderer del plan correspondiente:

- **`index.astro` (Home de la Marca)**:
  ```astro
  ---
  import BusinessPlan from '@/microsites/plans/business/BusinessPlan.astro';
  import { miMarcaConfig } from '../../microsites/config/data/mi-marca.config';
  ---
  <BusinessPlan config={miMarcaConfig} />
  ```
- **`[details].astro` (Detalles de Producto Dinámicos)**:

  ```astro
  ---
  import { getBrandDetailStaticPaths } from '@/microsites/config/brand-configs';
  import { miMarcaConfig } from '../../microsites/config/data/mi-marca.config';
  import ProductDetailRenderer from '...'; // Renderer de detalles correspondiente al plan

  export async function getStaticPaths() {
    return getBrandDetailStaticPaths('mi-marca');
  }
  const { details } = Astro.params;
  ---
  <!-- Lógica de renderizado del detalle según la marca y el plan -->
  ```

### Paso 5: Validar el Build

Ejecuta `npm run build` para asegurar la correcta compilación de todas las páginas estáticas del micrositio.

---

## 🔗 Manejo de Rutas Dinámicas (Detalles de Producto)

Las páginas de detalles de producto se generan dinámicamente utilizando `getStaticPaths` de Astro.
El helper `getBrandDetailStaticPaths(slug)` en `brand-configs.ts` lee la configuración de la marca, valida que la página `detail` esté habilitada en `enabledPages` dentro del registro central, y extrae los slugs de productos desde:

1. La raíz de la configuración (`config.productDetails`).
2. O bien desde el nodo de secciones (`config.sections.productDetails`).

Esto permite mapear y compilar rutas del tipo `/micrositios/{marca}/{product-slug}` automáticamente en tiempo de compilación.

---

## 🎨 Sistema de Temas y Tokens Visuales

Para evitar estilos fijos o clases de maquetación acopladas en los componentes compartidos, el proyecto implementa un sistema de **Theme Tokens** semánticos.

Cada archivo `.config.ts` declara colores de marca (`primaryColor`, `accentColor`, etc.) y tokens específicos para componentes como product cards, carousels, botones y popups en su sección `branding.theme`.
En tiempo de ejecución:

1. El renderizador lee estos tokens.
2. Genera variables CSS dinámicas (por ejemplo, en `PremiumPlan.astro` mediante `resolvePremiumTheme` o en `BusinessPlan.astro` mediante inyección directa en el wrapper).
3. Los estilos se aplican en cascada en los componentes utilizando clases Tailwind o propiedades CSS estándar (ej. `var(--premium-primary-color)`).

---

## 📱 Imágenes Responsive En Hero Y Carousel

Los planes soportan imágenes responsive para banners de hero y carousel sin romper la configuración actual. Si una entrada sigue declarando solo `image` o `backgroundImage`, el render mantiene el comportamiento existente. Si además se declara una variante responsive, el componente resuelve este orden:

1. `desktop` para `min-width: 1200px`
2. `tablet` para `min-width: 775px`
3. `mobile` como imagen base

El shape compartido vive en `src/microsites/config/shared.types.ts`.

```typescript
responsiveImage: {
  mobile: {
    image: BannerMobile.src,
    alt: 'Banner mobile',
  },
  tablet: {
    image: BannerTablet.src,
    alt: 'Banner tablet',
  },
  desktop: {
    image: BannerDesktop.src,
    alt: 'Banner desktop',
  },
}
```

### Uso En `professional`

Dentro de `sections.hero.banners`:

```typescript
hero: {
  banners: [
    {
      image: BannerHeroMobile.src,
      alt: 'Banner principal Dell',
      responsiveImage: {
        mobile: {
          image: BannerHeroMobile.src,
          alt: 'Banner principal Dell mobile',
        },
        tablet: {
          image: BannerHeroTablet.src,
          alt: 'Banner principal Dell tablet',
        },
        desktop: {
          image: BannerHeroDesktop.src,
          alt: 'Banner principal Dell desktop',
        },
      },
    },
  ],
}
```

### Uso En `business` Y `premium` Con `with-slider`

Dentro de `sections.heroes` y luego en `banners`:

```typescript
{
  type: 'with-slider',
  gradient: 'linear-gradient(90deg, #1F242D 0%, #313741 100%)',
  title: 'Tecnología que se adapta a ti',
  subtitle: 'Redefinición del rendimiento para flujos de trabajo exigentes.',
  banners: [
    {
      name: 'Latitude',
      subtitle: 'Portabilidad y rendimiento',
      image: LatitudeMobile.src,
      responsiveImage: {
        mobile: { image: LatitudeMobile.src, alt: 'Latitude mobile' },
        tablet: { image: LatitudeTablet.src, alt: 'Latitude tablet' },
        desktop: { image: LatitudeDesktop.src, alt: 'Latitude desktop' },
      },
    },
  ],
  buttonText: 'Conoce nuestros modelos',
  buttonHref: '/micrositios/dell/laptop-dell',
}
```

### Uso En `business` Y `premium` Con Imagen Simple

Para heroes tipo `simple`, la imagen lateral usa `responsiveImage`:

```typescript
{
  type: 'simple',
  gradient: 'linear-gradient(180deg, #0F172A 0%, #1E293B 100%)',
  title: 'Productividad en movimiento',
  subtitle: 'Equipos listos para trabajo híbrido',
  description: 'Una línea pensada para rendimiento y autonomía.',
  image: LaptopMobile.src,
  responsiveImage: {
    mobile: { image: LaptopMobile.src, alt: 'Laptop mobile' },
    tablet: { image: LaptopTablet.src, alt: 'Laptop tablet' },
    desktop: { image: LaptopDesktop.src, alt: 'Laptop desktop' },
  },
  buttonText: 'Ver equipos',
  buttonHref: '/micrositios/dell/productos',
}
```

### Uso En `business` Y `premium` Con Fondo

Para heroes tipo `image-background`, la variante responsive se declara con `responsiveBackgroundImage`:

```typescript
{
  type: 'image-background',
  backgroundImage: HeroBgMobile.src,
  responsiveBackgroundImage: {
    mobile: {
      image: HeroBgMobile.src,
      alt: 'Fondo promocional mobile',
    },
    tablet: {
      image: HeroBgTablet.src,
      alt: 'Fondo promocional tablet',
    },
    desktop: {
      image: HeroBgDesktop.src,
      alt: 'Fondo promocional desktop',
    },
  },
  title: 'Soluciones empresariales',
  subtitle: 'Infraestructura lista para crecer',
  buttonText: 'Explorar',
  buttonHref: '/micrositios/dell/nosotros',
}
```

### Reglas Prácticas

- Mantén `image` o `backgroundImage` aunque uses la variante responsive; hoy siguen siendo el fallback oficial.
- Si declaras `responsiveImage`, el nodo `mobile` es obligatorio.
- `tablet` y `desktop` son opcionales.
- El `alt` por variante es opcional; si no existe, el render cae al `alt` o texto base disponible.
- En `business` y `premium`, la miniatura del slider y la imagen principal reutilizan el mismo `responsiveImage`.

---

## 🚀 Publicación a Producción (sitio público sin auth)

Cuando un plan ha sido desarrollado y validado como demo (`/planes/micrositios/{marca}`), puede publicarse como sitio público independiente sin requerir autenticación.

### Mecanismo

Se crean **wrapper pages** en `src/pages/{marca}/` que:

1. **Transforman las rutas internas** del config (`/micrositios/{marca}/...` → `/{marca}/...`) mediante `toPublicConfig()`
2. **Desactivan el auth** pasando `isPublic={true}` al layout

### `toPublicConfig(config, newPrefix, oldPrefix)`

Recorre recursivamente el config de marca y reemplaza en todos los strings el prefijo `oldPrefix` por `newPrefix`. Esto hace que los links de navegación, botones y `basePath` apunten a la URL pública en lugar de a la demo.

**Ubicación**: `src/microsites/config/public-utils.ts`

### Archivos necesarios por marca pública

| Archivo | Propósito |
|---|---|
| `src/pages/{marca}/index.astro` | Home |
| `src/pages/{marca}/[details].astro` | Detalles de producto |
| `src/pages/{marca}/nosotros.astro` | Página Nosotros (si aplica) |
| `src/pages/{marca}/productos.astro` | Página Productos (si aplica) |

### Ejemplo: Dell como sitio público

```astro
---
// src/pages/dell/index.astro
import PremiumPlan from '@/microsites/plans/premium/PremiumPlan.astro';
import { dellConfig } from '../../microsites/config/data/dell.config';
import { toPublicConfig } from '@/microsites/config/public-utils';

const config = toPublicConfig(dellConfig, '/dell', '/micrositios/dell');
---
<PremiumPlan config={config} isPublic={true} />
```

### URLs resultantes

| Demo (con auth) | Producción (público) |
|---|---|
| `/planes/micrositios/dell` | `/dell` |
| `/planes/micrositios/dell/laptop-dell` | `/dell/laptop-dell` |
| `/planes/login` | — |
| `/planes/` (landing) | `/` (landing) |

### Lo que NO cambia

- `astro.config.mjs` (sigue con `base: '/planes'`)
- Archivos de configuración de marca (`data/*.config.ts`)
- Registro central (`brands.ts`, `domain.ts`)
- Demo existente en `/planes/micrositios/{marca}`

### Paso a paso para publicar una marca

1. Crear carpeta `src/pages/{marca}/`
2. Copiar los wrappers del ejemplo de Dell adaptando `newPrefix` y `oldPrefix`
3. Ejecutar `npm run build`
4. Verificar rutas generadas en `dist/{marca}/`

---

## 🏃 Runbook de Comandos y Validación

Ejecuta los comandos desde la raíz del proyecto.

| Comando           | Descripción                                                 |
| :---------------- | :---------------------------------------------------------- |
| `npm install`     | Instala dependencias                                        |
| `npm run dev`     | Levanta el entorno local en `http://localhost:4321/planes/` |
| `npm run build`   | Genera el build de producción en `dist/`                    |
| `npm run preview` | Sirve de forma local el build estático generado             |

> [!NOTE]
> En terminales Windows con políticas de ejecución restrictivas de PowerShell, puedes omitir la restricción de scripts utilizando:
>
> ```powershell
> powershell -ExecutionPolicy Bypass -Command "npm run build"
> ```

---

## 🚨 Deuda Técnica y Roadmap del Módulo

Aunque el proyecto ya está completamente extraído y operando de manera modular, se identifican las siguientes áreas de mejora pendientes:

1. **Rutas 100% Dinámicas**: Actualmente, añadir una marca requiere crear físicamente una carpeta bajo `src/pages/micrositios/{marca}/` con un `index.astro` e `[details].astro` mínimos. El objetivo es migrar a rutas dinámicas a nivel del core de Astro (`[brand]/index.astro` y `[brand]/[details].astro`) de modo que registrar una marca en `brands.ts` genere todas sus páginas automáticamente, sin añadir archivos Astro físicos en la carpeta `pages`.
2. **Validación Automática de Esquemas**: Integrar validadores automáticos (con Zod o TypeScript estricto) antes de compilar para asegurar que los archivos `.config.ts` cumplan exactamente con la matriz de capacidades de su respectivo plan (por ejemplo, detectar navegación rota, enlaces rotos, campos requeridos faltantes o assets no declarados).
3. **Migración Completa de Estilos Fijos a Tokens**: Culminar la transición de todos los estilos fijos en layouts, overlays y modales hacia tokens semánticos definidos en `branding.theme` para evitar overrides mediante clases utilitarias CSS/Tailwind directas.

---

_Última actualización: Mayo 2026_
