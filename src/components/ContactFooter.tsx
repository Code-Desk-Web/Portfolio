import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_LINKS, NAV_LINKS, NavLinkItem } from '../data/portfolio';

interface ContactFooterProps {
  onNavigate: (sectionId: NavLinkItem['id']) => void;
}

export function ContactFooter({ onNavigate }: ContactFooterProps) {
  return (
    <footer
      id="contact"
      className="relative border-t border-[rgba(244,114,182,0.2)] bg-gradient-to-b from-white via-[#FDF2F4]/65 to-[#FDF2F4] pt-20 pb-12"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Prominent Section Heading */}
          <div className="mb-14 border-b border-[rgba(244,114,182,0.18)] pb-10">
            <p className="text-sm font-medium tracking-wide text-[#BE185D]">
              Let&apos;s Collaborate
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#1F172A] sm:text-5xl">
              My Contact
            </h2>
          </div>

          {/* Clean 4-Column Layout */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {/* Column 1: Bold Name & Subtitle */}
            <div>
              <h3 className="font-display text-3xl font-bold tracking-tight text-[#1F172A]">
                Nada Ashraf
              </h3>
              <p className="mt-2 text-sm font-medium text-[#BE185D]">
                Web Developer
              </p>
              <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-[#475569]">
                Crafting feminine-luxury digital experiences, responsive web apps, and bespoke e-commerce stores.
              </p>
            </div>

            {/* Column 2: Navigation */}
            <div>
              <h3 className="text-sm font-semibold tracking-wide text-[#1F172A]">
                Navigation
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className="inline-flex min-h-[32px] items-center text-sm text-[#475569] transition-colors hover:text-[#BE185D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Social Links */}
            <div>
              <h3 className="text-sm font-semibold tracking-wide text-[#1F172A]">
                Social Links
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {/* Temporarily hidden — uncomment (and restore in src/data/portfolio.ts) to re-enable Facebook
                <li>
                  <a
                    href={CONTACT_LINKS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[36px] items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#BE185D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,114,182,0.25)] bg-white text-[#1F172A] transition-colors group-hover:border-[#EC4899] group-hover:bg-[#FDF2F4] group-hover:text-[#BE185D]">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.4l.6-3H13v-1.5c0-.28.22-.5.5-.5z" />
                      </svg>
                    </span>
                    <span>Facebook</span>
                  </a>
                </li>
                */}
                <li>
                  <a
                    href={CONTACT_LINKS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="group inline-flex min-h-[36px] items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#BE185D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,114,182,0.25)] bg-white text-[#1F172A] transition-colors group-hover:border-[#EC4899] group-hover:bg-[#FDF2F4] group-hover:text-[#BE185D]">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect width="18" height="18" x="3" y="3" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    </span>
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_LINKS.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[36px] items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#BE185D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,114,182,0.25)] bg-white text-[#1F172A] transition-colors group-hover:border-[#EC4899] group-hover:bg-[#FDF2F4] group-hover:text-[#BE185D]">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.17 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                      </svg>
                    </span>
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_LINKS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[36px] items-center gap-3 text-sm text-[#475569] transition-colors hover:text-[#BE185D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,114,182,0.25)] bg-white text-[#1F172A] transition-colors group-hover:border-[#EC4899] group-hover:bg-[#FDF2F4] group-hover:text-[#BE185D]">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                    </span>
                    <span>GitHub</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Get in Touch (WhatsApp Button) */}
            <div>
              <h3 className="text-sm font-semibold tracking-wide text-[#1F172A]">
                Get in Touch
              </h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#475569]">
                Have a brand or storefront in mind? Message directly on WhatsApp to start a conversation.
              </p>

              {/* PLACEHOLDER: Paste Nada's exact phone number in src/data/portfolio.ts (e.g. https://wa.me/2010XXXXXXXX) */}
              <motion.a
                href={CONTACT_LINKS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[rgba(244,114,182,0.38)] bg-[#FBCFE8] px-6 py-3 text-sm font-semibold text-[#1F172A] shadow-[0_12px_28px_-8px_rgba(249,168,212,0.65)] transition-all duration-200 hover:border-[#F472B6] hover:bg-[#F9A8D4] hover:shadow-[0_16px_34px_-6px_rgba(244,114,182,0.55)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </motion.a>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-[rgba(244,114,182,0.16)] pt-8 text-xs text-[#64748B] sm:flex-row">
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
