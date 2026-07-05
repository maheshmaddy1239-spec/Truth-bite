import React, { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'motion/react';

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    const enterInteractive = () => setHovering(true);
    const leaveInteractive = () => setHovering(false);

    window.addEventListener('mousemove', move);
    const interactives = document.querySelectorAll('a, button, input, [role="button"]');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', enterInteractive);
      el.addEventListener('mouseleave', leaveInteractive);
    });

    return () => {
      window.removeEventListener('mousemove', move);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', enterInteractive);
        el.removeEventListener('mouseleave', leaveInteractive);
      });
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      id="global_custom-cursor"
      className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference hidden lg:block"
      style={{ x: cursorX, y: cursorY }}
    >
      <motion.div
        animate={{
          scale: hovering ? 1.8 : 1,
          borderWidth: hovering ? 2 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.65, 0, 0.35, 1] }}
        className="w-8 h-8 rounded-full border border-paper -translate-x-1/2 -translate-y-1/2"
      />
    </motion.div>
  );
}
