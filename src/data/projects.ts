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
  imagen: string;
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
    imagen: "src/assets/reforma1.jpeg",
    alt: "Interior reformado con grandes ventanales",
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
    imagen: "src/assets/rehabilitacion3.jpeg",
    alt: "Fachada de edificio rehabilitada",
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
    imagen: "src/assets/andamios1.jpeg",
    alt: "Andamio instalado en fachada histórica",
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
    imagen: "src/assets/reforma2.jpeg",
    alt: "Cocina abierta al salón con suelo de madera",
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
    imagen: "src/assets/rehabilitacion5.jpeg",
    alt: "Detalle de fachada con carpintería oscura",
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
    imagen: "src/assets/andamios2.jpeg",
    alt: "Andamio multidireccional en obra de rehabilitación",
  },
];