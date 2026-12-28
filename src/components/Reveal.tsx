import { useEffect, useRef, useState, type HTMLAttributes, type Ref } from 'react';

type Props = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'section' | 'article' | 'footer' | 'p' | 'h2' | 'ul';
  /** Where it slides in from. "group" staggers the tiles inside instead. */
  from: 'up' | 'left' | 'right' | 'group';
};

/** Slides its content in the first time it scrolls into view. */
export default function Reveal({ as = 'div', from, className = '', ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<'' | 'in' | 'in done'>('');

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setState('in');
      seen.disconnect();
    }, { rootMargin: '0px 0px -10% 0px' });
    seen.observe(ref.current!);
    return () => seen.disconnect();
  }, []);

  // Once the staggered entrance is over, hover should respond at once.
  useEffect(() => {
    if (state !== 'in') return;
    const timer = setTimeout(() => setState('in done'), 1500);
    return () => clearTimeout(timer);
  }, [state]);

  const Tag = as as 'div';
  return (
    <Tag
      ref={ref as Ref<HTMLDivElement>}
      data-in={from}
      className={`${className} ${state}`.trim() || undefined}
      {...rest}
    />
  );
}
