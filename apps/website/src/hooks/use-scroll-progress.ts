import { useEffect, useRef, useState } from "react";

const START = 0.9;
const END = 0.35;

const useScrollProgress = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let reached = 0;

    const measure = () => {
      if (!ref.current) return;

      const position = ref.current.getBoundingClientRect().top / window.innerHeight;
      reached = Math.max(reached, Math.min(1, Math.max(0, (START - position) / (START - END))));
      setProgress(reached);
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return { ref, progress };
};

export default useScrollProgress;
