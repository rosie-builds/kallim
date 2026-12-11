'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

// No inline opacity:0 in the server HTML: the base state is visible, and the
// entrance animation only runs on the client after mount.
export default function Reveal({ children, delay = 0, y = 18, className = '', as = 'div' }) {
  const reduce = useReducedMotion();
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setTimeout(() => setArmed(true), 0);
    return () => clearTimeout(t);
  }, [reduce]);
  const Tag = as;
  if (reduce || !armed) return <Tag className={className}>{children}</Tag>;
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
