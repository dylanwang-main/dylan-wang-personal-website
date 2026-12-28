/** Text that goes from pale to dark, word by word, as you scroll past it. */
import { MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useReducedMotion } from '../lib/hooks';

function Word({ children, p, from, to }: { children: string; p: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(p, [from, to], [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export function ScrollFill({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {reduced
        ? text
        : words.map((w, i) => (
            <Word key={i} p={scrollYProgress} from={i / words.length} to={Math.min(1, (i + 3) / words.length)}>
              {w}
            </Word>
          ))}
    </p>
  );
}
