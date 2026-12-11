
"use client";

import Image from "next/image";

const partners = [
  { alt: "VaultPay", src: "/partners/VaultPay.svg" },
  { alt: "Crystal Homes", src: "/partners/Crystal-Homes.svg" },
  { alt: "Treks&Tales", src: "/partners/TreksTales.svg" },
  { alt: "Ade Solar", src: "/partners/Ade-Solar.svg" },
  { alt: "Nova Beach Resort Rubavu", src: "/partners/Nova-Beach-Resort-Rubavu.svg" },
  { alt: "Kigali Drive Car Rentals", src: "/partners/Kigali-Drive-Car-Rentals.svg" },
];

function PartnerRow({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="w-full overflow-hidden">
      <div
        className={`partner-marquee-track flex w-max flex-nowrap ${
          reverse ? "partner-marquee-reverse" : ""
        }`}
      >
        {[0, 1, 2, 3].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 flex-nowrap bg-[#12161B] items-center gap-0 pr-0"
          >
            {partners.map((partner) => (
              <div
                key={partner.alt}
                className="group flex h-12 w-[180px] shrink-0 items-center justify-center border border-gray-200 bg-[#F1F2F5] p-3 transition-colors duration-300 hover:bg-white md:h-24 md:w-[220px]"
              >
                <div className="relative h-12 w-full md:h-14">
                  <Image
                    src={partner.src}
                    alt={copy === 0 ? partner.alt : ""}
                    fill
                    sizes="220px"
                    className="partner-monochrome object-contain transition-all duration-300 group-hover:!grayscale-0 group-hover:!brightness-100 group-hover:!opacity-100"
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  return (
    <section className="w-full overflow-hidden bg-white mb-15">
      <div className="mx-auto mb-10 max-w-7xl px-6 pt-7 text-center">
        <h2 className="font-karla text-4xl font-bold tracking-tight text-[#030912] md:text-6xl">
          Meet our <span className="text-[#f8be20]">Partners</span>
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-8 text-gray-600 md:text-base">
          We believe great things happen when industry leaders come together.
        </p>
      </div>

      <div className="flex flex-col gap-0">
        <PartnerRow />
        <PartnerRow reverse />
      </div>
    </section>
  );
}
