import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
} from "lucide-react";
import { site, whatsappLink } from "@/data/site";

const bookingUrl = whatsappLink(site.messages.booking);
const companiesUrl = whatsappLink(site.messages.companies);

export function HeroSection() {
  return (
    <section className="hero section-wrap" id="inicio">
      <div className="hero-copy">
        <span className="eyebrow">
          <span className="eyebrow-line" />
          Odontología · {site.address.city}
        </span>
        <h1>
          Salud que se siente.
          <br />
          Armonía que <em>se ve.</em>
        </h1>
        <p className="hero-tagline">{site.tagline}</p>
        <p className="hero-description">{site.introduction}</p>
        <div className="hero-actions">
          <a
            className="button button-dark"
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Agenda tu evaluación <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className="text-link" href="#tratamientos">
            Ver tratamientos <span aria-hidden="true">↘</span>
          </a>
        </div>
        <div className="hero-note">
          <span className="note-dot" />
          {site.address.street}, {site.address.city}
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-image-frame">
          <Image
            src="/images/bo-atencion.jpg"
            alt="Sebastián Benavente realizando un blanqueamiento dental"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 48vw"
            className="hero-image"
          />
        </div>
        <div className="image-caption">
          <span>{site.professional}</span>
          <span>{site.role}</span>
        </div>
        <a href="#filosofia" className="scroll-cue" aria-label="Ir a Nuestra filosofía">
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function PhilosophySection() {
  return (
    <section className="philosophy-section" id="filosofia">
      <div className="philosophy section-wrap">
        <div className="philosophy-media">
          <Image
            src="/images/bo-materiales.jpg"
            alt="Bandeja con resinas y materiales para restauraciones estéticas"
            fill
            sizes="(max-width: 760px) 100vw, 45vw"
            className="cover-image"
          />
        </div>
        <div className="philosophy-content">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Quiénes somos
          </span>
          <h2>
            Nuestra <em>filosofía</em>
          </h2>
          {site.philosophy.map((paragraph) => (
            <p className="body-copy" key={paragraph.slice(0, 24)}>
              {paragraph}
            </p>
          ))}
          <ul className="value-list" aria-label="Lo que nos distingue">
            {site.values.map((value) => (
              <li key={value}>
                <Check size={14} aria-hidden="true" />
                {value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function TreatmentsSection() {
  return (
    <section className="treatments-section" id="tratamientos">
      <div className="section-wrap">
        <div className="section-top">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Alcance de atención
            </span>
            <h2>
              Nuestros <em>tratamientos.</em>
            </h2>
          </div>
          <p>
            Selecciona cada tratamiento para conocer en qué consiste. Cada plan
            se define tras una evaluación clínica personalizada.
          </p>
        </div>
        <div className="card-grid">
          {site.treatments.map((treatment, index) => (
            <details className="disclosure-card" key={treatment.title} name="tratamiento">
              <summary>
                <span className="card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="card-heading">
                  <span className="card-title">{treatment.title}</span>
                  <span className="card-summary">{treatment.summary}</span>
                </span>
                <Plus className="card-icon" size={18} aria-hidden="true" />
              </summary>
              <div className="disclosure-body">
                <p>{treatment.description}</p>
                <a
                  className="text-link"
                  href={whatsappLink(
                    `Hola, me gustaría consultar por ${treatment.title.toLowerCase()} en BŌ Odontología.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar por este tratamiento
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </details>
          ))}
        </div>
      </div>
      <div className="photo-strip section-wrap" aria-hidden="true">
        <div className="photo-strip-item">
          <Image src="/images/bo-box.jpg" alt="" fill sizes="(max-width: 760px) 50vw, 33vw" className="cover-image" />
        </div>
        <div className="photo-strip-item">
          <Image src="/images/bo-tratamiento.jpg" alt="" fill sizes="(max-width: 760px) 50vw, 33vw" className="cover-image" />
        </div>
        <div className="photo-strip-item photo-strip-hide-mobile">
          <Image src="/images/bo-modelo.jpg" alt="" fill sizes="33vw" className="cover-image" />
        </div>
      </div>
    </section>
  );
}

export function FirstVisitSection() {
  return (
    <section className="visit-section section-wrap" aria-labelledby="primera-visita">
      <div className="section-top">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Tu primera visita
          </span>
          <h2 id="primera-visita">
            Paso a paso, <em>contigo.</em>
          </h2>
        </div>
        <p>
          Una buena experiencia es tan importante como el resultado final. Así
          acompañamos cada etapa de tu atención.
        </p>
      </div>
      <ol className="visit-steps">
        {site.firstVisit.map((step, index) => (
          <li key={step.title}>
            <span className="card-number">0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CompaniesSection() {
  const { companies } = site;

  return (
    <section className="companies-section" id="empresas">
      <div className="section-wrap">
        <div className="section-top">
          <div>
            <span className="eyebrow eyebrow-light">
              <span className="eyebrow-line" />
              Programa de beneficios
            </span>
            <h2>
              BŌ <em>empresas</em>
            </h2>
          </div>
          <p className="companies-lead">
            Cuidar la salud de tus colaboradores también es cuidar tu empresa.
          </p>
        </div>
        <div className="companies-grid">
          <div className="companies-media">
            <Image
              src="/images/bo-clinica.jpg"
              alt="Box de atención de BŌ Odontología"
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
              className="cover-image"
            />
          </div>
          <div className="companies-copy">
            {companies.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <a
              className="button button-light"
              href={companiesUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar una propuesta <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <details className="program">
          <summary className="program-toggle">
            <span>Conoce nuestro programa</span>
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <div className="program-body">
            <div className="program-block">
              <h3>Nuestra alianza</h3>
              {companies.alliance.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="program-block">
              <h3>¿Qué beneficios ofrecemos?</h3>
              <div className="benefit-grid">
                {companies.benefits.map((benefit) => (
                  <article className="benefit" key={benefit.title}>
                    <h4>{benefit.title}</h4>
                    <p>{benefit.text}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="program-columns">
              <div className="program-block">
                <h3>¿Por qué incorporar este beneficio en tu empresa?</h3>
                <p>{companies.whyIntro}</p>
                <ul className="check-list">
                  {companies.why.map((item) => (
                    <li key={item}>
                      <Check size={14} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="program-block">
                <h3>¿A quién está dirigido?</h3>
                <p>{companies.audience}</p>
              </div>
            </div>

            <div className="alliance-cta">
              <div>
                <span className="eyebrow eyebrow-light">Construyamos alianza</span>
                <p className="alliance-title">
                  Que tu empresa <em>marque la diferencia.</em>
                </p>
                <p>
                  Ofrece a tus colaboradores un beneficio que contribuya a su
                  salud y bienestar. En BŌ Odontología queremos acompañarte en
                  este compromiso.
                </p>
              </div>
              <a
                className="button button-light"
                href={companiesUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar una propuesta <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}

export function BehindSection() {
  return (
    <section className="behind section-wrap" id="detras-de-bo">
      <div className="behind-copy">
        <span className="eyebrow">
          <span className="eyebrow-line" />
          {site.professional} · {site.role}
        </span>
        <h2>
          Detrás de <em>BŌ</em>
        </h2>
        {site.behind.map((paragraph) => (
          <p className="body-copy" key={paragraph.slice(0, 24)}>
            {paragraph}
          </p>
        ))}
        <a
          className="text-link text-link-underline"
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
        >
          Sígueme en Instagram <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
      <div className="behind-media">
        <Image
          src="/images/bo-detras.jpg"
          alt="Sebastián Benavente, cirujano dentista, preparando materiales clínicos"
          fill
          sizes="(max-width: 760px) 100vw, 42vw"
          className="cover-image"
        />
      </div>
    </section>
  );
}

export function NotesSection() {
  return (
    <section className="notes-section" id="nota-bo">
      <div className="section-wrap">
        <div className="section-top">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              Educación en salud oral
            </span>
            <h2>
              Nota <em>BŌ</em>
            </h2>
          </div>
          <p>
            Información clara para cuidar tu sonrisa. Selecciona cada tema para
            leer más. No reemplaza una evaluación profesional.
          </p>
        </div>
        <div className="card-grid">
          {site.notes.map((note) => (
            <details className="disclosure-card note-card" key={note.title}>
              <summary>
                <span className="card-heading">
                  <span className="card-title">{note.title}</span>
                </span>
                <Plus className="card-icon" size={18} aria-hidden="true" />
              </summary>
              <div className="disclosure-body">
                {note.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HelpSection() {
  return (
    <section className="help-section section-wrap" aria-labelledby="ayuda">
      <div>
        <h2 id="ayuda">
          Estamos aquí para <em>ayudarte</em>
        </h2>
        <p className="body-copy">
          En BŌ Odontología queremos acompañarte en el cuidado de tu sonrisa. Si
          tienes dudas sobre nuestros tratamientos o deseas agendar una
          evaluación, estaremos encantados de orientarte.
        </p>
        <p className="body-copy">
          Contáctanos y comencemos a cuidar tu sonrisa. Agenda tu hora o
          escríbenos a través de nuestros canales de contacto.
        </p>
      </div>
      <a
        className="button button-dark button-large"
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={18} aria-hidden="true" />
        Agenda aquí
        <ArrowRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact-section" id="contacto">
      <div className="contact-inner section-wrap">
        <div className="contact-copy">
          <span className="eyebrow eyebrow-light">
            <span className="eyebrow-line" />
            Contacto
          </span>
          <h2>
            Conversemos <em>sobre tu sonrisa.</em>
          </h2>
          <div className="contact-details">
            <div className="contact-detail">
              <span className="contact-label">WhatsApp</span>
              <a
                className="contact-value"
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </div>
            <div className="contact-detail">
              <span className="contact-label">Correo electrónico</span>
              <a className="contact-value" href={`mailto:${site.email}`}>
                <Mail size={16} aria-hidden="true" />
                {site.email}
              </a>
            </div>
            <div className="contact-detail">
              <span className="contact-label">Dirección</span>
              <a
                className="contact-value"
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={16} aria-hidden="true" />
                {site.address.street}, {site.address.city}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <p className="privacy-note">
            Por tu privacidad, evita enviar antecedentes clínicos o información
            sensible por mensaje; los revisaremos en tu evaluación.
          </p>
        </div>
        <div className="contact-media">
          <Image
            src="/images/bo-vista.jpg"
            alt="Vista desde la consulta en Reñaca Norte, con el mar al atardecer"
            fill
            sizes="(max-width: 760px) 100vw, 45vw"
            className="cover-image"
          />
          <a
            className="map-chip"
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={14} aria-hidden="true" /> Cómo llegar
          </a>
        </div>
      </div>
    </section>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar por WhatsApp"
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span>Agendar</span>
    </a>
  );
}
