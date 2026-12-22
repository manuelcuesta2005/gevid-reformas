const SITE_URL = (import.meta.env.SITE ?? "https://gevidreformas.com").replace(/\/$/, "");

export interface Solicitud {
  nombre: string;
  email: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}

// IMPORTANTE: escapa todo lo que escribe el usuario antes de meterlo en HTML
export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );

function layout(titulo: string, preheader: string, cuerpo: string) {
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(titulo)}</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;">
        <tr>
          <td align="center" style="background:#1c1c1c;padding:24px;">
            <img src="${SITE_URL}/email/logo.png" width="160" alt="Gevid Reformas" style="display:block;height:auto;border:0;">  
          </td>
        </tr>
        <tr><td style="height:4px;background:#EF5F17;font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr>
          <td style="padding:32px 28px;color:#1c1c1c;font-size:16px;line-height:1.6;">
            ${cuerpo}
          </td>
        </tr>
        <tr>
          <td style="background:#1c1c1c;padding:20px 28px;color:#bdbdbd;font-size:13px;line-height:1.5;text-align:center;">
            Gevid Reformas · Reformas, fachadas y andamios<br>
            <a href="${SITE_URL}" style="color:#EF5F17;text-decoration:none;">${SITE_URL.replace(/^https?:\/\//, "")}</a>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

const fila = (k: string, v: string) => `
  <tr>
    <td style="padding:10px 0;border-bottom:1px solid #eee;color:#777;font-size:14px;width:120px;vertical-align:top;">${k}</td>
    <td style="padding:10px 0;border-bottom:1px solid #eee;color:#1c1c1c;font-size:15px;">${v}</td>
  </tr>`;

const boton = (href: string, texto: string) => `
  <a href="${href}" style="display:inline-block;background:#EF5F17;color:#1c1c1c;font-weight:bold;font-size:15px;text-decoration:none;padding:14px 28px;border-radius:10px;">${texto}</a>`;

/** Correo que recibe la empresa */
export function emailParaEmpresa(d: Solicitud) {
  const cuerpo = `
    <h1 style="margin:0 0 6px;font-size:22px;">Nueva solicitud de presupuesto</h1>
    <p style="margin:0 0 20px;color:#555;">Un cliente ha solicitado: <strong style="color:#EF5F17;">${esc(d.servicio)}</strong></p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${fila("Nombre", esc(d.nombre))}
      ${fila("Correo", `<a href="mailto:${esc(d.email)}" style="color:#1c1c1c;">${esc(d.email)}</a>`)}
      ${fila("Teléfono", `<a href="tel:${esc(d.telefono)}" style="color:#1c1c1c;">${esc(d.telefono)}</a>`)}
      ${fila("Servicio", esc(d.servicio))}
      ${fila("Proyecto", `<span style="white-space:pre-wrap;">${esc(d.mensaje)}</span>`)}
    </table>
    <p style="margin:28px 0 0;">${boton(`mailto:${esc(d.email)}`, "Responder al cliente")}</p>`;

  return {
    subject: `Nueva solicitud: ${d.servicio} — ${d.nombre}`,
    html: layout("Nueva solicitud", `${d.nombre} solicita ${d.servicio}`, cuerpo),
    text: `Nueva solicitud de ${d.nombre}\nServicio: ${d.servicio}\nCorreo: ${d.email}\nTeléfono: ${d.telefono}\n\n${d.mensaje}`,
  };
}

/**
 * Correo de confirmación que recibe el cliente.
 * No repite el mensaje, y solo saluda por el nombre si parece un nombre: la dirección la escribe
 * cualquiera en el formulario, y así nadie puede usarlo para mandar textos o enlaces a terceros.
 */
export function emailParaCliente(d: Solicitud) {
  const nombre = /^[\p{L}\s'’-]{2,50}$/u.test(d.nombre) ? d.nombre : "";
  const cuerpo = `
    <h1 style="margin:0 0 16px;font-size:22px;">¡Hemos recibido tu solicitud${nombre ? `, ${esc(nombre)}` : ""}!</h1>
    <p style="margin:0 0 16px;">Gracias por contactar con Gevid Reformas. Ya tenemos tu petición sobre
      <strong style="color:#EF5F17;">${esc(d.servicio)}</strong> y nuestro equipo la revisará para
      contactarte lo antes posible, normalmente en menos de <strong>24–48 horas laborables</strong>.</p>
    <p style="margin:24px 0 0;color:#555;font-size:14px;">Si necesitas añadir algo, responde a este correo.</p>`;

  return {
    subject: "Hemos recibido tu solicitud · Gevid Reformas",
    html: layout("Solicitud recibida", "Tu solicitud ha sido enviada correctamente", cuerpo),
    text: `Hola${nombre ? ` ${nombre}` : ""}, hemos recibido tu solicitud sobre "${d.servicio}". Te contactaremos en 24-48 horas laborables.`,
  };
}