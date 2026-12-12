
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const serviceCategories = [
  "Web Development",
  "Brand Identity",
  "SEO Services",
  "Digital Marketing",
  "Content Creation",
  "Ad Campaign",
  "Social Media Growth",
];
const categories = ["Web Development", "Brand Identity", "Digital Marketing"];
const allCategories = [
  "All",
  ...categories,
  ...serviceCategories.filter((category) => !categories.includes(category)),
];

const projects = [
  {
    name: "Biomasster",
    link: "https://biomassters.co",
    categories,
    src: "/portfolio/port-1.png",
    description:
      "Biomasster is a pellet cooking company setting out to prove that customer-centricity and enormaous positive impact can go hand-in-hand with financial profitability.",
    layout: "large",
  },
  {
    name: "YoKigali",
    link: "https://yokigali.com",
    categories,
    src: "/portfolio/port-2(1).jpg",
    description:
      "A three-in-one wellness retreat featuring a cafe, a yoga studio and a bed & breakfast for travelers and locals.",
    layout: "small",
  },
  {
    name: "PEAL",
    link: "https://peal.rw/cooko/",
    categories,
    src: "/portfolio/port-3.png",
    description:
      "A poultry company providing high-quality, affordable and halal-certified chicken products",
    layout: "small",
  },
  {
    name: "Pictures from a far",
    link: "https://peal.rw/cooko/",
    categories,
    src: "/portfolio/port4(1).jpg",
    description: "an art gallery and eco-tour provider offering fine art prints and curated travel adventures in Rwand and East Africa.",
    layout: "large",
  },
  {
    name: "Wind Land Hotel",
    link: "https://windland.windlandhotels.com",
    categories,
    src: "/portfolio/windlandhotels.jpg",
    description: "A serene, user-friendly site showcasing lakeside luxury, cozy rooms, and premium services for relaxation",
    layout: "small",
  },
  {
    name: "Kigali Drive",
    link: "https://kigalidrive.com",
    categories,
    src: "/portfolio/kigali-drive.jpg",
    description: "A sleek, user-friendly site highlighting a diverse car rental fleet and a range of services to car renters in Kigali.",
    layout: "large",
  },
  {
    name: "Treks and tales safaris",
    link: "https://treksandtales.com",
    categories,
    src: "/portfolio/trekstales.jpg",
    description: "A visually captivating site showcasing a variety of safari packages, wildlife experiences, and travel services in East Africa.",
    layout: "small",
  },
  {
    name: "Duhuze",
    link: "https://www.rsvp-duhuze.com",
    categories: serviceCategories,
    src: "/izyo/duhuze.png",
    description:
      "A digital platform for creating events and managing guest experiences.",
    layout: "large",
  },
  {
    name: "Dusinye",
    link: "https://esign-dusinye.com",
    categories: serviceCategories,
    src: "/izyo/e-dusinye.png",
    imageFit: "contain",
    description:
      "A smarter way to manage documents and electronic signatures.",
    layout: "small",
  },
  {
    name: "Zamo Sport",
    link: "https://zamo-sport.com",
    categories: serviceCategories,
    src: "/izyo/zamo.png",
    imageFit: "contain",
    description:
      "A platform designed to simplify sports leagues, teams and competitions.",
    layout: "small",
  },
];

