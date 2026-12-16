import React, { useEffect, useState } from "react";
import styled from "styled-components";

const ProgressTrack = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  z-index: 100;
  pointer-events: none;
  background: transparent;
`;

const ProgressBar = styled.div`
  height: 100%;
  width: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, #6366f1 0%, #06b6d4 100%);
  will-change: transform;
`;

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      setProgress(ratio);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <ProgressTrack aria-hidden="true">
      <ProgressBar style={{ transform: `scaleX(${progress})` }} />
    </ProgressTrack>
  );
};

export default ScrollProgress;
