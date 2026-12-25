import {
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaWhatsapp,
} from "react-icons/fa6";

// import { Button } from "./ui/button";
// import { Input } from "./ui/input";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "#contact" },
];

const footerServices = [
  "Brand Identity",
  "Web Development",
  "Content Creation",
  "Ad Campaigns",
  "SEO Services",
  "Social Media Growth",
];

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/toplink.rw",
    icon: FaInstagram,
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: FaLinkedinIn,
  },
  {
    label: "Twitter",
    href: "#",
    icon: FaXTwitter,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/250780716326",
    icon: FaWhatsapp,
  },
];

export default function Footer() {
  return (
    <footer
      className="relative isolate w-full overflow-hidden bg-[#12161B] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[8%] w-px bg-white/[0.045]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[8%] w-px bg-white/[0.045]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-0.08em] left-1/2 z-0 -translate-x-1/2 select-none whitespace-nowrap text-[clamp(6rem,12vw,19rem)] font-black leading-none tracking-[-0.09em] text-white/[0.065]"
      >
        TOPLINK DIGITAL
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 pb-16 pt-20 sm:px-10 md:px-14 md:pb-20 md:pt-24">

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20">

          <div>
            <h2 className="max-w-2xl text-2xl font-semibold leading-none tracking-[-0.045em] sm:text-3xl md:text-4xl">
              Building digital experiences that{" "}
              <span className="text-[#f8be20]">
                move businesses forward.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/45 sm:text-xs">
              We help ambitious businesses build their identity,
              strengthen their online presence, and grow through
              purposeful digital solutions.
            </p>

            <div className="mt-12 max-w-2xl">
              <a
                href="tel:+250780716326"
                className="group flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/10 py-5 transition-colors hover:border-[#f8be20]/50"
              >
                <span className="w-24 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f8be20]">
                  Phone
                </span>

                <span className="text-md font-semibold sm:text-lg">
                  +250 780 716 326
                </span>

                <span className="text-xs text-white/40 transition-colors group-hover:text-white/80">
                  Call us directly
                </span>

                <span className="ml-auto text-lg text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#f8be20]">
                  ↗
                </span>
              </a>

              <a
                href="https://wa.me/250780716326"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/10 py-5 transition-colors hover:border-[#f8be20]/50"
              >
                <span className="w-24 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  WhatsApp
                </span>

                <span className="text-lg font-semibold sm:text-xl">
                  +250 780 716 326
                </span>

                <span className="text-sm text-white/40 transition-colors group-hover:text-white/80">
                  Quick response
                </span>

                <span className="ml-auto text-lg text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#f8be20]">
                  ↗
                </span>
              </a>

              <a
                href="mailto:info@toplinkdigital.com"
                className="group flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/10 py-5 transition-colors hover:border-[#f8be20]/50"
              >
                <span className="w-24 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
                  Email
                </span>

                <span className="text-lg font-semibold sm:text-xl">
                  info@toplinkdigital.com
                </span>

                <span className="ml-auto text-lg text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#f8be20]">
                  ↗
                </span>
              </a>
              {/* <div className="grid grid-cols-2 mt-6">
                <Button className="bg-[#f8be20] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#e6b800] sm:text-base">
                  Subscribe
                </Button>
                <Input 
                  className="w-full border border-white/10 bg-[#0B1929] px-4 py-2 text-sm text-white/80 placeholder:text-white/40 focus:border-[#f8be20] focus:ring focus:ring-[#f8be20]/30 sm:text-base" 
                  placeholder="Email"
                />
              </div> */}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:gap-x-10">

            <div>
              <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#f8be20]">
                Explore
              </h3>

              <ul className="flex flex-col gap-3">
                {navigation.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-white/60 transition-colors duration-300 hover:text-white sm:text-xs"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#f8be20]">
                What We Do
              </h3>

              <ul className="flex flex-col gap-3">
                {footerServices.map((service) => (
                  <li key={service}>
                    <a
                      href="/services"
                      className="text-sm text-white/60 transition-colors duration-300 hover:text-white sm:text-xs"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#f8be20]">
                Elsewhere
              </h3>

              <ul className="flex flex-col gap-4">
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex w-fit items-center gap-3 text-sm text-white/60 transition-colors hover:text-white sm:text-xs"
                    >
                      <Icon className="h-4 w-4 text-white/40 transition-colors group-hover:text-[#f8be20]" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        <div className="relative z-10 mt-10 flex flex-col gap-7 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-center">

          <div className="flex flex-wrap items-center gap-5">
            <img
              src="/toplink/Logo-2.webp"
              alt="TopLink Digital"
              className="h-14 w-auto object-contain sm:h-16"
            />

            <div className="h-8 w-px bg-white/15" />

            <p className="text-xs text-white/45 sm:text-sm">
              © {new Date().getFullYear()} TopLink Digital.
              All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#top"
              className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold tracking-wider text-white/80 transition-colors hover:border-[#f8be20]/50 hover:text-[#f8be20]"
            >
              <span className="text-[#f8be20] transition-transform group-hover:-translate-y-1">
                ↑
              </span>
              Back to top
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
