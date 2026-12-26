import { siteConfig } from "@/config/site";

export const labels = {
  en: {
    heading: "Send a message",
    name: "Name", email: "Email", subject: "Subject", message: "Message",
    sending: "Sending…", send: "Send message",
    verify: "Complete the verification before sending.",
    success: "Message accepted for delivery.",
    invalid: "Check your email and fill in all fields with more than spaces.",
    failed: "Verification failed. Wait for a new check to finish, then send again. Your message is still here.",
    error: `Unable to send. Try again later or email ${siteConfig.email} directly.`,
    network: "Could not confirm delivery. Check your connection.",
    unavailable: "Verification unavailable. Reload the page or use a profile link.",
    disabled: `Message delivery is temporarily unavailable. You can email me at ${siteConfig.email}.`,
  },
  es: {
    heading: "Envíame un mensaje",
    name: "Nombre", email: "Correo electrónico", subject: "Asunto", message: "Mensaje",
    sending: "Enviando…", send: "Enviar mensaje",
    verify: "Completa la verificación antes de enviar.",
    success: "Mensaje aceptado para su envío.",
    invalid: "Revisa tu correo y completa todos los campos.",
    failed: "La verificación falló. Espera a que termine la nueva verificación y vuelve a enviar. Tu mensaje sigue aquí.",
    error: `No se pudo enviar. Inténtalo más tarde o escríbeme a ${siteConfig.email}.`,
    network: "No se pudo confirmar el envío. Revisa tu conexión.",
    unavailable: "Verificación no disponible. Recarga la página o usa un enlace de contacto.",
    disabled: `El formulario no está disponible por el momento. Escríbeme a ${siteConfig.email}.`,
  },
};
