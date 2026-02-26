"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface StatBox {
  id: string;
  percentage: string;
  description: string;
  position: {
    top?: string;
    bottom?: string;
    right: string;
  };
}

const stats: StatBox[] = [
  {
    id: "box1",
    percentage: "58%",
    description: "Increase in pick up point use",
    position: { top: "22%", right: "5%" },
  },
  {
    id: "box2",
    percentage: "23%",
    description: "Decreased in customer phone calls",
    position: { bottom: "12%", right: "5%" },
  },
  {
    id: "box3",
    percentage: "27%",
    description: "Increase in pick up point use",
    position: { top: "22%", right: "22%" },
  },
  {
    id: "box4",
    percentage: "40%",
    description: "Decreased in customer phone calls",
    position: { bottom: "12%", right: "22%" },
  },
];

const headlineText = "WELCOME  ITZFIZZ";

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const valueTextRef = useRef<HTMLDivElement>(null);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = headlineRef.current?.querySelectorAll(".headline-letter");
      if (letters) {
        gsap.fromTo(
          letters,
          { opacity: 0, y: 40, scale: 0.8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.035,
            ease: "back.out(1.7)",
            delay: 0.4,
          },
        );
      }

      gsap.fromTo(
        valueTextRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 1.2 },
      );

      gsap.fromTo(
        carRef.current,
        { x: -60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.8 },
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1.5,
          anticipatePin: 1,
        },
      });

      tl.to(carRef.current, { x: "60vw", ease: "none", duration: 1 }, 0);

      tl.fromTo(
        trailRef.current,
        { width: "75px" },
        { width: "65vw", ease: "none", duration: 1 },
        0,
      );

      tl.to(
        valueTextRef.current,
        { top: "10%", opacity: 0, duration: 0.3, ease: "power1.in" },
        0,
      );

      tl.to(
        headlineRef.current,
        { opacity: 0.3, y: -20, duration: 0.5, ease: "power1.in" },
        0.5,
      );

      tl.fromTo(
        boxRefs.current[0],
        { opacity: 0, y: 25, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.15, ease: "power2.out" },
        0.15,
      );

      tl.fromTo(
        boxRefs.current[1],
        { opacity: 0, y: 25, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.15, ease: "power2.out" },
        0.3,
      );

      tl.fromTo(
        boxRefs.current[2],
        { opacity: 0, y: 25, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.15, ease: "power2.out" },
        0.5,
      );

      tl.fromTo(
        boxRefs.current[3],
        { opacity: 0, y: 25, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.15, ease: "power2.out" },
        0.7,
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={sectionRef} className="hero-section">
        <div ref={trackRef} className="track">
          <div ref={headlineRef} className="headline">
            {headlineText.split("").map((char, i) => (
              <span key={i} className="headline-letter">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>

          <div className="road" id="road">
            <img
              ref={carRef}
              src="/car-top-view.png"
              alt="McLaren 720S Top View"
              className="car"
              id="car"
            />
            <div ref={trailRef} className="trail" id="trail"></div>

            <div className="road-markings">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="road-dash"></div>
              ))}
            </div>
          </div>

          <div ref={valueTextRef} className="value-text" id="valuetext">
            <p className="text-white/60 text-sm tracking-widest uppercase">
              Scroll to explore
            </p>
          </div>

          {stats.map((stat, i) => (
            <div
              key={stat.id}
              ref={(el) => {
                boxRefs.current[i] = el;
              }}
              className="text-box"
              id={stat.id}
              style={{
                ...stat.position,
                opacity: 0,
              }}
            >
              <span className="stat-number">{stat.percentage}</span>
              <span className="stat-desc">{stat.description}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="after-hero">
        <div className="after-hero-content">
          <h2>Continue Scrolling</h2>
          <p>The hero animation is driven by your scroll position above.</p>
        </div>
      </section>
    </>
  );
}
