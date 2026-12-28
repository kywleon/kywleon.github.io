import { useEffect, useRef, useState } from 'react';

const TILES = [
  ['typescript', 'php', 'javascript', 'nodejs'],
  ['laravel', 'react', 'vuejs', 'express', 'wordpress'],
  ['docker', 'postgresql', 'aws', 'redis', 'mysql', 'git'],
];

/** Three logos around the auction that take turns changing, one tile at a time. */
export default function FloatingLogos() {
  const tiles = useRef<(HTMLImageElement | null)[]>([]);
  const [shown, setShown] = useState(() => TILES.map(() => 0));

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let turn = 0;
    const timer = setInterval(() => {
      if (document.hidden) return;
      const i = turn++ % TILES.length;
      const tile = tiles.current[i];
      if (!tile) return;
      tile.animate([{ scale: 1 }, { scale: 0 }], { duration: 260, easing: 'ease-in-out' }).onfinish = () => {
        setShown((now) => now.map((n, j) => (j === i ? (n + 1) % TILES[i].length : n)));
        tile.animate([{ scale: 0 }, { scale: 1.12 }, { scale: 1 }], { duration: 420, easing: 'ease-out' });
      };
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return TILES.map((names, i) => (
    <img
      key={i}
      ref={(el) => { tiles.current[i] = el; }}
      className={`float f${i + 1}`}
      src={`/logos/${names[shown[i]]}.svg`}
      alt=""
      width="44"
      height="44"
    />
  ));
}
