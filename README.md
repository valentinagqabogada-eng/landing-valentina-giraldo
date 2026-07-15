# Valentina Giraldo — Abogada SG-SST | Landing Page

Landing page premium construida con Next.js 14 (App Router), TypeScript, Tailwind CSS,
Framer Motion y Lucide Icons.

## Cómo ejecutarlo en tu computador

1. Instala [Node.js](https://nodejs.org) (versión 18 o superior).
2. Abre una terminal dentro de esta carpeta y ejecuta:

   ```bash
   npm install
   npm run dev
   ```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

No necesitas un dominio para probarlo: los botones de correo, teléfono y WhatsApp
funcionan directamente desde `mailto:`, `tel:` y `wa.me`.

## Publicarlo en internet (gratis)

La forma más simple es con [Vercel](https://vercel.com):

1. Crea una cuenta gratuita en Vercel.
2. Sube esta carpeta a un repositorio de GitHub (o usa `vercel` desde la terminal).
3. Importa el repositorio en Vercel y despliega — Vercel detecta Next.js automáticamente.
4. Si más adelante compras un dominio, lo conectas desde el panel de Vercel.

## Estructura del proyecto

```
app/                 Layout, metadatos SEO y página principal
components/          Header, Hero, Servicios, Capacitaciones, Normatividad, Contacto, Footer
data/                Contenido: servicios.ts, trainings.ts, normativity.ts, misc.ts
public/images/       Fotografía profesional
```

## Editar contenido

Todo el contenido de texto (los 13 servicios, las 14 capacitaciones y las 7 normas) vive
en los archivos dentro de `/data`. Puedes editar textos, agregar documentos o ajustar
normatividad directamente ahí sin tocar el diseño.

## Personalizar colores o tipografía

Los colores están centralizados en `tailwind.config.ts` (`navy`, `gold`, `offwhite`).
Las tipografías (Cormorant Garamond para títulos, Inter para el resto) se cargan en
`app/layout.tsx`.
