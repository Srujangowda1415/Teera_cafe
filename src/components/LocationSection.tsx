"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  ArrowUpRight,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { teeraConfig } from "@/config/teera";

export function LocationSection() {
  const { city, address, contact, hours, social, maps } = teeraConfig.location;

  return (
    <section
      id="location"
      className="bg-[#F5F0E6] py-20 sm:py-28 lg:py-32 text-[#182D29]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#9B7652]">
              {teeraConfig.location.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#182D29]">
              {teeraConfig.location.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#182D29]/80">
              {teeraConfig.location.subheading}
            </p>

            <div className="mt-8 space-y-6 border-t border-[#D8C7A3]/70 pt-7">
              {/* Address & Landmark */}
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B77C53]" />
                <div>
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9B7652]">
                    Address · {city}
                  </h3>
                  <div className="mt-1.5 space-y-0.5 text-sm sm:text-base text-[#182D29]">
                    {address.lines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-[#9B7652]">
                    Landmark: {address.landmark}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#B77C53]" />
                <div>
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9B7652]">
                    Opening Hours
                  </h3>
                  <div className="mt-1.5 space-y-1 text-sm sm:text-base text-[#182D29]">
                    {hours.schedule.map((row) => (
                      <p key={row.days}>
                        <span className="font-medium">{row.days}:</span>{" "}
                        <span className="text-[#182D29]/80">{row.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#B77C53]" />
                <div>
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9B7652]">
                    Phone
                  </h3>
                  {contact.phoneHref ? (
                    <a
                      href={contact.phoneHref}
                      className="mt-1.5 inline-block text-sm sm:text-base text-[#182D29] hover:text-[#B77C53] transition-colors"
                    >
                      {contact.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-1.5 text-sm sm:text-base text-[#182D29]/80">
                      {contact.phoneDisplay}
                    </p>
                  )}
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start gap-4">
                <InstagramIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#B77C53]" />
                <div>
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9B7652]">
                    Instagram
                  </h3>
                  {social.instagramUrl ? (
                    <a
                      href={social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-sm sm:text-base text-[#182D29] hover:text-[#B77C53] transition-colors"
                    >
                      <span>{social.instagramHandle}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <p className="mt-1.5 text-sm sm:text-base text-[#182D29]/80">
                      {social.instagramHandle}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons: Get Directions, Call Us, WhatsApp */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 sm:flex-initial items-center justify-center gap-2 bg-[#182D29] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#B77C53] transition-colors"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>

              {contact.phoneHref ? (
                <a
                  href={contact.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#182D29]/30 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#182D29] hover:bg-[#182D29] hover:text-[#F5F0E6] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Us</span>
                </a>
              ) : (
                <span
                  title="Configure phoneHref in src/config/teera.ts"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#D8C7A3] bg-[#D8C7A3]/20 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#182D29]/60"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Us (Pending)</span>
                </span>
              )}

              {contact.whatsappUrl ? (
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#182D29]/30 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#182D29] hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <span
                  title="Configure whatsappUrl in src/config/teera.ts"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#D8C7A3] bg-[#D8C7A3]/20 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#182D29]/60"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp (Pending)</span>
                </span>
              )}
            </div>
          </motion.div>

          {/* Interactive Google Map Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-xl border border-[#D8C7A3] bg-[#EFE8DA] shadow-md">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full">
                <iframe
                  src={maps.embedUrl}
                  title="Interactive Google Map for Teera Resto Cafe"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              {!maps.isConfigured && (
                <div className="border-t border-[#D8C7A3]/70 bg-[#EFE8DA] px-4 py-2.5 text-xs text-[#9B7652]">
                  Interactive map currently centred on Bengaluru. Update{" "}
                  <code className="font-mono text-[#182D29]">location.maps</code>{" "}
                  in <code className="font-mono text-[#182D29]">src/config/teera.ts</code>{" "}
                  with Teera&apos;s exact pin or coordinates.
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
