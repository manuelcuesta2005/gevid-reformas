import type { ImageMetadata } from "astro";
import imgReformas from "../assets/photo1.jpeg";
import imgFachadas from "../assets/proyectos/industrial-despues.jpg";
import imgAndamios from "../assets/proyectos/andamio-fachada.jpg";

export interface Servicio {
  slug: string;
  eyebrow: string;
  titulo: string;
  descripcion: string;
  puntos: string[];
  cierre: string;
  ficha: { etiqueta: string; valor: string }[];
  imagen: ImageMetadata;
  caption: string;
}

export const servicios: Servicio[] = [
  {
    slug: "reformas-integrales",
    eyebrow: "01 / Espacios pensados para vivir mejor",
    titulo: "Reformas integrales",
    descripcion:
      "Replanteamos viviendas y locales para adaptar la distribución, las instalaciones y los acabados a tu forma de usarlos.",
    puntos: [
      "Distribución y renovación de espacios",
      "Instalaciones de agua y electricidad",
      "Cocinas, baños y acabados",
    ],
    cierre: "Una intervención coordinada, del planteamiento al último detalle.",
    ficha: [
      { etiqueta: "Alcance", valor: "Vivienda y local" },
      { etiqueta: "Gestión", valor: "Proyecto y licencias" },
      { etiqueta: "Ejecución", valor: "Un solo interlocutor" },
    ],
    imagen: imgReformas,
    caption: "Interior reformado",
  },
  {
    slug: "rehabilitacion-de-fachadas",
    eyebrow: "02 / Cuidar el exterior es cuidar el edificio",
    titulo: "Rehabilitación de fachadas",
    descripcion:
      "Estudiamos el estado de la fachada y definimos la intervención para recuperar su protección, su acabado y su imagen.",
    puntos: [
      "Reparación de superficies y revestimientos",
      "Tratamiento de humedades y deterioros",
      "Acabados y soluciones de aislamiento",
    ],
    cierre: "Soluciones ajustadas al estado y las necesidades de cada edificio.",
    ficha: [
      { etiqueta: "Diagnóstico", valor: "Inspección previa" },
      { etiqueta: "Sistema", valor: "SATE / reparación" },
      { etiqueta: "Normativa", valor: "CTE · DB-HE" },
    ],
    imagen: imgFachadas,
    caption: "Fachada de ladrillo y grandes ventanales",
  },
  {
    slug: "andamios",
    eyebrow: "03 / El acceso que tu obra necesita",
    titulo: "Alquiler y montaje de andamios",
    descripcion:
      "Planificamos el suministro y el montaje de andamios según el edificio, el trabajo previsto y las condiciones de acceso.",
    puntos: [
      "Elección de la estructura y el alcance",
      "Alquiler y organización del montaje",
      "Desmontaje al finalizar los trabajos",
    ],
    cierre: "Montaje seguro y a tiempo, adaptado a tu obra.",
    ficha: [
      { etiqueta: "Equipos", valor: "Homologados" },
      { etiqueta: "Normativa", valor: "UNE-EN 12810 / 12811" },
      { etiqueta: "Montaje", valor: "Personal cualificado" },
    ],
    imagen: imgAndamios,
    caption: "Andamio montado sobre la fachada de un edificio",
  },
];