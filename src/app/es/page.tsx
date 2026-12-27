import Link from "next/link";
import { pageMetadata } from "@/config/search";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { ContactForm } from "../contact/ContactForm";
import { contactConfig } from "../contact/config";
import { projects } from "../projects/catalog";

export const metadata = pageMetadata("/es", "Desarrollador de software y bases de datos",
  "Conoce la experiencia de Dario Turin en ASP.NET Core y SQL Server, explora sus proyectos y contacta con él en español o inglés.");

const summaries: Record<string, string> = {
  instaverse: "Aplicación para compartir fotos, añadir etiquetas y explorar publicaciones. El formulario conserva el borrador al girar el teléfono.",
  "best-online-shop": "Tienda en línea con búsqueda de productos, navegación por categorías y carrito de compras.",
  "inventory-reservations": "Ejercicio de diseño en Oracle SQL y PL/SQL. Simula dos pedidos que compiten por las últimas unidades de un producto.",
  portfolio: "Portafolio con una rueda de navegación en escritorio y un menú en la cabecera en móviles.",
};

export default function SpanishPortfolio() {
  return (
    <article id="perfil" lang="es" className="space-y-9">
      <Link href="/" lang="en" className="inline-block py-3 underline">English</Link>
      <SectionHeading eyebrow="Sobre mí" title={siteConfig.name} description="Desarrollador de software y bases de datos" />
      <p>Vivo en Tulsa, Oklahoma. Busco un puesto de desarrollador de software o full stack de nivel junior. Trabajo con C#, ASP.NET Core, SQL Server y React.</p>
      <div className="flex flex-wrap gap-4">
        <a className="rounded-lg bg-accent-active px-5 py-3" href="#contacto">Hablemos de una oportunidad</a>
        <a className="py-3 underline" href={siteConfig.resumePdf + "?download=1"} download>Descargar CV en inglés (PDF)</a>
      </div>
      <section id="experiencia" className="scroll-mt-8 space-y-4">
        <h2 className="text-3xl">Experiencia y formación</h2>
        <h3 className="text-xl">TIVIT · Junio a septiembre de 2023</h3>
        <p>Como practicante full stack, desarrollé endpoints en ASP.NET Core para Volumetry, los conecté a la interfaz, mantuve la base de datos SQL Server y desplegué actualizaciones en IIS.</p>
        <h3 className="text-xl">Shift Outsourcing · Julio a septiembre de 2022</h3>
        <p>Durante mis prácticas, diseñé y desarrollé desde cero dos páginas de aterrizaje para Conexo en WordPress, adapté el diseño a distintos tamaños de pantalla con HTML y CSS e incorporé validación de formularios con JavaScript.</p>
        <p>Estudié Diseño y Desarrollo de Software en Tecsup, Lima, Perú (2020–2023). Hablo español nativo e inglés avanzado.</p>
      </section>
      <section data-swipe-region id="proyectos" className="scroll-mt-8 space-y-5">
        <h2 className="text-3xl">Proyectos</h2>
        {projects.filter(item => summaries[item.slug]).map(item => (
          <GlassCard key={item.slug}>
            <h3 className="text-2xl">{item.slug === "portfolio" ? "Portafolio" : item.slug === "inventory-reservations" ? "Reservas de inventario" : item.title}</h3>
            <p className="my-3 text-muted">{summaries[item.slug]}</p>
            <p>{item.technologies.join(" · ")}</p>
            <div className="flex flex-wrap gap-4">
              <Link className="py-3 underline" href={`/projects/${item.slug}`} hrefLang="en">Detalles en inglés</Link>
              {item.demo && <a className="py-3 underline" href={item.demo}>Ver demostración</a>}
            </div>
          </GlassCard>
        ))}
      </section>
      <section data-swipe-region id="contacto" className="scroll-mt-8 space-y-4">
        <h2 className="text-3xl">Contacto</h2>
        <p>Puedes escribirme en inglés o español a <a className="underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</p>
        <ContactForm language="es" siteKey={contactConfig()?.siteKey} />
      </section>
    </article>
  );
}
