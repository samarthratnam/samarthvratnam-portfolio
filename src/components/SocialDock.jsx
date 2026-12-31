import { useState } from "react";
import "./SocialDock.css";

const socialGlyphs = {
  LinkedIn: "in",
  GitHub: "GH",
  CodeChef: "CC",
  LeetCode: "LC",
  HackerRank: "HR",
};

function SocialDock({ items }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <nav
      className="social-dock"
      aria-label="Social profiles"
      onPointerLeave={() => setActiveIndex(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActiveIndex(null);
      }}
    >
      <div className="social-dock__panel">
        {items.map((item, index) => {
          const distance = activeIndex === null ? 0 : Math.abs(index - activeIndex);
          const scale = activeIndex === null ? 1 : Math.max(1, 1.62 - distance * 0.2);

          return (
            <a
              className="social-dock__item"
              href={item.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.title}: ${item.meta}`}
              key={item.title}
              style={{
                transform: `translateY(${(scale - 1) * -15}px) scale(${scale})`,
                zIndex: activeIndex === index ? 2 : 1,
              }}
              onPointerEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
            >
              <span className="social-dock__glyph" aria-hidden="true">
                {socialGlyphs[item.title] ?? item.title.slice(0, 2).toUpperCase()}
              </span>
              <span className="social-dock__label">
                <strong>{item.title}</strong>
                <small>{item.meta}</small>
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export default SocialDock;
