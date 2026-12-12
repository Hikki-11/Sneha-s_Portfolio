import { motion } from 'motion/react';

const GLYPHS: Record<string, string[]> = {
  S: [
    '01110',
    '10001',
    '10000',
    '01110',
    '00001',
    '10001',
    '01110',
  ],
  N: [
    '10001',
    '11001',
    '10101',
    '10011',
    '10001',
    '10001',
    '10001',
  ],
  E: [
    '11111',
    '10000',
    '10000',
    '11110',
    '10000',
    '10000',
    '11111',
  ],
  H: [
    '10001',
    '10001',
    '10001',
    '11111',
    '10001',
    '10001',
    '10001',
  ],
  A: [
    '01110',
    '10001',
    '10001',
    '11111',
    '10001',
    '10001',
    '10001',
  ],
  R: [
    '11110',
    '10001',
    '10001',
    '11110',
    '10100',
    '10010',
    '10001',
  ],
  ' ': [
    '00',
    '00',
    '00',
    '00',
    '00',
    '00',
    '00',
  ],
};

interface DotMatrixNameProps {
  text?: string;
  exiting?: boolean;
  className?: string;
}

export function DotMatrixName({
  text = 'SNEHA R',
  exiting = false,
  className = '',
}: DotMatrixNameProps) {
  const letters = text.toUpperCase().split('');
  const dotPitch = 14;
  const dotRadius = 4.6;
  const letterGap = 18;

  const dots: {
    cx: number;
    cy: number;
    key: string;
    letterIndex: number;
    colIndex: number;
    rowIndex: number;
  }[] = [];
  let cursorX = 8;

  letters.forEach((char, charIdx) => {
    const grid = GLYPHS[char] || GLYPHS[' '];
    const cols = grid[0].length;
    grid.forEach((rowStr, rIdx) => {
      for (let cIdx = 0; cIdx < cols; cIdx++) {
        if (rowStr[cIdx] === '1') {
          dots.push({
            cx: cursorX + cIdx * dotPitch,
            cy: 8 + rIdx * dotPitch,
            key: `${charIdx}-${rIdx}-${cIdx}`,
            letterIndex: charIdx,
            colIndex: charIdx * 6 + cIdx,
            rowIndex: rIdx,
          });
        }
      }
    });
    cursorX += cols * dotPitch + (char === ' ' ? 6 : letterGap);
  });

  const totalWidth = Math.max(cursorX - letterGap + 8, 100);
  const totalHeight = 7 * dotPitch + 8;

  return (
    <div className={className} role="heading" aria-level={1} aria-label={text}>
      <svg
        viewBox={`0 0 ${totalWidth} ${totalHeight}`}
        className="w-full h-auto overflow-visible select-none"
        aria-hidden="true"
      >
        {dots.map((dot) => (
          <motion.circle
            key={dot.key}
            cx={dot.cx}
            cy={dot.cy}
            r={dotRadius}
            fill="#FAFAFA"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
            }}
            initial={{ opacity: 0, scale: 0.68 }}
            animate={
              exiting
                ? {
                    opacity: 0,
                    scale: 0.65,
                    y: -12,
                    transition: {
                      duration: 0.38,
                      delay: (dot.colIndex % 12) * 0.012,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  }
                : {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: {
                      duration: 0.52,
                      delay:
                        0.08 +
                        dot.letterIndex * 0.095 +
                        (dot.colIndex % 6) * 0.014 +
                        dot.rowIndex * 0.012,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  }
            }
          />
        ))}
      </svg>
    </div>
  );
}
