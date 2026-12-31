# Germán Laste · Desarrollador full stack

[Ver el portfolio](https://portfolio-germanlaste.vercel.app/) · [Proyectos](https://portfolio-germanlaste.vercel.app/#proyectos) · [Contacto](https://portfolio-germanlaste.vercel.app/#contacto)

![Buenos Aires al atardecer en pixel art](src/assets/ciudad.png)

Desarrollo aplicaciones web con React, TypeScript, Node.js y PostgreSQL. En [TuBit](https://portfolio-germanlaste.vercel.app/#tubit) resolví cómo evitar órdenes de reparación duplicadas. En [Hilván](https://portfolio-germanlaste.vercel.app/#hilvan) programé el ajuste de costuras entre piezas de un molde.

En [TecnoKit](https://portfolio-germanlaste.vercel.app/#tecnokit) podés buscar herramientas por síntoma y probar el equipo en el navegador. El [generador de la versión portátil](https://github.com/GermanLaste/tecnokit/blob/main/portatil.js) reúne las guías, el catálogo y los scripts en un HTML que se abre sin Internet.

### Currículum

- Desarrollo full stack en [español](https://portfolio-germanlaste.vercel.app/cv/desarrollo/) e [inglés](https://portfolio-germanlaste.vercel.app/cv/desarrollo/en/).
- Soporte técnico IT en [español](https://portfolio-germanlaste.vercel.app/cv/) e [inglés](https://portfolio-germanlaste.vercel.app/cv/en/).

Cada versión tiene texto legible sin JavaScript y un PDF descargable de una página.

En [Anime Tier List](https://portfolio-germanlaste.vercel.app/#anime-tier-list) podés clasificar seis series arrastrándolas o eligiendo una serie y una fila. También podés seleccionar una serie con Enter y pulsar S, A, B, C o D. Esta demo guarda el ranking en el navegador, sin cuentas ni conexión a Supabase. El enlace abre la demo con los datos locales de cada visitante.

## Editar

Para cambiar el contenido, empezá por [src/data/portfolioData.ts](src/data/portfolioData.ts).

| Qué querés cambiar | Dónde editar |
| --- | --- |
| Nombre, presentación, ubicación y contacto | `profile` |
| Habilidades visibles y datos estructurados | `skills` y `src/components/ProfileSchema.astro` |
| Contenido y estilos de los CV | `src/data/resume.ts` y `src/components/Resume.astro` |
| Tarjetas y fichas de los proyectos | `featured` |
| Enlaces adicionales | `moreProjects` |
| Menú, orden de las secciones y pie | `src/pages/index.astro` |
| Portada y botones | `src/components/Hero.astro` |
| Capturas y contenido interactivo de las fichas | `src/components/Projects.astro` |
| Colores y tamaños | `src/styles/global.css` |
| Gato, reloj, menú y portapapeles | `src/scripts/main.js` |
| Mini sintetizador | `src/scripts/synth.js` y `src/styles/synth.css` |
| Series, niveles y ranking | `src/components/AnimeTierList.astro`, `src/scripts/tier-list.js` y `src/styles/tier-list.css` |
| Dominio y vista previa para redes | `astro.config.mjs` y `src/layouts/Layout.astro` |

Los identificadores de los proyectos vinculan las tarjetas con sus fichas. El botón de descarga de la portada usa el PDF de desarrollo en español. TuBit e Hilván usan capturas de los repositorios. Las miniaturas de las demos usan `src/assets/talleres.png` y `src/assets/anime.png`.

Los PDF en `public/` son copias estáticas. Al editar el perfil o los CV, abrí cada versión HTML, imprimí en A4 sin encabezados ni pies de página y reemplazá el archivo correspondiente. Revisá que conserve una sola página, el orden de lectura y los enlaces. Al cambiar el dominio, actualizá también `public/robots.txt` y `public/sitemap.xml`.

## Probar en tu computadora

Con Node.js 24 y npm, abrí la terminal en la carpeta del proyecto y ejecutá estos comandos.

```sh
npm ci
npm run dev
```

Abrí la dirección local que muestra la terminal. Guardá los cambios en los archivos fuente para verlos en el navegador.

## Compilar y revisar

```sh
npm run build
npm run preview
```

La compilación genera el sitio estático en `dist/` y optimiza las imágenes. Los archivos de `dist/` se regeneran en cada compilación. En Vercel, el proyecto usa Astro con el directorio de salida `dist`.

Antes de publicar, probá la descarga del CV de desarrollo, el menú en celular, las cuatro fichas, el teclado del synth, la persistencia del ranking, el enlace de contacto y la copia del correo.

Las tipografías se sirven localmente. Sus licencias están en [public/fonts](public/fonts). Las capturas corresponden a [Hilván](https://github.com/GermanLaste/Hilvan-Open) y [TuBit](https://github.com/GermanLaste/tubit.web).
