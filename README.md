<div align="center">

<img src="src/assets/gevid-reformas.png" alt="Gevid Reformas" height="64" />

# Web corporativa para Gevid Reformas

**Una web rápida, moderna y pensada para conseguir clientes: diseño a medida, presupuestos por formulario y emails automáticos.**

[![Ver la web en vivo](https://img.shields.io/badge/Ver%20la%20web%20en%20vivo-gevidreformas.com-EF5F17?style=for-the-badge&logo=googlechrome&logoColor=white)](https://gevidreformas.com)

![Astro](https://img.shields.io/badge/Astro-1c1c1c?style=flat-square&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-1c1c1c?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![TypeScript](https://img.shields.io/badge/TypeScript-1c1c1c?style=flat-square&logo=typescript&logoColor=3178C6)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-1c1c1c?style=flat-square&logo=cloudflare&logoColor=F38020)
![Resend](https://img.shields.io/badge/Resend-1c1c1c?style=flat-square&logo=resend&logoColor=white)

<img src=".github/assets/showcase.svg" alt="La web de Gevid Reformas en ordenador y en móvil: inicio, servicios, detalle de servicios, proyectos con antes y después y formulario de presupuesto" width="880" />

[✨ Qué incluye](#-qué-incluye) · [⚡ Rendimiento](#-rendimiento) · [📨 Formulario](#-el-formulario-de-presupuesto) · [🛠️ Tecnología](#️-tecnología) · [💼 ¿Quieres una web así?](#-quieres-una-web-así)

</div>

---

## 🏗️ El proyecto

**Gevid Reformas S.L.** es una empresa de reformas integrales, rehabilitación de fachadas y andamios en Molins de Rei y Cornellà de Llobregat. Necesitaba una web que transmitiera confianza y que convirtiera visitas en **peticiones de presupuesto**.

Diseñé y desarrollé la web completa, desde la maqueta hasta la puesta en producción: **[gevidreformas.com](https://gevidreformas.com)**.

---

## ✨ Qué incluye

<table>
<tr>
<td width="50%" valign="top">

### 🎨 Diseño a medida
Identidad propia con los colores de la marca, tipografía cuidada y fotos reales de las obras. Nada de plantillas genéricas.

</td>
<td width="50%" valign="top">

### 📱 Adaptada a móvil
Se ve bien en móvil, tablet y ordenador, con menú móvil y botones grandes para llamar o pedir presupuesto con un toque.

</td>
</tr>
<tr>
<td valign="top">

### 📨 Presupuestos por formulario
El cliente rellena el formulario y la empresa recibe la solicitud en su correo al instante. El cliente recibe una confirmación con el diseño de la marca.

</td>
<td valign="top">

### 🗂️ Antes y después
Galería de 12 trabajos reales, filtrable por tipo de obra (reformas, fachadas, tejados y andamios), con comparación del resultado en casi todos.

</td>
</tr>
<tr>
<td valign="top">

### 📞 Contacto directo
Botones de llamada y de WhatsApp con el mensaje ya escrito, para que pedir presupuesto cueste un solo paso.

</td>
<td valign="top">

### ⚡ Rápida y segura
Páginas estáticas servidas desde la red de Cloudflare, cabeceras de seguridad, y anti-spam y límite de envíos en el formulario.

</td>
</tr>
<tr>
<td valign="top">

### 🔎 Preparada para Google
Título y descripción en cada página, datos estructurados de negocio local, sitemap, `robots.txt` y vista previa al compartir en WhatsApp o redes sociales.

</td>
<td valign="top">

### 🍪 Privacidad cuidada
Sin cookies analíticas ni publicitarias. El mapa de los locales es propio y Google Maps solo se carga si el visitante pide el mapa interactivo.

</td>
</tr>
</table>

---

## ⚡ Rendimiento

Medido con **Google Lighthouse** sobre la página de inicio en producción (diciembre de 2026):

<div align="center">
<img src=".github/assets/scores.svg" alt="Lighthouse en escritorio: 100 en rendimiento, accesibilidad, buenas prácticas y SEO. En móvil: 99, 100, 100 y 100" width="880" />
</div>

Una web rápida retiene más visitas y posiciona mejor en Google.

---

## 📨 El formulario de presupuesto

<div align="center">
<img src=".github/assets/contact.svg" alt="El formulario envía la solicitud a /api/contact en Cloudflare Workers, que comprueba el anti-spam, los datos y la privacidad; después Resend manda un email a la empresa y una confirmación al cliente" width="880" />
</div>

<details>
<summary><b>Detalles técnicos</b></summary>
<br/>

- `src/pages/api/contact.ts` es un endpoint de servidor (`prerender = false`) que se ejecuta en **Cloudflare Workers**.
- Un campo trampa oculto (**honeypot**) descarta a los bots sin molestar al usuario.
- Un límite de 5 envíos por minuto y por IP frena los abusos (`ratelimits` en `wrangler.jsonc`).
- Valida nombre, email, teléfono, servicio, longitud del mensaje y la aceptación de la privacidad.
- Envía dos emails con **Resend** y plantillas HTML propias (`src/data/emails.ts`):
  - a la empresa, con «responder» directo al cliente;
  - al cliente, con la confirmación de que su solicitud ha llegado.
</details>

---

## 🛠️ Tecnología

| | |
|---|---|
| **Framework** | [Astro](https://astro.build): páginas estáticas, muy poco JavaScript en el navegador |
| **Estilos** | [Tailwind CSS](https://tailwindcss.com) |
| **Hosting** | [Cloudflare Workers](https://workers.cloudflare.com), con el adaptador `@astrojs/cloudflare` |
| **Emails** | [Resend](https://resend.com) |
| **SEO** | metadatos por página, Open Graph, datos estructurados [schema.org](https://schema.org) y `@astrojs/sitemap` |
| **Contenido** | servicios y proyectos en `src/data/`, fáciles de actualizar |

<details>
<summary><b>🗂️ Estructura del proyecto</b></summary>
<br/>

```text
src/
├── components/     # Header, Hero, servicios, proceso, formulario, footer…
├── data/           # empresa, servicios, proyectos y plantillas de email
├── layouts/        # plantilla base
├── pages/
│   ├── index.astro         # inicio
│   ├── services/           # detalle de servicios
│   ├── projects/           # proyectos con filtros
│   ├── privacy/            # textos legales
│   ├── 404.astro           # página no encontrada
│   └── api/contact.ts      # endpoint del formulario
└── assets/         # fotos de obras y logos
```
</details>

<details>
<summary><b>💻 Ejecutarlo en local</b></summary>
<br/>

```bash
git clone https://github.com/manuelcuesta2005/gevid-reformas.git
cd gevid-reformas
npm install
cp .env.example .env   # rellénalo; los datos del ejemplo son ficticios
npm run dev            # http://localhost:4321
```

Los datos de la empresa (`PUBLIC_EMPRESA_*`) no están en el repositorio: se leen al compilar, así que deben existir donde se ejecute `npm run build`. Si falta alguno obligatorio, la compilación se detiene.

Para que el formulario envíe emails hacen falta estas variables (en `.env` en local, o como secretos del Worker en Cloudflare):

```bash
RESEND_API_KEY=...
EMAIL_FROM="Gevid Reformas <web@tu-dominio>"
EMAIL_EMPRESA=correo@empresa.com   # varias direcciones, separadas por comas
```

```bash
npm run build           # genera dist/
npm run generate-types  # genera los tipos de Cloudflare
```
</details>

<details>
<summary><b>✏️ Dónde se cambia cada cosa</b></summary>
<br/>

- Teléfono, correo, direcciones, razón social y CIF: variables `PUBLIC_EMPRESA_*` (ver `.env.example`)
- Horario y redes: `src/data/enterprise.ts`
- Servicios: `src/data/services.ts` (las tarjetas de la portada, en `src/components/ServiceSection.astro`)
- Proyectos: `src/data/projects.ts`
- Correos del formulario: `src/data/emails.ts`
- Cabeceras de seguridad: `public/_headers`
</details>

---

## 💼 ¿Quieres una web así?

Si tienes un negocio y quieres una web **rápida, a medida y que te traiga clientes**, puedo hacer la tuya:

- 🎨 Diseño a medida con tu marca, tus fotos y tus servicios
- 📱 Perfecta en móvil
- 📨 Formulario de contacto con emails automáticos
- ⚡ Rápida, segura y preparada para aparecer en Google
- 🌐 Publicada con tu dominio

<div align="center">

[![Escríbeme](https://img.shields.io/badge/Escr%C3%ADbeme-mcuesta.developer2%40gmail.com-EF5F17?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mcuesta.developer2@gmail.com?subject=Quiero%20una%20web%20para%20mi%20negocio)

Cuéntame a qué se dedica tu negocio y qué necesitas, y te respondo con una propuesta.

</div>

---

## 👤 Autor

<div align="center">

<a href="https://github.com/manuelcuesta2005"><img src=".github/assets/author-manuelcuesta2005.svg" alt="Manuel Cuesta (@manuelcuesta2005)" width="426" /></a>

</div>
