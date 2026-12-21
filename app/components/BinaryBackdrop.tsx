import React from "react";

const ROWS = 34;
const COLS = 96;

function getBit(row: number, col: number): "0" | "1" {
  const hash = (row * 37 + col * 19 + ((row ^ col) * 13)) % 17;
  return hash % 2 === 0 ? "1" : "0";
}

function isAccentBit(row: number, col: number): boolean {
  return (row * 23 + col * 41 + row * col) % 19 === 0;
}

const BINARY_ROWS = Array.from({ length: ROWS }, (_, row) =>
  Array.from({ length: COLS }, (_, col) => ({
    bit: getBit(row, col),
    accent: isAccentBit(row, col),
  }))
);

/**
 * Fixed decorative binary backdrop that fades across the viewport
 * using the same directional and vertical fade aesthetic as the hero banner.
 */
const BinaryBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 select-none overflow-hidden"
    >
      <div
        className="h-full w-full"
        style={{
          WebkitMaskImage:
            "linear-gradient(270deg, transparent 0%, transparent 16%, rgba(0,0,0,0.42) 52%, rgba(0,0,0,0.95) 100%)",
          maskImage:
            "linear-gradient(270deg, transparent 0%, transparent 16%, rgba(0,0,0,0.42) 52%, rgba(0,0,0,0.95) 100%)",
        }}
      >
        <div
          className="flex h-full w-full flex-col justify-between px-4 py-6 font-mono text-[11px] leading-[1.7] tracking-[0.38em] sm:text-xs"
          style={{
            WebkitMaskImage:
              "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 55%, transparent 100%)",
            maskImage:
              "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 55%, transparent 100%)",
          }}
        >
          {BINARY_ROWS.map((row, rowIndex) => (
            <div key={rowIndex} className="whitespace-nowrap">
              {row.map((cell, colIndex) => (
                <span
                  key={colIndex}
                  className={
                    cell.accent
                      ? "text-primary/30 dark:text-primary/25"
                      : "text-foreground/[0.09] dark:text-foreground/[0.08]"
                  }
                >
                  {cell.bit}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BinaryBackdrop;
