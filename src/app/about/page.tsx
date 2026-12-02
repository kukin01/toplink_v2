
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stats = [
  { number: "7+", label: "Years of expertise" },
  { number: "100+", label: "Brands amplified" },
  { number: "300K+", label: "Impressions generated" },
];

const pillars = [
  {
    title: "RESULT DRIVEN",
    number: "01",
    description:
      "Every strategy is backed by data and focused on growth.",
  },
  {
    title: "CLIENT CENTERED",
    number: "02",
    description:
      "Your success is the foundation of our strategies and work.",
  },
  {
    title: "INNOVATION",
    number: "03",
    description:
      "We push creative boundaries to build standout brands.",
  },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-image",
        { y: 65, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-gallery",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".about-pillar",
        { y: 35, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-pillars",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".about-content",
        { x: 40, autoAlpha: 0 },
        {
          x: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-content",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".about-stat",
        { y: 20, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-stats",
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="w-full overflow-hidden bg-white text-[#030912]"
    >
      <section
        id="who-we-are"
        className="px-5 pb-8 pt-28 sm:px-8 md:px-12 md:pb-10 md:pt-32"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="mb-12">
              <h1 className="max-w-lg text-4xl font-bold leading-none sm:text-5xl md:text-6xl">
                More than a digital agency.
              </h1>
            </div>

            <div className="about-gallery grid grid-cols-1 items-start gap-1 sm:gap-2">
              <div className="about-image relative mt-0 overflow-hidden rounded-2xl sm:rounded-3xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/toplink/web-designer.jpg"
                    alt="Toplink Digital project showcase"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="about-image relative mt-3 overflow-hidden rounded-2xl sm:rounded-3xl">
                <div className="relative aspect-[24/10] w-full">
                  <Image
                    src="/toplink/digital-marketing.jpg"
                    alt="Toplink Digital creative project"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="about-content lg:pt-8">
            <div className="space-y-6">
              <p className="text-xl font-semibold leading-relaxed sm:text-2xl">
                We bring different parts of the digital journey together to
                create experiences that move businesses forward.
              </p>

              <p className="text-sm leading-8 text-[#030912]/65 sm:text-base">
                At Toplink Digital, we believe great digital work starts with
                understanding the bigger picture. A strong brand needs more
                than a logo. A website needs more than good visuals. And growth
                requires more than simply being online.
              </p>

              <p className="font-inter text-sm leading-8 text-[#030912]/65 sm:text-base">
                That is why we connect creative thinking, digital design,
                development, and marketing into a more unified approach. Our
                goal is to help businesses communicate clearly, create
                meaningful connections, and build for what comes next.
              </p>
            </div>

            <div className="about-stats mt-12 border-t border-[#1B354D]/15">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="about-stat flex items-center justify-between gap-4 border-b border-[#1B354D]/15 py-5"
                >
                  <p className="font-inter text-xs font-semibold uppercase tracking-[0.12em] text-[#030912]/60 sm:text-sm">
                    {stat.label}
                  </p>

                  <p className="whitespace-nowrap font-karla text-3xl font-bold tracking-tight text-[#030912] sm:text-4xl">
                    {stat.number}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="about-pillars col-span-full mt-20 px-5 pb-8 pt-18 sm:px-8 md:mt-10 md:px-12 md:pb-10 md:pt-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <h2 className="max-w-lg text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              <span className="mb-3 block text-sm leading-relaxed tracking-[0.12em] text-[#E5AD00]">
                What drive us
              </span>
              The principles behind our work.
            </h2>
            <p className="max-w-lg font-inter text-sm leading-7 text-[#030912]/65 md:text-base">
              From innovative web design to data-driven marketing, we help brands grow, connect,
              and stand out in a crowded digital landscape. Our team blends creativity, strategy,
              and technology to deliver solutions that don’t just look great they work.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.number}
                className="about-pillar relative text-center"
              >
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#030912]/60 sm:text-xs">
                  {pillar.title}
                </p>

                <div className="relative mb-5 flex items-center justify-center">
                  <span className="font-karla text-6xl font-bold tracking-wider text-[#E5AD00] sm:text-7xl">
                    {pillar.number}
                  </span>

                  {index !== pillars.length - 1 && (
                    <div className="absolute left-[calc(60%+55px)] hidden h-0.5 right-[calc(-60%+55px)] bg-[#1B354D]/30 md:block mr-7" />
                  )}
                </div>

                <p className="mx-auto max-w-[260px] font-inter text-sm leading-7 text-[#030912]/65">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
