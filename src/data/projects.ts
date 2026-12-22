import type { ImageMetadata } from "astro";
import patioAntes from "../assets/proyectos/patio-antes.jpg";
import patioDespues from "../assets/proyectos/patio-despues.jpg";
import banoAntes from "../assets/proyectos/bano-antes.jpg";
import banoDespues from "../assets/proyectos/bano-despues.jpg";
import edificioAntes from "../assets/proyectos/edificio-antes.jpg";
import edificioDespues from "../assets/proyectos/edificio-despues.jpg";
import tejadoAntes from "../assets/proyectos/tejado-antes.jpg";
import tejadoDespues from "../assets/proyectos/tejado-despues.jpg";
import cocinaAntes from "../assets/proyectos/cocina-antes.jpg";
import cocinaDespues from "../assets/proyectos/cocina-despues.jpg";
import industrialAntes from "../assets/proyectos/industrial-antes.jpg";
import industrialDespues from "../assets/proyectos/industrial-despues.jpg";
import andamioCalle from "../assets/proyectos/andamio-calle.jpg";
import andamioCalleDespues from "../assets/proyectos/andamio-calle-despues.jpg";
import casaAntes from "../assets/proyectos/casa-antes.jpg";
import casaDespues from "../assets/proyectos/casa-despues.jpg";
import escaleraAntes from "../assets/proyectos/escalera-antes.jpg";
import escaleraDespues from "../assets/proyectos/escalera-despues.jpg";
import gornalAntes from "../assets/proyectos/gornal-antes.jpg";
import gornalDespues from "../assets/proyectos/gornal-despues.jpg";
import terrazaAntes from "../assets/proyectos/terraza-antes.jpg";
import terrazaDespues from "../assets/proyectos/terraza-despues.jpg";
import andamioPatio from "../assets/proyectos/andamio-patio.jpg";

export type Categoria = "reformas" | "fachadas" | "cubiertas" | "andamios";

interface Foto {
  imagen: ImageMetadata;
  alt: string;
}

export interface Proyecto {
  titulo: string;
  categoria: Categoria;
  alcance: string;
  /** Foto del resultado */
  foto: Foto;
  /** Foto previa: si existe, la tarjeta muestra la comparación */
  previa?: Foto & { etiqueta: "Antes" | "Durante" };
  // Datos opcionales: rellénalos solo con información confirmada por el cliente
  ubicacion?: string;
  superficie?: string;
  plazo?: string;
  anio?: number;
}

export const etiquetas: Record<Categoria, string> = {
  reformas: "Reformas integrales",
  fachadas: "Fachadas",
  cubiertas: "Tejados y terrazas",
  andamios: "Andamios",
};

