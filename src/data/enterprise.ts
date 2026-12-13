const TEL = "+34613817150"; // TODO: confirmar el número real con el cliente

export const empresa = {
  nombre: "Gevid",
  razonSocial: "Gevid Reformas S.L.",
  cif: "CIF pendiente de completar",
  lema: "Construimos confianza. Entregamos excelencia.",
  descripcion:
    "Reformas integrales, rehabilitación de fachadas y alquiler y montaje de andamios, con propuestas detalladas y plazos claros.",
  direccion: "C/ d'Iscle Soler, 46, Cornellà de Llobregat",
  telefono: "+34 613 81 71 50",
  telefonoHref: `tel:${TEL}`,
  whatsappHref: `https://wa.me/${TEL.replace("+", "")}?text=${encodeURIComponent(
    "Hola, quiero pedir un presupuesto"
  )}`,
  email: "correo@tudominio.es", // TODO: correo real
  horario: "Lunes a viernes, de 8:00 a 18:00",
  mapaEmbed: "",
};