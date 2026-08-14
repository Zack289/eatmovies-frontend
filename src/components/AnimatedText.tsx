import { useInView } from "@/hooks/useInView";

/**
 * Staggers each word of `text` in on a short fade-up, once, when it
 * scrolls into view. Used for hero and section headlines.
 */
export const AnimatedText = ({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) => {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
          <span
            className="inline-block transition-all duration-700 ease-out"
            style={{
              transitionDelay: `${delay + i * 60}ms`,
              transform: inView ? "translateY(0)" : "translateY(110%)",
              opacity: inView ? 1 : 0,
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
};
