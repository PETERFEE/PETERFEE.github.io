"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import type { ProjectSlide } from "@/types/project";

const EDGE_HOVER_DELAY = 450;

interface ProjectCarouselProps {
  slides: ProjectSlide[];
  title: string;
  compact?: boolean;
}

export function ProjectCarousel({ slides, title, compact = false }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const edgeTimer = useRef<ReturnType<typeof setTimeout>>();
  const slide = slides[activeIndex];
  const hasControls = slides.length > 1;

  function cancelEdgeNavigation() {
    clearTimeout(edgeTimer.current);
  }

  useEffect(() => () => clearTimeout(edgeTimer.current), []);

  function step(direction: -1 | 1) {
    cancelEdgeNavigation();
    setActiveIndex((index) => (index + direction + slides.length) % slides.length);
  }

  function handleEdgeEnter(event: PointerEvent<HTMLButtonElement>, direction: -1 | 1) {
    if (event.pointerType !== "mouse") return;
    cancelEdgeNavigation();
    edgeTimer.current = setTimeout(() => step(direction), EDGE_HOVER_DELAY);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!hasControls || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  }

  if (!slide) return null;

  const caption = slide.type === "video" ? slide.title : slide.caption ?? slide.alt;

  return (
    <figure className="project-carousel" data-compact={compact} aria-label={`${title} gallery`} onKeyDown={handleKeyDown}>
      <div className="carousel-stage" data-controls={hasControls}>
        {hasControls && (
          <button
            className="carousel-arrow"
            type="button"
            aria-label="Previous slide"
            onClick={() => step(-1)}
            onPointerEnter={(event) => handleEdgeEnter(event, -1)}
            onPointerLeave={cancelEdgeNavigation}
          >
            <span aria-hidden>‹</span>
          </button>
        )}

        <div className="carousel-frame">
          {slide.type === "video" ? (
            <iframe
              className="carousel-video"
              src={slide.src}
              title={slide.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fill
              sizes={compact ? "(max-width: 700px) 265px, 320px" : "(max-width: 700px) calc(100vw - 6rem), 530px"}
            />
          )}
        </div>

        {hasControls && (
          <button
            className="carousel-arrow"
            type="button"
            aria-label="Next slide"
            onClick={() => step(1)}
            onPointerEnter={(event) => handleEdgeEnter(event, 1)}
            onPointerLeave={cancelEdgeNavigation}
          >
            <span aria-hidden>›</span>
          </button>
        )}
      </div>

      {hasControls && (
        <div className="carousel-dots" aria-label="Choose a slide" role="group">
          {slides.map((item, index) => (
            <button
              type="button"
              key={item.src}
              aria-current={index === activeIndex ? "true" : undefined}
              aria-label={`Slide ${index + 1} of ${slides.length}: ${item.type === "video" ? item.title : item.caption ?? item.alt}`}
              className="carousel-dot"
              onClick={() => {
                cancelEdgeNavigation();
                setActiveIndex(index);
              }}
            >
              <span aria-hidden>{item.type === "video" ? "▶" : null}</span>
            </button>
          ))}
        </div>
      )}

      <figcaption className="carousel-caption">
        <span aria-live="polite">{caption}</span>
        {slide.type === "video" && <a href={slide.watchUrl}>Watch on YouTube</a>}
      </figcaption>
    </figure>
  );
}
