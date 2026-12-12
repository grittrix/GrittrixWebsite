'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// The first page paints immediately (good for LCP); later navigations fade in.
let firstLoad = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [animate] = React.useState(() => !firstLoad);
  React.useEffect(() => {
    firstLoad = false;
  }, []);

  if (reduce || !animate) return <>{children}</>;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}
