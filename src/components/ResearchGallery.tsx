import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "carina",
    field: "Astronomy",
    question: "Where do new stars form?",
    alt: "Stars above the Cosmic Cliffs in the Carina Nebula, captured by Webb. NASA, ESA, CSA, STScI.",
  },
  {
    image: "ocean",
    field: "Oceanography",
    question: "What determines the height of a wave?",
    alt: "A wave cresting under a pink evening sky.",
  },
  {
    image: "earth",
    field: "Earth science",
    question: "What can city lights tell us about growth?",
    alt: "Cities lighting up the curve of Earth at night.",
  },
];

export function ResearchGallery() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];
  function step(by: number) {
    setCurrent((i) => (i + by + slides.length) % slides.length);
  }
  return (
    <section
      className="gallery wrap"
      aria-label="Research questions"
      aria-roledescription="carousel"
    >
      <div className="gallery-frame">
        <img
          key={slide.image}
          fetchPriority="high"
          src={`/images/${slide.image}.webp`}
          srcSet={`/images/${slide.image}-sm.webp 900w, /images/${slide.image}.webp 2000w`}
          sizes="(max-width: 700px) 100vw, (max-width: 1320px) 92vw, 1200px"
          alt={slide.alt}
        />
        <div className="gallery-label" aria-live="polite" aria-atomic="true">
          <span>{slide.field}</span>
          <h2>{slide.question}</h2>
        </div>
        <div className="gallery-controls">
          <button type="button" aria-label="Previous question" onClick={() => step(-1)}>
            <ChevronLeft />
          </button>
          <button type="button" aria-label="Next question" onClick={() => step(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="gallery-dots">
        {slides.map((item, i) => (
          <button
            key={item.image}
            aria-label={`Show ${item.field} question`}
            aria-pressed={current === i}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </section>
  );
}
