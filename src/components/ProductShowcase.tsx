
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const products = [
  {
    name: "Duhuze",
    tagline: "Create. Manage. Celebrate.",
    description:
      "A digital platform for creating events and managing guest experiences.",
    image: "/izyo/duhuze.png",
    href: "https://www.rsvp-duhuze.com",
  },
  {
    name: "Dusinye",
    tagline: "Documents. Signed digitally.",
    description:
      "A smarter way to manage documents and electronic signatures.",
    image: "/izyo/e-dusinye.png",
    href: "https://esign-dusinye.com",
  },
  {
    name: "Zamo Sport",
    tagline: "Bringing sports together.",
    description:
      "A platform designed to simplify sports leagues, teams and competitions.",
    image: "/izyo/zamo.png",
    href: "https://zamo-sport.com",
  },
];

export default function ProductShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const stage = stageRef.current;

    if (!section || !stage) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      stage.querySelectorAll(".product-screenshot")
    );

    const descriptions = gsap.utils.toArray<HTMLElement>(
      stage.querySelectorAll(".product-description")
    );

    if (cards.length !== 3 || descriptions.length !== 3) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px)",
        reducedMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const conditions = context.conditions as {
          desktop: boolean;
          reducedMotion: boolean;
        };

        if (!conditions.desktop) return;

        const activeWidth = "54%";
        const sideWidth = "37%";

        const getPositions = () => {
          const stageWidth = stage.clientWidth;

          return {
            left: -(stageWidth * 0.235),
            center: 0,
            right: stageWidth * 0.235,
          };
        };

        const positions = getPositions();

        if (conditions.reducedMotion) {
          cards.forEach((card, index) => {
            gsap.set(card, {
              left: "50%",
              xPercent: -50,
              x: [positions.center, positions.left, positions.right][index],
              width: index === 0 ? activeWidth : sideWidth,
              scale: index === 0 ? 1 : 0.82,
              zIndex: index === 0 ? 6 : index === 1 ? 4 : 3,
              autoAlpha: 1,
              transformOrigin: "center center",
            });
          });
          gsap.set(descriptions, { autoAlpha: 0, y: 0 });
          gsap.set(descriptions[0], { autoAlpha: 1 });
          return;
        }

        cards.forEach((card, index) => {
          gsap.set(card, {
            left: "50%",
            xPercent: -50,
            x: [
              positions.center,
              positions.left,
              positions.right,
            ][index],
            width: index === 0 ? activeWidth : sideWidth,
            scale: index === 0 ? 1 : 0.82,
            zIndex: index === 0 ? 6 : index === 1 ? 4 : 3,
            autoAlpha: 1,
            transformOrigin: "center center",
          });
        });

        gsap.set(descriptions, {
          autoAlpha: 0,
          y: 15,
        });

        gsap.set(descriptions[0], {
          autoAlpha: 1,
          y: 0,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top+=65",
            end: () => `+=${window.innerHeight * 2}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .set(cards[0], { zIndex: 6 }, 0)
          .set(cards[1], { zIndex: 4 }, 0)
          .set(cards[2], { zIndex: 3 }, 0)
          .set(cards[1], { zIndex: 7 }, 0.5)

          .to(
            cards[0],
            {
              x: positions.right,
              width: sideWidth,
              scale: 0.82,
              duration: 1,
              ease: "power2.inOut",
            },
            0
          )
          .to(
            cards[1],
            {
              x: positions.center,
              width: activeWidth,
              scale: 1,
              duration: 1,
              ease: "power2.inOut",
            },
            0
          )
          .to(
            cards[2],
            {
              x: positions.left,
              width: sideWidth,
              scale: 0.82,
              duration: 1,
              ease: "power2.inOut",
            },
            0
          )
          .to(
            descriptions[0],
            {
              autoAlpha: 0,
              y: -12,
              duration: 0.25,
            },
            0
          )
          .to(
            descriptions[1],
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.25,
            },
            0.4
          );

        timeline
          .set(cards[1], { zIndex: 6 }, 1)
          .set(cards[2], { zIndex: 3 }, 1)
          .set(cards[0], { zIndex: 2 }, 1)
          .set(cards[2], { zIndex: 7 }, 1.5)

          .to(
            cards[1],
            {
              x: positions.left,
              width: sideWidth,
              scale: 0.82,
              duration: 1,
              ease: "power2.inOut",
            },
            1
          )
          .to(
            cards[2],
            {
              x: positions.center,
              width: activeWidth,
              scale: 1,
              duration: 1,
              ease: "power2.inOut",
            },
            1
          )
          .to(
            descriptions[1],
            {
              autoAlpha: 0,
              y: -12,
              duration: 0.25,
            },
            1
          )
          .to(
            descriptions[2],
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.25,
            },
            1.4
          );

        return () => timeline.kill();
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#12161B] px-5 py-4 sm:px-8 lg:px-12 lg:py-8"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:py-8">
          <h2 className="max-w-md text-4xl font-bold leading-none text-white sm:text-5xl lg:text-6xl">
            Our recent <span className="text-[#f8be20]">works</span>
          </h2>
          <div className="md:pb-1">
            <p className="flex max-w-[340px] items-center border-l-2 border-[#f8be20] pl-4 text-sm leading-7 text-slate-400 md:mr-12 sm:text-base">
              A look at some of the ideas we have brought to life through
              creativity, strategy, and thoughtful execution.
            </p>
          </div>
        </div>

        <div
          ref={stageRef}
          className="relative mx-auto hidden h-[min(680px,78vh)] min-h-[560px] w-full max-w-6xl md:block"
        >
          {products.map((product, index) => (
            <div
              key={product.name}
              className="product-screenshot group absolute top-[2%] md:top-[5%] aspect-video overflow-hidden rounded-xl border border-[#294057] bg-[#0B1929] shadow-[0_25px_65px_rgba(0,0,0,0.55)] sm:rounded-2xl"
            >
              <Link
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${product.name} official website`}
                className="absolute inset-0 block cursor-pointer"
              >
                <Image
                  src={product.image}
                  alt={`${product.name} application screenshot`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 767px) 90vw, 60vw"
                  className="object-contain p-2 transition-transform duration-500 sm:p-3 group-hover:scale-[1.02]"
                />
              </Link>
              <Link
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-5 group mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#f8be20] transition-colors bg-[#12161B]"
              >
                Explore product
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>
          ))}

          <div className="absolute bottom-5 md:bottom-3 left-0 z-20 w-full">
            {products.map((product) => (
              <div
                key={product.name}
                className="product-description absolute bottom-[clamp(2rem,6vh,4.5rem)] left-0 w-full"
              >
                <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#E5AD00]">
                  {product.tagline}
                </p>

                <p className="mt-1 max-w-2xl text-xs leading-6 text-slate-400 sm:text-sm">
                  {product.description}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/portfolio"
            className="absolute bottom-6 right-0 z-30 inline-flex items-center gap-2 rounded-full bg-[#f8be20] px-6 py-3 text-sm font-semibold text-[#12161B] transition-colors md:bottom-10"
          >
            All projects
          </Link>
        </div>

        <div className="mt-20 space-y-18 md:hidden">
          {products.map((product, index) => (
            <article key={product.name}>
              <div className="relative aspect-video overflow-hidden rounded-xl border border-[#294057] bg-[#0B1929] shadow-[0_20px_45px_rgba(0,0,0,0.45)]">
                <Link
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${product.name} official website`}
                  className="absolute inset-0 block"
                >
                  <Image
                    src={product.image}
                    alt={`${product.name} application screenshot`}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 767px) 90vw"
                    className="object-contain p-2"
                  />
                </Link>
                <Link
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-2 rounded-md bg-[#12161B]/95 px-3 py-2 text-xs font-semibold text-[#f8be20]"
                >
                  Explore product
                  <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="pt-5">
                <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {product.name}
                </h3>
                <p className="mt-3 text-sm font-medium text-[#E5AD00]">
                  {product.tagline}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {product.description}
                </p>
              </div>
            </article>
          ))}

          <div className="flex justify-end pt-2">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-[#f8be20] px-6 py-3 text-sm font-semibold text-[#12161B]"
            >
              All projects
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
