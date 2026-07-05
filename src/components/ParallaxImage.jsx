import React, { useEffect, useRef, useState } from 'react';
import simpleParallax from 'simple-parallax-js';

export default function ParallaxImage({ src, alt, className = '', imgClassName = '', scale = 1.8, orientation = 'down', delay = 0.4 }) {
  const imgRef = useRef(null);
  const parallaxRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!isLoaded || !imgRef.current) return;
    const timer = setTimeout(() => {
      try {
        parallaxRef.current = new simpleParallax(imgRef.current, {
          scale,
          orientation,
          overflow: false,
          delay,
        });
      } catch (e) {
        // ignore
      }
    }, 100);
    return () => {
      clearTimeout(timer);
      try {
        parallaxRef.current?.destroy();
      } catch (e) {
        // ignore
      }
      parallaxRef.current = null;
    };
  }, [isLoaded, scale, orientation, delay]);

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={`transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
      />
    </div>
  );
}
