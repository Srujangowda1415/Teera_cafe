import { Clock, MapPin, Phone, Navigation } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { teeraConfig } from "@/config/teera";

export function Footer() {
  const { brand, navigation, location } = teeraConfig;

  return (
    <footer className="bg-[#122320] text-[#F5F0E6] border-t border-[#D8C7A3]/15">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl tracking-[0.22em] text-[#F5F0E6]">
                {brand.name}
              </span>
              <span className="font-kannada text-base text-[#D8C7A3]">
                {brand.kannadaName}
              </span>
            </div>
            <p className="mt-4 max-w-sm font-serif italic text-xl leading-relaxed text-[#D8C7A3]">
              &ldquo;{brand.closingLine}&rdquo;
            </p>
            <p className="mt-3 max-w-sm text-xs uppercase tracking-[0.2em] text-[#F5F0E6]/60">
              {brand.supportingTagline}
            </p>
            <div className="mt-6">
              <a
                href="#reserve"
                className="inline-flex items-center justify-center border border-[#D8C7A3]/50 bg-[#B77C53] px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F0E6] hover:bg-[#9B7652] transition-colors"
              >
                Reserve a Table
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D8C7A3]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E6]/80">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#D8C7A3] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact, Hours & Location */}
          <div className="md:col-span-5 space-y-3.5 text-sm text-[#F5F0E6]/80">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D8C7A3]">
              Visit &amp; Connect
            </h3>
            <p className="flex items-start gap-2.5 pt-1">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C53]" />
              <span>
                {location.address.lines.join(", ")} ({location.city})
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B77C53]" />
              <span>
                {location.hours.schedule
                  .map((s) => `${s.days}: ${s.time}`)
                  .join(" · ")}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#B77C53]" />
              {location.contact.phoneHref ? (
                <a
                  href={location.contact.phoneHref}
                  className="hover:text-[#D8C7A3] transition-colors"
                >
                  {location.contact.phoneDisplay}
                </a>
              ) : (
                <span>{location.contact.phoneDisplay}</span>
              )}
            </p>
            <p className="flex items-center gap-2.5">
              <InstagramIcon className="h-4 w-4 shrink-0 text-[#B77C53]" />
              {location.social.instagramUrl ? (
                <a
                  href={location.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D8C7A3] transition-colors"
                >
                  {location.social.instagramHandle}
                </a>
              ) : (
                <span>{location.social.instagramHandle}</span>
              )}
            </p>
            <p className="flex items-center gap-2.5">
              <Navigation className="h-4 w-4 shrink-0 text-[#B77C53]" />
              <a
                href={location.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#D8C7A3]/40 underline-offset-4 hover:text-[#D8C7A3] transition-colors"
              >
                Open in Google Maps
              </a>
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#D8C7A3]/15 pt-8 text-xs text-[#F5F0E6]/50 sm:flex-row">
          <p>© 2026 {brand.fullName}. All rights reserved.</p>
          <p className="font-kannada tracking-wide text-[#D8C7A3]/60">
            {brand.kannadaPhrase} · Lakeside Rooftop Dining
          </p>
        </div>
      </div>
    </footer>
  );
}
