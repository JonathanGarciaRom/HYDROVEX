import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, company, email, service, message } = body;

    // Validación básica
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Faltan campos requeridos." },
        { status: 400 }
      );
    }

    // Enviar email al negocio (notificación interna)
    await resend.emails.send({
      from: "HYDROVEX Web <onboarding@resend.dev>", // cambia esto cuando tengas dominio verificado
      to: process.env.CONTACT_EMAIL!,
      subject: `Nueva solicitud de cotización — ${name} (${company})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0C10; color: #F1F5F9; padding: 2rem; border-radius: 8px;">
          <h2 style="color: #2563EB; font-size: 1.4rem; margin-bottom: 1.5rem; text-transform: uppercase; letter-spacing: 0.05em;">
            Nueva solicitud de cotización
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 0.6rem 0; color: #64748B; font-size: 0.85rem; width: 140px; text-transform: uppercase; letter-spacing: 0.05em;">Nombre</td>
              <td style="padding: 0.6rem 0; color: #F1F5F9;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 0.6rem 0; color: #64748B; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em;">Empresa</td>
              <td style="padding: 0.6rem 0; color: #F1F5F9;">${company || "—"}</td>
            </tr>
            <tr>
              <td style="padding: 0.6rem 0; color: #64748B; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em;">Email</td>
              <td style="padding: 0.6rem 0; color: #2563EB;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 0.6rem 0; color: #64748B; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em;">Servicio</td>
              <td style="padding: 0.6rem 0; color: #F1F5F9;">${service || "No especificado"}</td>
            </tr>
          </table>
          <div style="margin-top: 1.5rem; padding: 1.25rem; background: #1C2333; border-left: 3px solid #2563EB; border-radius: 0 4px 4px 0;">
            <p style="color: #64748B; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.5rem;">Mensaje</p>
            <p style="color: #F1F5F9; line-height: 1.6; margin: 0;">${message}</p>
          </div>
          <div style="margin-top: 1.5rem; text-align: center;">
            <a href="mailto:${email}" style="display: inline-block; background: #2563EB; color: white; padding: 0.75rem 2rem; text-decoration: none; font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; border-radius: 4px;">
              Responder a ${name}
            </a>
          </div>
          <p style="color: #374151; font-size: 0.75rem; text-align: center; margin-top: 2rem;">
            Enviado desde el formulario de contacto de hydrovex.mx
          </p>
        </div>
      `,
    });

    // Enviar confirmación automática al cliente
    await resend.emails.send({
      from: "HYDROVEX Industrial <onboarding@resend.dev>",
      to: email,
      subject: "Recibimos tu solicitud — HYDROVEX Industrial",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0C10; color: #F1F5F9; padding: 2rem; border-radius: 8px;">
          <h2 style="color: #2563EB; font-size: 1.4rem; margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.05em;">
            HYDRO<span style="color:#F1F5F9;">VEX</span>
          </h2>
          <hr style="border: none; border-top: 1px solid #1C2333; margin: 1rem 0 1.5rem;" />
          <p style="color: #F1F5F9; line-height: 1.7;">Hola <strong>${name}</strong>,</p>
          <p style="color: #94A3B8; line-height: 1.7;">
            Recibimos tu solicitud de cotización para <strong style="color:#F1F5F9;">${service || "proyecto industrial"}</strong>.
            Un ingeniero de nuestro equipo se pondrá en contacto contigo en un plazo máximo de <strong style="color:#2563EB;">24 horas hábiles</strong>.
          </p>
          <div style="margin: 1.5rem 0; padding: 1.25rem; background: #1C2333; border-radius: 4px;">
            <p style="color: #64748B; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 0.25rem;">Si necesitas atención urgente</p>
            <p style="color: #F1F5F9; font-size: 1rem; margin: 0;">+52 (222) 500 0000</p>
          </div>
          <p style="color: #374151; font-size: 0.8rem; line-height: 1.6;">
            HYDROVEX Industrial · Puebla, México<br/>
            Disponibilidad de emergencia 24/7
          </p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error al enviar email:", error);
    return NextResponse.json(
      { error: "Error interno. Intenta de nuevo." },
      { status: 500 }
    );
  }
}
