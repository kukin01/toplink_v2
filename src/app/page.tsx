
"use client";

import { useRef, useCallback, useState, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Services from "@/components/services";
import PricingSection from "@/components/PricingSection";
import Portfolio from "@/components/Portfolio";
import Partners from "@/components/Partners";
import ChooseUs from "@/components/ChooseUs";
import FAQ from "@/components/FAQ";
import ContactStepperModal from "@/components/ContactStepperModal";
import { BriefcaseBusiness } from "lucide-react";
import dynamic from "next/dynamic";
import Testimonials from "@/components/Testimonials";
import { ArrowUpRight, MapPin } from "lucide-react";
import ProductShowcase from "@/components/ProductShowcase";


const serviceWords = [
  "Design",
  "Website",
  "SEO",
  "Content",
  "marketing",
  "growth",
];


function RotatingHeadline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const wordRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const word = wordRef.current;

    if (!word) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      const currentWord = wordRef.current;

      if (!currentWord) return;

      animationRef.current?.kill();

      animationRef.current = gsap.timeline({
        onComplete: () => {
          setActiveIndex((current) => 
            (current + 1) % serviceWords.length
          );
        },
      });

      animationRef.current.to(currentWord, {
        y: -10,
        autoAlpha: 0,
        duration: 0.4,
        ease: "power2.in",
      });
    }, 2500);

    return () => {
      window.clearInterval(interval);
      animationRef.current?.kill();
    };
  }, []);

  useEffect(() => {
    const word = wordRef.current;

    if (!word || window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) {
      return;
    }

    gsap.fromTo(
      word,
      {
        y: 15,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.45,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
  }, [activeIndex]);

  return (
    <h1 className="hero-word max-w-[750px] text-4xl font-semibold leading-none tracking-tight text-white sm:text-5xl lg:text-6xl">
      Amplifying <span className="block">your brand</span> with{" "}
      <span
        ref={wordRef}
        className="inline-block text-[#f8be20]"
      >
        {serviceWords[activeIndex]}
      </span>
    </h1>
  );
}

const EastAfricaMap = dynamic(
  () => import("@/components/EastAfricaMap"),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-[#12161B]" />
    ),
  }
);

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Home() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroTimeline = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        heroTimeline
          .fromTo(
            ".globe-slide",
            {
              y: 110,
            },
            {
              y: 0,
              duration: 2.4,
              ease: "power3.out",
              force3D: true,
            },
            0
          )
          .from(
            ".hero-word",
            {
              y: 70,
              autoAlpha: 0,
              duration: 0.85,
              stagger: 0.2,
              clearProps: "all",
            },
            0
          )
          .from(
            ".hero-copy",
            {
              y: 25,
              autoAlpha: 0,
              duration: 0.7,
              stagger: 0.2,
              clearProps: "all",
            },
            "-=0.2"
          );

        ScrollTrigger.create({
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          onEnterBack: () => heroTimeline.restart(),
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".about",
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
            defaults: { ease: "power3.out" },
          })
          .from(".about-title", {
            y: 60,
            autoAlpha: 0,
            duration: 0.9,
          })
          .from(
            ".about-item",
            {
              y: 40,
              autoAlpha: 0,
              duration: 0.7,
              stagger: 0.15,
            },
            "-=0.5"
          );

        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
          gsap.from(el, {
            y: 70,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: container }
  );

  const animateGlobe = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(".globe-slide", { y: 0 });
      return;
    }

    gsap.fromTo(
      ".globe-slide",
      { y: 100 },
      {
        y: 0,
        duration: 2,
        ease: "power3.out",
        overwrite: "auto",
      }
    );
  }, []);

  return (
    <main
      ref={container}
      className="flex flex-col items-center justify-center overflow-hidden"
    >
      <section className="hero-section relative h-[100svh] min-h-[44rem] w-full overflow-hidden bg-[#12161B] md:h-screen">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute right-0 top-1/2 h-162.5 w-162.5 -translate-y-1/2 translate-x-[48%] sm:h-[850px] sm:w-[850px] sm:translate-x-[35%] lg:h-[1050px] lg:w-[1050px] lg:translate-x-[30%]">
            <div className="globe-slide h-full w-full">
              <EastAfricaMap onReady={animateGlobe} />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 z-[5] flex items-center px-5 sm:px-8 lg:px-12 bg-gradient-to-r from-[#12161B] via-[#12161B]/90 via-40% to-transparent to-75%">
          <div className="mx-auto w-full max-w-6xl">
            <div className="max-w-[740px]">
              <RotatingHeadline />
              <p className="hero-copy mt-5 max-w-md text-xs leading-relaxed tracking-[0.08em] text-white/65 sm:text-sm">
                Bring your ideas to life and build the digital presence to
                compete and lead in your market.
              </p>
              <div className="hero-copy mt-8 flex flex-wrap items-center gap-4">
                <ContactStepperModal
                  trigger={
                    <button
                      type="button"
                      className="group flex items-center gap-2 rounded-full bg-[#f8be20] px-5 py-2.5 text-sm font-bold text-[#030912] cursor-pointer"
                    >
                      Start a project

                      <ArrowUpRight size={19}/>
                    </button>
                  }
                />

                <Link
                  href="/services"
                  className="group flex items-center gap-3 text-sm font-semibold text-white/75 transition-colors hover:text-[#f8be20]"
                >
                  Explore our services

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="kigali-map-copy pointer-events-none absolute bottom-12 right-6 z-10 sm:bottom-16 sm:right-10 sm:bottom-16 lg:right-16">
          <div className="flex items-center rounded-full border border-[#f8be20]/35 bg-[#12161B]/80 px-4 py-2 shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur-md">
            <span className="text-sm font-semibold text-white tracking-wide">
              Kigali, Rwanda
            </span>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 md:bottom-15">
          <Link
            href="/portfolio"
            aria-label="Explore our work"
            className="float-button group flex h-12 w-12 items-center justify-start gap-5 overflow-hidden rounded-full border border-[#f8be20] bg-white/10 px-3 text-sm font-bold uppercase tracking-wide text-white shadow-[0_12px_30px_rgba(0,0,0,0.25),0_0_20px_rgba(255,196,0,0.8)] backdrop-blur-md transition-[width,background-color,border-color] duration-300 hover:w-48 hover:border-white/50 hover:bg-white/20 focus-visible:w-48 focus-visible:border-white/50 focus-visible:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <BriefcaseBusiness
              aria-hidden="true"
              className="h-5 w-5 shrink-0"
            />

            <span className="whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              Explore works
            </span>
          </Link>
        </div>
      </section>
      <div className="about grid w-full grid-cols-1 gap-8 bg-white p-6 md:grid-cols-2 md:gap-12 md:px-12 md:py-14">
        <h2 className="about-title max-w-2xl text-2xl font-bold leading-none tracking-tight text-[#030912] md:text-5xl">
          Your brand needs a <span className="text-[#f8be20]">voice</span> let us amplify your message.
        </h2>

        <div className="flex max-w-xl flex-col items-start gap-6">
          <p className="about-item text-sm leading-relaxed text-gray-600 md:text-base">
            We specialize in delivering exceptional digital marketing services tailored to your business needs.
            From crafting unique brand identities to building responsive websites, we provide comprehensive solutions 
            to grow your online presence. Let us amplify your ideas, craft your story, and drive your business forward.
          </p>

          <Link
            href="/about"
            className="about-item rounded-full bg-[#12161B] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#061321]"
          >
            Discover more
          </Link>
        </div>
      </div>
      <div className="w-full">
        <Services />
      </div>
      <div className="w-full">
        <Partners />
      </div>
      <div className="w-full">
        <ProductShowcase />
      </div>
      <div className="w-full">
        <ChooseUs />
      </div>
      <div className="reveal w-full">
        <PricingSection />
      </div>
      <div className="w-full">
        <Testimonials />
      </div>
      <div className="w-full">
        <FAQ />
      </div>
    </main>
  );
}
