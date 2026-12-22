// Los datos de contacto y legales llegan de las variables de entorno al compilar
// (ver astro.config.mjs y .env.example): no los escribas aquí, el repo es público.
import {
  PUBLIC_EMPRESA_RAZON_SOCIAL,
  PUBLIC_EMPRESA_CIF,
  PUBLIC_EMPRESA_DIRECCION,
  PUBLIC_EMPRESA_DIRECCION2,
  PUBLIC_EMPRESA_TELEFONO,
  PUBLIC_EMPRESA_EMAIL,
  PUBLIC_EMPRESA_REGISTRO,
} from "astro:env/client";

const TELEFONO = PUBLIC_EMPRESA_TELEFONO;
const TEL = TELEFONO.replace(/\s/g, "");

export const empresa = {
  nombre: "Gevid",
  razonSocial: PUBLIC_EMPRESA_RAZON_SOCIAL,
  cif: PUBLIC_EMPRESA_CIF,
  lema: "Construimos confianza. Entregamos excelencia.",
  descripcion:
    "Reformas integrales, rehabilitación de fachadas y alquiler y montaje de andamios, con propuestas detalladas y plazos claros.",
  // Local principal (el del mapa y los textos legales) y segundo local
  direccion: PUBLIC_EMPRESA_DIRECCION,
  direccion2: PUBLIC_EMPRESA_DIRECCION2 ?? "",
  // Inscripción registral, p. ej. "Registro Mercantil de Barcelona, Tomo 0000, Folio 00, Hoja B-000000".
  // Mientras esté vacía no se muestra en el aviso legal.
  registro: PUBLIC_EMPRESA_REGISTRO ?? "",
  telefono: TELEFONO,
  telefonoHref: `tel:${TEL}`,
  whatsappHref: `https://wa.me/${TEL.replace("+", "")}?text=${encodeURIComponent(
    "Hola, quiero pedir un presupuesto"
  )}`,
  email: PUBLIC_EMPRESA_EMAIL ?? "",
  horario: "Lunes a viernes, de 8:00 a 19:00",
  // REDES SOCIALES: pega entre las comillas el enlace completo de cada perfil, por ejemplo
  // "https://www.instagram.com/nombre-del-perfil/". Mientras esté vacío, su icono no se muestra.
  redes: {
    instagram: "",
    facebook: "",
  },
};