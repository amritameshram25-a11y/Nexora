import { useRef, useState } from "react";
import "../../styles/components/carousel.css";

export default function Carousel({ title, icon, id, children, action }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const updateEdges = () => {
    const el = track.current;
    setEdges({
      start: el.scrollLeft < 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  };
  const scroll = (direction) =>
    track.current?.scrollBy({
      left: direction * track.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  return (
    <section className="content-section" id={id} aria-label={title}>
      <div className="section-heading">
        <h2>
          <span className="section-icon" aria-hidden="true">
            {icon}
          </span>
          {title}
        </h2>
        <div className="section-actions">
          {action}
          <button
            className="carousel-arrow"
            disabled={edges.start}
            onClick={() => scroll(-1)}
            aria-label={`Previous ${title}`}
          >
            ‹
          </button>
          <button
            className="carousel-arrow"
            disabled={edges.end}
            onClick={() => scroll(1)}
            aria-label={`Next ${title}`}
          >
            ›
          </button>
        </div>
      </div>
      <div className="carousel-track" ref={track} onScroll={updateEdges}>
        {children}
      </div>
    </section>
  );
}
