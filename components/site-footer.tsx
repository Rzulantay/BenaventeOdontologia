import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#inicio" aria-label={`${site.name}, volver al inicio`}>
        <Image src="/images/logo-bo-light.png" alt="" width={243} height={272} className="footer-logo" />
        <span>
          {site.professional}
          <small>
            {site.role} · {site.address.street}, {site.address.city}
          </small>
        </span>
      </a>
      <a className="back-to-top" href="#inicio">
        Volver al inicio <ArrowUpRight size={14} aria-hidden="true" />
      </a>
      <p className="copyright">
        © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
      </p>
    </footer>
  );
}
