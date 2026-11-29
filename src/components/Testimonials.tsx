"use client";

import { useState } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ihimbazwe Aime Thierry",
    review: "Good services!",
  },
  {
    name: "Uwayo Nziza Ines",
    review: "They are the best for real. I highly recommend.",
  },
  {
    name: "Uwase Aimee Pascaline",
    review: "Fabulous service. Will definitely work with them again.",
  },
  {
    name: "Shema Adrien",
    review: "Amazing team and good Services!",
  },
  {
    name: "FAB ECO-TOURS LTD",
    review:
      "Working with TopLink Digital was an absolute game-changer for our company! They did an amazing job creating our website. The team was professional, responsive, and truly exceeded our expectations. Highly recommend their services!",
  },
];

function GoogleIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-6 w-6 shrink-0"
      aria-label="Google"
      role="img"
    >
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-2 4.6-4.2 6v5.1h6.8c4-3.7 6-8.7 6-14.8Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.4 0 9.9-1.8 13.2-4.7l-6.8-5.1c-1.8 1.2-4 1.9-6.4 1.9-4.9 0-9-3.3-10.5-7.8H6.5v5.3C9.8 39.8 16.4 44 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M13.5 28.3a12 12 0 0 1 0-7.6v-5.3H6.5a20 20 0 0 0 0 18.2l7-5.3Z"
      />
      <path
        fill="#EA4335"
        d="M24 12.9c2.9 0 5.5 1 7.5 2.9l5.7-5.7C33.8 6.8 29.3 4 24 4 16.4 4 9.8 8.2 6.5 15.4l7 5.3c1.5-4.5 5.6-7.8 10.5-7.8Z"
      />
    </svg>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  const [expanded, setExpanded] = useState(false);

  const isLong = testimonial.review.length > 100;

  return (
    <article
      className={`group flex w-[300px] shrink-0 flex-col self-start rounded-xl border border-white/15 bg-white/[0.025] p-6 transition-colors duration-500 hover:border-[#FFC400]/60 hover:bg-white/[0.045] sm:w-[350px] sm:p-8 ${
        expanded ? "min-h-[280px] h-auto" : "min-h-[280px] h-auto"
      }`}
    >
      <div>
        <div className="mb-6 flex items-center justify-between">
          <div
            className="flex items-center gap-1"
            aria-label="5 out of 5 stars"
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <svg
                key={index}
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-[#FFC400]"
                aria-hidden="true"
              >
                <path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
              </svg>
            ))}
          </div>

          <Quote
            className="h-8 w-8 fill-[#FFC400] text-[#FFC400]"
            strokeWidth={1.5}
          />
        </div>

        <p
          className={`text-base leading-relaxed text-white/80 sm:text-lg ${
            expanded ? "" : "line-clamp-4"
          }`}
        >
          {testimonial.review}
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-3 w-fit text-xs font-semibold uppercase tracking-wider text-[#FFC400] transition-colors focus-visible:outline-offset-4 focus-visible:outline-[#FFC400]"
            aria-expanded={expanded}
          >
            {expanded ? "Read less −" : "Read more +"}
          </button>
        )}
      </div>

      <div className="mt-6 flex shrink-0 items-center justify-between gap-3 border-t border-white/10 pt-5">
        <div className="min-w-0">
          <h3 className="wrap-break-word leading-snug text-sm font-semibold text-white sm:text-base">
            {testimonial.name}
          </h3>
          <p className="mt-1 text-xs text-white/40">
            Toplink Digital client
          </p>
        </div>

        <GoogleIcon />
      </div>
    </article>
  );
}

export default function Testimonials() {
  return (
    <section className="w-full overflow-hidden bg-[#030912] py-20 text-white md:py-28">
      <div className="mx-auto mb-14 max-w-7xl px-5 sm:px-8 md:mb-20 md:px-12">
        <h2 className="text-4xl font-bold uppercase leading-[0.95] tracking-[-0.06em] sm:text-5xl md:text-7xl">
          What our{" "}
          <span className="text-[#FFC400]">clients</span>
          <br />
          say about us.
        </h2>

        <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/55 md:text-base">
          Every project is a partnership. Here's what some of the people
          we've worked with have to say about their experience.
        </p>
      </div>

      <div className="testimonial-marquee">
        <div className="testimonial-track">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={`${testimonial.name}-${index}`}
              aria-hidden={index >= testimonials.length}
            >
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .testimonial-marquee {
          width: 100%;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 5%,
            black 95%,
            transparent
          );
          mask-image: linear-gradient(
            to right,
            transparent,
            black 5%,
            black 95%,
            transparent
          );
        }

        .testimonial-track {
          display: flex;
          width: max-content;
          gap: 16px;
          animation: testimonial-scroll 45s linear infinite;
          will-change: transform;
        }

        .testimonial-marquee:has(button:hover) .testimonial-track,
        .testimonial-marquee:has(button:focus-visible) .testimonial-track {
          animation-play-state: paused;
        }

        @keyframes testimonial-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonial-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
