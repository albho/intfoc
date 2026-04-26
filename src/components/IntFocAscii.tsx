import { useEffect, useRef } from 'react';

const ascii = `
░▒▓█▓▒░▒▓███████▓▒░▒▓████████▓▒░▒▓████████▓▒░▒▓██████▓▒░ ░▒▓██████▓▒░  
░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░   ░▒▓█▓▒░     ░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ 
░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░   ░▒▓█▓▒░     ░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░        
░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░   ░▒▓██████▓▒░░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░        
░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░   ░▒▓█▓▒░     ░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░        
░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░   ░▒▓█▓▒░     ░▒▓█▓▒░░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ 
░▒▓█▓▒░▒▓█▓▒░░▒▓█▓▒░ ░▒▓█▓▒░   ░▒▓█▓▒░      ░▒▓██████▓▒░ ░▒▓██████▓▒░  
`; // Credits: ASCII art from https://patorjk.com/software/taag/

const IntFocAscii = () => {
  const containerRef = useRef<HTMLPreElement>(null);
  const spansRef = useRef<HTMLSpanElement[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  const lines = ascii.split('\n');

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const loop = () => {
      const { x, y } = mouseRef.current;

      spansRef.current.forEach(el => {
        if (!el || !containerRef.current) return;

        const rect = el.getBoundingClientRect();
        const parentRect = containerRef.current.getBoundingClientRect();

        const cx = rect.left - parentRect.left + rect.width / 2;
        const cy = rect.top - parentRect.top + rect.height / 2;

        const dx = x - cx;
        const dy = y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const opacity = Math.max(0.25, 1 - dist / 120);

        el.style.opacity = opacity.toString();
      });

      requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMove);
    requestAnimationFrame(loop);

    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  let index = 0;

  return (
    <pre
      ref={containerRef}
      className="font-mono leading-none text-foreground-1 mt-12 md:mt-20 xl:mt-28 text-[8px] md:text-[12px] xl:text-[18px]"
    >
      {lines.map((line, row) => (
        <div key={row}>
          {[...line].map(char => {
            const i = index++;

            return (
              <span
                key={i}
                ref={el => {
                  if (el) spansRef.current[i] = el;
                }}
                className="opacity-25 inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            );
          })}
        </div>
      ))}
    </pre>
  );
};

export default IntFocAscii;