export default function PortfolioPage() {
  const pageRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) =>
          project.categories.includes(selectedCategory)
        );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.from(".portfolio-intro", {
        y: 45,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
      });

      const projectCards =
        gsap.utils.toArray<HTMLElement>(".portfolio-project");

      projectCards.forEach((card, index) => {
        if (index === 0 || index === 1) {
          gsap.set(card, {
            y: 0,
            autoAlpha: 1
          });
          return;
        }
        gsap.fromTo(
          card,
          {
            y: 65,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="min-h-screen w-full overflow-hidden bg-white text-[#030912]"
    >
      <section className="px-5 pb-8 pt-28 sm:px-8 md:px-12 md:pb-10 md:pt-32">
        <div className="portfolio-intro mx-auto max-w-6xl">
          <p className="mb-5 font-inter text-xs font-bold uppercase tracking-[0.25em] text-[#030912]/65">
            Our portfolio
          </p>

          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <h1 className="max-w-3xl font-karla text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Ideas brought
              <br />
              to <span className="text-[#FFC400]">life.</span>
            </h1>

            <p className="max-w-md font-inter text-sm leading-8 text-[#030912]/65 md:justify-self-end md:text-base">
              Every project is an opportunity to create something meaningful.
              Explore a selection of work shaped by creativity, strategy, and
              attention to detail.
            </p>
          </div>

          <div
            aria-label="Filter projects by category"
            className="mt-12 flex flex-wrap items-center gap-2"
          >
            {allCategories.map((category) => (
              <button
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border bg-white px-4 py-2 font-inter text-xs font-semibold transition-colors ${
                selectedCategory === category
                ? "border-2 border-[#030912] text-[#030912]"
                : "border-[#1B354D]/25 text-[#030912]/65 hover:border-[#030912]"
              }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="mt-3 h-px w-full bg-[#1B354D]/15 md:mt-5" />
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 md:px-12 md:pb-32">
        <div className="mx-auto max-w-6xl">
          {/* <div className="mb-10 flex items-center justify-between">
            <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-[#030912]/50">
              Selected work
            </p> */}
          {/* </div> */}

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12 md:gap-y-16">
              {filteredProjects.map((project, index) => {
                const isLarge = project.layout === "large";
                const imageFit =
                  "imageFit" in project && project.imageFit === "contain";

                return (
                  <article
                    key={project.name}
                    className={`portfolio-project group ${
                      index === 0
                        ? "md:col-span-7"
                        : index === 1
                          ? "md:col-span-5 md:mt-10"
                          : index === 2
                            ? "md:col-span-5"
                            : index === 3
                              ? "md:col-span-7 md:mt-10"
                              : index === 4
                                ? "md:col-span-5"
                                : index === 5
                                  ? "md:col-span-7 md:mt-10"
                                  : index === 6
                                    ? "md:aspect-5/3 md:col-span-5"
                                    : index === 7
                                      ? "md:col-span-7 md:mt-10"
                                      : index === 8
                                        ? "md:aspect-4/3 md:col-span-5"
                                        : index === 9
                                          ? "md:col-span-7 md:mt-10"
                                          : "md:col-span-5"
                                  
                    }`}
                  >
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <div
                        className={`relative w-full overflow-hidden ${
                          imageFit ? "" : "rounded-3xl bg-[#F0F0F0]"
                        } ${isLarge ? "aspect-4/2" : "aspect-5/3"}`}
                      >
                        <Image
                          src={project.src}
                          alt={project.name}
                          fill
                          sizes={
                            isLarge
                              ? "(max-width: 768px) 100vw, 60vw"
                              : "(max-width: 768px) 100vw, 40vw"
                          }
                          className={`transition-transform rounded-md duration-700 ease-out ${
                            imageFit
                              ? "object-contain p-4"
                              : "object-cover group-hover:scale-[1.04]"
                          }`}
                        />

                        <div className="absolute inset-0 bg-[#030912]/0 transition-colors duration-500 group-hover:bg-[#030912]/10" />

                        <div className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-[#030912] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <ArrowUpRight size={21} />
                        </div>
                      </div>

                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div>
                          <div className="mb-3 flex flex-wrap gap-2">
                            {project.categories.map((category) => (
                              <span
                                key={category}
                                className="rounded-full border border-[#1B354D]/25 px-3 py-1 font-inter text-[10px] font-bold uppercase tracking-[0.12em] text-[#030912]/70"
                              >
                                {category}
                              </span>
                            ))}
                          </div>

                          <h2 className="font-karla text-2xl font-bold transition-colors duration-300 sm:text-3xl">
                            {project.name}
                          </h2>

                          <p className="mt-3 max-w-md font-inter text-sm leading-7 text-[#030912]/60">
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </a>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="font-inter text-sm text-[#030912]/65">
              No projects found in this category yet.
            </p>
          )}
        </div>
      </section>

    </main>
  );
}
