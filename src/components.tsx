'use client';

import type { ReactNode } from 'react';
import { m } from 'motion/react';
import Typography from '@mui/material/Typography';
import { useMotionPaused } from './motion';

export const Reveal = ({ children }: { children: ReactNode }) => {
  const paused = useMotionPaused();
  return <m.div initial={paused ? false : { opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }} animate={paused ? { opacity: 1, y: 0 } : undefined}
    viewport={{ once: true, amount: .08 }} transition={{ duration: paused ? 0 : .75, ease: [.22, 1, .36, 1] }}>
    {children}
  </m.div>;
};

export const SectionLabel = ({ children }: { children: ReactNode }) => <Typography variant="overline" color="primary.main">{children}</Typography>;
