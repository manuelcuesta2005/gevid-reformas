import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { Resend } from "resend";
import { emailParaEmpresa, emailParaCliente, type Solicitud } from "../../data/emails";
import { servicios } from "../../data/services";

export const prerender = false;

const SERVICIOS = [...servicios.map((s) => s.titulo), "Otro"];

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export const POST: APIRoute = async ({ request }) => {
  try {
    // Límite por IP (ver "ratelimits" en wrangler.jsonc)
    const ip = request.headers.get("CF-Connecting-IP") ?? "local";
    const { success } = await env.CONTACT_LIMITER.limit({ key: ip });
    if (!success) {
      return json({ ok: false, error: "Has enviado varias solicitudes seguidas. Espera un minuto e inténtalo de nuevo." }, 429);
    }

    const resend = new Resend(env.RESEND_API_KEY);

    const form = await request.formData();
    if (form.get("web")) return json({ ok: true }); // honeypot

    const get = (k: string) => String(form.get(k) ?? "").trim();
    const datos: Solicitud = {
      nombre: get("nombre"),
      email: get("email"),
      telefono: get("telefono"),
      servicio: get("servicio"),
      mensaje: get("mensaje"),
    };

    const valido =
      datos.nombre.length >= 2 && datos.nombre.length <= 100 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email) && datos.email.length <= 150 &&
      datos.telefono.length >= 9 && datos.telefono.length <= 30 &&
      SERVICIOS.includes(datos.servicio) &&
      datos.mensaje.length >= 10 && datos.mensaje.length <= 3000 &&
      form.get("privacidad") === "on";

    if (!valido) return json({ ok: false, error: "Revisa los datos del formulario." }, 400);

    const empresa = emailParaEmpresa(datos);
    const { error } = await resend.emails.send({
      from: env.EMAIL_FROM,
      to: env.EMAIL_EMPRESA.split(",").map((s: string) => s.trim()),
      replyTo: datos.email,
      ...empresa,
    });

    if (error) {
      console.error("Resend (empresa):", error);
      return json({ ok: false, error: "No pudimos enviar tu solicitud. Inténtalo de nuevo." }, 500);
    }

    const { error: errCliente } = await resend.emails.send({
      from: env.EMAIL_FROM,
      to: datos.email,
      replyTo: env.EMAIL_EMPRESA.split(",")[0].trim(),
      ...emailParaCliente(datos),
    });
    if (errCliente) console.error("Resend (cliente):", errCliente);

    return json({ ok: true });
  } catch (e) {
    console.error("Error en /api/contact:", e);
    return json({ ok: false, error: "Error del servidor." }, 500);
  }
};