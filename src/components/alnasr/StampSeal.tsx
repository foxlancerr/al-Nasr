import { CSSProperties } from "react";

interface StampSealProps {
  className?: string;
  style?: CSSProperties;
  variant?: "outline" | "filled";
}

/**
 * The Al-Nasr seal — evokes a passport visa stamp / exam pass-seal.
 * Two concentric circles, the wordmark "AL-NASR" on the outer ring,
 * "ENGLISH ACADEMY" on the inner, with a starburst center and EST. mark.
 */
export default function StampSeal({
  className = "",
  style,
  variant = "outline",
}: StampSealProps) {
  const stroke = variant === "outline" ? "currentColor" : "currentColor";
  const fill = variant === "filled" ? "currentColor" : "none";
  const innerFill = variant === "filled" ? "var(--color-paper, #fbf7ee)" : "none";

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* outer ring */}
      <circle
        cx="100"
        cy="100"
        r="92"
        stroke={stroke}
        strokeWidth="2.5"
        fill={fill}
      />
      {/* inner ring */}
      <circle
        cx="100"
        cy="100"
        r="74"
        stroke={stroke}
        strokeWidth="1.5"
        fill={innerFill}
      />
      {/* small gap tick marks at cardinal points */}
      <line x1="100" y1="8" x2="100" y2="16" stroke={stroke} strokeWidth="2" />
      <line x1="100" y1="184" x2="100" y2="192" stroke={stroke} strokeWidth="2" />
      <line x1="8" y1="100" x2="16" y2="100" stroke={stroke} strokeWidth="2" />
      <line x1="184" y1="100" x2="192" y2="100" stroke={stroke} strokeWidth="2" />

      {/* curved top text — AL-NASR */}
      <path
        id="stamp-top-arc"
        d="M 28 100 A 72 72 0 0 1 172 100"
        fill="none"
      />
      <text
        fill={stroke}
        fontSize="13"
        fontWeight="700"
        letterSpacing="4"
        fontFamily="var(--font-mono), monospace"
      >
        <textPath href="#stamp-top-arc" startOffset="50%" textAnchor="middle">
          AL-NASR
        </textPath>
      </text>

      {/* curved bottom text — ENGLISH ACADEMY */}
      <path
        id="stamp-bot-arc"
        d="M 30 108 A 70 70 0 0 0 170 108"
        fill="none"
      />
      <text
        fill={stroke}
        fontSize="9"
        fontWeight="600"
        letterSpacing="3"
        fontFamily="var(--font-mono), monospace"
      >
        <textPath href="#stamp-bot-arc" startOffset="50%" textAnchor="middle">
          ENGLISH ACADEMY · EST.
        </textPath>
      </text>

      {/* center starburst */}
      <g transform="translate(100 100)">
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = (Math.cos(angle) * 14).toFixed(2);
          const y1 = (Math.sin(angle) * 14).toFixed(2);
          const x2 = (Math.cos(angle) * 26).toFixed(2);
          const y2 = (Math.sin(angle) * 26).toFixed(2);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={stroke}
              strokeWidth="1.2"
            />
          );
        })}
        <circle r="13" stroke={stroke} strokeWidth="1.5" fill={innerFill} />
        <text
          y="5"
          textAnchor="middle"
          fill={stroke}
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--font-display), serif"
        >
          N
        </text>
      </g>
    </svg>
  );
}
