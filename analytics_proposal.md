# Propuesta de Arquitectura de Analytics para Micrositios CVA

Esta propuesta documenta el estado objetivo y la implementacion ya alineada con el proyecto Astro actual. El enfoque es usar un solo contenedor de Google Tag Manager y una sola propiedad de Google Analytics 4 para medir los micrositios por marca y por plan, sin duplicar configuracion por sitio.

La instrumentacion final se apega a la arquitectura real del repositorio:

1. Marcas registradas en configuracion.
2. Tres planes oficiales: `professional`, `business`, `premium`.
3. Un layout comun para contexto global.
4. Componentes compartidos y componentes por plan para las superficies de marketing.

---

## 1. Resumen Ejecutivo

La implementacion queda basada en dos capas:

1. `window.dataLayer` publica contexto del micrositio desde el layout comun.
2. GTM traduce ese contexto y los clics etiquetados con `data-track-*` a eventos de GA4.

El evento base para interacciones es:

1. `microsite_click`

Los parametros clave para marketing son:

1. `brand`
2. `plan`
3. `page_type`
4. `click_type`
5. `item_name`
6. `click_url`

---

## 2. Alcance Real del Proyecto

### Planes oficiales

Los unicos planes validos del proyecto son:

1. `professional`
2. `business`
3. `premium`

### Tipos de pagina que hoy se usan en analytics

Aunque el dominio del proyecto soporta mas variantes a nivel tecnico, la instrumentacion actual de analytics trabaja con estos valores reales:

1. `inicio`
2. `nosotros`
3. `productos`
4. `detalle`

### Superficies instrumentadas

Las superficies que quedaron dentro del alcance de marketing son:

1. Hero y banners.
2. Productos.
3. Servicios.
4. Eventos.
5. Catalogo.
6. Popup.
7. WhatsApp.

Quedo explicitamente fuera de esta primera fase:

1. Navbar y navegacion general.
2. Cierres de popup.
3. Eventos especiales como impresiones, descargas o registros separados del evento base.

---

## 3. Arquitectura de Medicion

```mermaid
flowchart TD
    subgraph Cliente [Micrositios CVA - Astro]
        A[Layout comun] -->|dataLayer| B[microsite_context]
        C[Componentes por plan] -->|data-track-*| D[Clics etiquetados]
    end

    subgraph GTM [Google Tag Manager]
        B --> E[Variables de contexto]
        D --> F[Variables de clic]
        E --> G[Tag GA4 - microsite_click]
        F --> G
    end

    subgraph GA4 [Google Analytics 4]
        G --> H[Evento microsite_click]
        H --> I[Reportes por marca, plan, pagina y tipo de clic]
    end
```

---

## 4. Contexto Global en el Layout

`MicrositeLayout.astro` publica este contexto en `window.dataLayer`:

1. `brand`
2. `plan`
3. `page_type`
4. `page_path`
5. `page_location`

Ese `push` usa el evento:

1. `microsite_context`

Notas importantes:

1. La deteccion de marca ya no depende de que la URL use `/micrositios/...`.
2. El layout busca el slug de marca activo dentro de los segmentos reales del path.
3. `page_type` ya esta localizado en espanol.

Ejemplo conceptual del `dataLayer.push`:

```js
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'microsite_context',
  brand: 'lenovo',
  plan: 'premium',
  page_type: 'inicio',
  page_path: window.location.pathname,
  page_location: window.location.href,
});
```

---

## 5. Modelo Final de Datos

### Parametros que si se conservan

Estos son los parametros utiles para marketing y consistentes con la implementacion final:

1. `brand`
2. `plan`
3. `page_type`
4. `click_type`
5. `item_name`
6. `click_url`

### Parametros de apoyo

Se publican desde el layout y pueden usarse en GTM o para depuracion:

1. `page_path`
2. `page_location`

### Parametros descartados

Estos parametros ya no forman parte del modelo recomendado:

1. `item_id`
2. `destination_type`
3. `section_name`
4. `area_name`
5. `ui_region`
6. `popup_close`
7. `link_domain`

---

## 6. Taxonomia Final de Clicks

La implementacion quedo basada en un solo evento general y valores estables en `click_type`.

### Evento base

1. `microsite_click`

### Valores de `click_type` ya usados en codigo

1. `banner`
2. `banner_cta`
3. `producto`
4. `servicio`
5. `evento`
6. `catalogo`
7. `popup`
8. `whatsapp`

### Convencion de nombres

1. Las claves tecnicas se mantienen en ingles y `snake_case`.
2. Los valores visibles para marketing se manejan en espanol cuando tiene sentido de negocio.
3. `plan` se mantiene tecnico: `professional`, `business`, `premium`.

---

## 7. Implementacion en GTM

### Variables de Data Layer

Estas variables deben crearse en GTM como Data Layer Variable, version 2:

