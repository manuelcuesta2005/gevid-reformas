// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// Datos de contacto y legales del cliente: no se guardan en el repo (ver .env.example).
// Los obligatorios no tienen valor por defecto: si faltan, la compilación falla.
const dato = (optional = false) =>
  envField.string({ context: 'client', access: 'public', optional });

// https://astro.build/config
export default defineConfig({
  site: "https://gevidreformas.com",
  env: {
    schema: {
      PUBLIC_EMPRESA_RAZON_SOCIAL: dato(),
      PUBLIC_EMPRESA_CIF: dato(),
      PUBLIC_EMPRESA_DIRECCION: dato(),
      PUBLIC_EMPRESA_TELEFONO: dato(),
      PUBLIC_EMPRESA_EMAIL: dato(true),
      PUBLIC_EMPRESA_DIRECCION2: dato(true),
      PUBLIC_EMPRESA_REGISTRO: dato(true),
    },
  },
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()],
  adapter: cloudflare()
});