import React, { useState, useEffect, useRef } from 'react';

interface AnimatedCounterProps {
  end: number;
  duration: number;
  start?: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ end, duration, start = 0 }) => {
  const [count, setCount] = useState(start);
  const [hasStarted, setHasStarted] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
          
          const startTime = Date.now();
          const startValue = start;
          const endValue = end;
          
          const timer = setInterval(() => {
            const now = Date.now();
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentCount = Math.floor(startValue + (endValue - startValue) * easeOutQuart);
            
            setCount(currentCount);
            
            if (progress === 1) {
              clearInterval(timer);
              setCount(endValue);
            }
          }, 16); // ~60fps
          
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, [end, duration, start, hasStarted]);

  return <span ref={countRef}>{count.toLocaleString()}</span>;
};

export default AnimatedCounter;