1. `DLV - brand`
2. `DLV - plan`
3. `DLV - page_type`
4. `DLV - page_path`
5. `DLV - page_location`

### Variables de clic

Para este proyecto no conviene leer `data-track-*` con una variable simple de atributo, porque muchos clics ocurren en hijos internos del elemento trackeado. La opcion correcta es usar variables de JavaScript personalizadas con `closest(...)`.

#### `JS - Tipo de clic`

```javascript
function() {
  var el = {{Click Element}};
  if (!el || !el.closest) return '';
  var tracked = el.closest('[data-track-click]');
  return tracked ? tracked.getAttribute('data-track-click') || '' : '';
}
```

#### `JS - Nombre del elemento`

```javascript
function() {
  var el = {{Click Element}};
  if (!el || !el.closest) return '';
  var tracked = el.closest('[data-track-name]');
  return tracked ? tracked.getAttribute('data-track-name') || '' : '';
}
```

### Variable nativa adicional

1. `Click URL`

### Activador base

Tipo de activador:

1. Click - All Elements

Condicion:

1. `Click Element` coincide con selector CSS `[data-track-click], [data-track-click] *`

### Etiqueta GA4 recomendada

Nombre del evento:

1. `microsite_click`

Parametros:

1. `brand = {{DLV - brand}}`
2. `plan = {{DLV - plan}}`
3. `page_type = {{DLV - page_type}}`
4. `click_type = {{JS - Tipo de clic}}`
5. `item_name = {{JS - Nombre del elemento}}`
6. `click_url = {{Click URL}}`

---

## 8. Mapa de Instrumentacion Implementado

### Layout comun

Instrumentado en:

1. `src/layouts/MicrositeLayout.astro`

Responsabilidad:

1. Inyectar GTM.
2. Publicar `microsite_context`.
3. Resolver `brand`, `plan` y `page_type`.

### Popup

Instrumentado en:

1. `src/components/sections/microsites/plans/components/PopupModal.astro`

Valores:

1. `click_type = popup`
2. `item_name = popupModal.alt`

### WhatsApp

Instrumentado en:

1. `src/components/sections/microsites/plans/components/WhatsApp.astro`

Valores:

1. `click_type = whatsapp`
2. `item_name = contactar por whatsapp`

### Professional

Quedaron cubiertos:

1. Hero y banners.
2. Productos.
3. Servicios.
4. Eventos.

### Business

Quedaron cubiertos:

1. Hero con distincion entre `banner` y `banner_cta`.
2. Productos.
3. Servicios por card completa cuando aplica.
4. Eventos.
5. Popup.

### Premium

Quedaron cubiertos:

1. Hero con distincion entre `banner` y `banner_cta`.
2. Productos.
3. Servicios.
4. Catalogo.
5. Eventos.
6. Popup.

---

## 9. Recomendacion para GA4

### Definiciones personalizadas que si conviene crear

Para poder usar estos parametros comodamente en reportes, exploraciones y comparativas, si conviene crear definiciones personalizadas en GA4 para:

1. `brand`
2. `plan`
3. `page_type`
4. `click_type`
5. `item_name`

Estas cinco son las importantes para analisis de marketing.

### Definiciones opcionales

`click_url` solo conviene como definicion personalizada si marketing realmente quiere analizar destinos concretos desde las exploraciones de GA4. Si no, puede quedarse solo como parametro enviado por evento.

### Lo que no hace falta definir

No hace falta crear definiciones personalizadas para:

1. `page_location`, porque GA4 ya expone equivalentes nativos de URL.
2. `page_path`, salvo que quieran usar exactamente ese parametro custom en lugar de las dimensiones nativas.

---

## 10. Prioridad Operativa Recomendada

Con la implementacion actual, el siguiente orden operativo recomendado es:

1. Crear o validar las definiciones personalizadas de GA4.
2. Esperar propagacion en GA4.
3. Construir exploraciones por `brand`, `plan`, `page_type` y `click_type`.
4. Solo despues evaluar si vale la pena abrir una segunda fase con eventos especiales.

---

## 11. Segunda Fase Opcional

Si marketing necesita mas detalle despues de estabilizar la primera fase, lo siguiente que podria agregarse es:

1. `popup_impression`
2. `catalogue_download`
3. `event_registration_click`

Esos eventos no son necesarios para que la medicion base funcione correctamente.

---

## 12. Beneficios del Enfoque Final

1. Una sola propiedad de GA4 para comparar marcas y planes.
2. Un solo contenedor GTM reusable para todo el ecosistema.
3. Taxonomia corta, estable y entendible por marketing.
4. Instrumentacion concentrada en layout y componentes reales, no en rutas duplicadas.
5. Menor riesgo de romper medicion al sumar nuevas marcas o ajustar contenido.
