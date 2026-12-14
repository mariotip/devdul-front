import { faqs } from "@/lib/faq";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

// /llms.txt: resumen en Markdown para agentes de IA (https://llmstxt.org).
export function GET() {
  const url = siteConfig.url;
  const body = `# ${siteConfig.name}

> ${siteConfig.description}

DevDul es una empresa de desarrollo de software a la medida que atiende a empresas en México, en español. Construye sistemas ERP, CRM, aplicaciones web y móviles, e integra inteligencia artificial (copilotos, automatización, búsqueda y análisis de datos) dentro de esos sistemas.

## Servicios

${siteConfig.services.map((service) => `- ${service.name}: ${service.description}`).join("\n")}
- Automatización de procesos: flujos que eliminan tareas repetitivas.
- Integraciones: pagos, WhatsApp Business, correo, analítica y APIs de terceros.

## Precios y cotización

- [Cotizador en línea](${url}/#cotizador): eliges módulos de CRM, ERP o SaaS y ves al momento un precio estimado en pesos mexicanos (MXN) más IVA. La cotización se envía por WhatsApp para afinar el alcance.

## Páginas

- [Inicio](${url}/): qué hace DevDul y para quién.
- [Servicios](${url}/#servicios)
- [Cotizador](${url}/#cotizador)
- [Proceso de trabajo](${url}/#proceso)
- [Preguntas frecuentes](${url}/#preguntas)
- [Contacto](${url}/#contacto)

## Preguntas frecuentes

${faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n")}

## Contacto

- Correo: ${siteConfig.contactEmail}
- Sitio: ${url}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