export const proyectos: Proyecto[] = [
  {
    titulo: "De patio deteriorado a fachada luminosa",
    categoria: "fachadas",
    alcance: "Reparación y pintura de la fachada interior de un edificio",
    previa: { etiqueta: "Durante", imagen: patioAntes, alt: "Patio interior de fachada amarilla con andamios montados" },
    foto: { imagen: patioDespues, alt: "El mismo patio con la fachada reparada y pintada de blanco" },
  },
  {
    titulo: "Un baño renovado al detalle",
    categoria: "reformas",
    alcance: "Alicatado, sanitarios, mueble de lavabo y plato de ducha",
    previa: { etiqueta: "Antes", imagen: banoAntes, alt: "Baño antiguo con azulejo estampado y ducha elevada" },
    foto: { imagen: banoDespues, alt: "Baño reformado con alicatado blanco y gris, inodoro nuevo y plato de ducha a ras" },
  },
  {
    titulo: "Nueva imagen para un edificio de viviendas",
    categoria: "fachadas",
    alcance: "Rehabilitación y pintura de la fachada principal",
    previa: { etiqueta: "Antes", imagen: edificioAntes, alt: "Fachada ocre desgastada de un edificio de tres plantas" },
    foto: { imagen: edificioDespues, alt: "El mismo edificio con la fachada pintada en gris y blanco" },
  },
  {
    titulo: "Un tejado nuevo, teja a teja",
    categoria: "cubiertas",
    alcance: "Sustitución de la cubierta de teja",
    previa: { etiqueta: "Antes", imagen: tejadoAntes, alt: "Tejado antiguo con tejas envejecidas y piezas rotas" },
    foto: { imagen: tejadoDespues, alt: "Tejado renovado con teja cerámica nueva" },
  },
  {
    titulo: "Una cocina completa desde cero",
    categoria: "reformas",
    alcance: "Mobiliario, encimera, revestimientos y electrodomésticos",
    previa: { etiqueta: "Antes", imagen: cocinaAntes, alt: "Cocina vacía durante la obra, con las paredes sin revestir" },
    foto: { imagen: cocinaDespues, alt: "Cocina reformada en L con muebles blancos y encimera oscura" },
  },
  {
    titulo: "Fachada industrial con grandes ventanales",
    categoria: "fachadas",
    alcance: "Cerramientos acristalados y acabado exterior",
    previa: { etiqueta: "Durante", imagen: industrialAntes, alt: "Edificio industrial en obra, con andamios y sin cerramientos" },
    foto: { imagen: industrialDespues, alt: "Edificio industrial terminado con grandes ventanales y fachada en azul oscuro" },
  },
  {
    titulo: "Andamio para rehabilitar una fachada completa",
    categoria: "andamios",
    alcance: "Montaje en vía pública con paso protegido",
    previa: { etiqueta: "Durante", imagen: andamioCalle, alt: "Andamio de varias alturas montado ante un edificio de viviendas" },
    foto: { imagen: andamioCalleDespues, alt: "El mismo edificio terminado, ya sin andamio" },
  },
  {
    titulo: "Una casa de pueblo con carácter",
    categoria: "fachadas",
    alcance: "Reparación, pintura y carpintería de entrada",
    previa: { etiqueta: "Antes", imagen: casaAntes, alt: "Casa de dos plantas con la fachada deteriorada y manchas de humedad" },
    foto: { imagen: casaDespues, alt: "La misma casa con la fachada pintada en malva y detalles crema" },
  },
  {
    titulo: "Escalera comunitaria puesta al día",
    categoria: "reformas",
    alcance: "Pintura de paredes y barandilla",
    previa: { etiqueta: "Antes", imagen: escaleraAntes, alt: "Escalera comunitaria con paredes y barandilla envejecidas" },
    foto: { imagen: escaleraDespues, alt: "Escalera comunitaria recién pintada, con barandilla negra" },
  },
  {
    titulo: "Fachada renovada en el Gornal",
    categoria: "fachadas",
    alcance: "Reparación y pintura de fachada y balcones",
    previa: { etiqueta: "Antes", imagen: gornalAntes, alt: "Edificio con fachada amarilla deteriorada y balcones oxidados" },
    foto: { imagen: gornalDespues, alt: "El mismo edificio con la fachada pintada en gris claro" },
    ubicacion: "L'Hospitalet de Llobregat",
  },
  {
    titulo: "Terraza impermeabilizada",
    categoria: "cubiertas",
    alcance: "Preparación de la superficie e impermeabilización",
    previa: { etiqueta: "Antes", imagen: terrazaAntes, alt: "Terraza con baldosas agrietadas y suciedad" },
    foto: { imagen: terrazaDespues, alt: "La misma terraza con impermeabilización continua de color rojo" },
  },
  {
    titulo: "Acceso seguro en un patio interior",
    categoria: "andamios",
    alcance: "Plataformas de trabajo a varias alturas",
    foto: { imagen: andamioPatio, alt: "Andamio con plataformas a varias alturas en un patio interior" },
  },
];

// Servicio que queda elegido en el formulario al pulsar "Pedir un proyecto así"
export const servicioPorCategoria: Record<Categoria, string> = {
  reformas: "Reformas integrales",
  fachadas: "Rehabilitación de fachadas",
  cubiertas: "Otro",
  andamios: "Alquiler y montaje de andamios",
};
