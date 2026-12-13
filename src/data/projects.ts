import type { ImageMetadata } from "astro";
import reforma1 from "../assets/reforma1.jpeg";
import reforma2 from "../assets/reforma2.jpeg";
import rehabilitacion3 from "../assets/rehabilitacion3.jpeg";
import rehabilitacion5 from "../assets/rehabilitacion5.jpeg";
import andamios1 from "../assets/andamios1.jpeg";
import andamios2 from "../assets/andamios2.jpeg";

export type Categoria = "reformas" | "fachadas" | "andamios";

export interface Proyecto {
  ref: string;
  titulo: string;
  categoria: Categoria;
  ubicacion: string;
  superficie: string;
  plazo: string;
  anio: number;
  alcance: string;
  imagen: ImageMetadata;
  alt: string;
}

export const etiquetas: Record<Categoria, string> = {
  reformas: "Reformas integrales",
  fachadas: "Fachadas",
  andamios: "Andamios",
};

export const proyectos: Proyecto[] = [
  {
    ref: "GV-2025-014",
    titulo: "Un interior abierto a la luz",
    categoria: "reformas",
    ubicacion: "Cornellà de Llobregat",
    superficie: "95 m²",
    plazo: "9 semanas",
    anio: 2025,
    alcance: "Redistribución, acabados y carpintería exterior",
    imagen: reforma1,
    alt: "Cocina en L reformada con muebles blancos, encimera gris oscuro, campana extractora, horno y ventana oscilobatiente de PVC",
  },
  {
    ref: "GV-2025-009",
    titulo: "La textura de una nueva fachada",
    categoria: "fachadas",
    ubicacion: "Barcelona",
    superficie: "640 m²",
    plazo: "14 semanas",
    anio: 2025,
    alcance: "Revestimiento y protección exterior",
    imagen: rehabilitacion3,
    alt: "Fachada de ladrillo visto con grandes ventanales de carpintería oscura y paños de pavés, reflejando el cielo",
  },
  {
    ref: "GV-2024-031",
    titulo: "Geometría para trabajar en altura",
    categoria: "andamios",
    ubicacion: "L'Hospitalet",
    superficie: "820 m²",
    plazo: "3 días de montaje",
    anio: 2024,
    alcance: "Estructura homologada y accesos",
    imagen: andamios1,
    alt: "Andamio tubular de varias alturas montado sobre fachada de ladrillo y revestimiento claro en una calle urbana",
  },
  {
    ref: "GV-2025-021",
    titulo: "Continuidad entre cocina y salón",
    categoria: "reformas",
    ubicacion: "Sant Feliu de Llobregat",
    superficie: "110 m²",
    plazo: "12 semanas",
    anio: 2025,
    alcance: "Espacios conectados y materiales cálidos",
    imagen: reforma2,
    alt: "Baño reformado con mueble de lavabo blanco, inodoro suspendido, alicatado blanco y pared de gres con relieve gris",
  },
  {
    ref: "GV-2024-018",
    titulo: "El cuidado del detalle exterior",
    categoria: "fachadas",
    ubicacion: "Esplugues de Llobregat",
    superficie: "310 m²",
    plazo: "8 semanas",
    anio: 2024,
    alcance: "Encuentros y acabados exteriores",
    imagen: rehabilitacion5,
    alt: "Fachada blanca de patio interior con terrazas escalonadas, macetas con plantas y reja metálica en planta baja",
  },
  {
    ref: "GV-2025-027",
    titulo: "Una estructura al servicio de la obra",
    categoria: "andamios",
    ubicacion: "Sant Joan Despí",
    superficie: "1.150 m²",
    plazo: "4 días de montaje",
    anio: 2025,
    alcance: "Plataformas de trabajo y montaje",
    imagen: andamios2,
    alt: "Andamio multidireccional con plataformas de trabajo en patio interior de edificio de fachada amarilla con terrazas",
  },
];

export const servicioPorCategoria: Record<Categoria, string> = {
  reformas: "reformas-integrales",
  fachadas: "rehabilitacion-de-fachadas",
  andamios: "andamios",
};