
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
        mobile: "(max-width: 767px)",
        reducedMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const conditions = context.conditions as {
          desktop: boolean;
          mobile: boolean;
          reducedMotion: boolean;
        };

        if (conditions.reducedMotion) return;

        const desktop = conditions.desktop;

        const activeWidth = desktop ? "54%" : "78%";
        const sideWidth = desktop ? "37%" : "62%";

        const getPositions = () => {
          const stageWidth = stage.clientWidth;

          return {
            left: -(stageWidth * (desktop ? 0.235 : 0.20)),
            center: 0,
            right: stageWidth * (desktop ? 0.235 : 0.20),
          };
        };

        const positions = getPositions();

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
      className="relative overflow-hidden bg-[#030912] px-5 py-4 sm:px-8 lg:px-12 lg:py-8"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-row justify-between md:py-8">
          <h2 className="text-4xl font-bold leading-none text-white sm:text-5xl lg:text-6xl max-w-md">
            Our recent <span className="text-[#f8be20]">works</span>
          </h2>
          <div>
            <p className="max-w-[340px] mr-12 border-l-2 pl-4 border-[#f8be20] text-sm flex items-center leading-7 text-slate-400 sm:text-base">
              A look at some of the ideas we have brought to life through
              creativity, strategy, and thoughtful execution.
            </p>
          </div> 
        </div>

        <div
          ref={stageRef}
          className="relative mx-auto h-[620px] sm:h-[560px] w-full max-w-6xl md:h-[min(680px,78vh)] md:min-h-[560px]"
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

          <div className="absolute bottom-6 md:bottom-4 left-0 z-20 w-full">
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

      </div>
    </section>
  );
}
