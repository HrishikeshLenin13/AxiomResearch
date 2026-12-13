import "./axiom-logo.css";

export type AxiomLogoProps = {
  /** Side of the square symbol in CSS pixels. */
  size?: number;
  variant?: "symbol" | "wordmark";
  /** The surface behind the logo. */
  theme?: "light" | "dark";
  animation?: "static" | "intro" | "loop";
  monochrome?: boolean;
  decorative?: boolean;
  className?: string;
};

// Each 84-unit slope meets the baseline at 60°. The open frame runs
// 17 + 84 + 84 + 17 units, from the left foot to the right.
const frame = "M23 82H6L48 9.254 90 82H73";
const core =
  "M48 31 16.535 85.5H32.7L39.4 73.9 59.8 51.44Z M62.9 56.81 79.465 85.5H63.3L58 76.32H45.18Z";
// Open the counter and diagonal cut at favicon sizes.
const microCore =
  "M48 34 17.98 86H33.5L39.3 75.95 58.95 52.97Z M63.25 60.41 78.02 86H62.5L57.8 77.86H48Z";

export function AxiomLogo({
  size = 32,
  variant = "symbol",
  theme = "light",
  animation = "static",
  monochrome = false,
  decorative = false,
  className = "",
}: AxiomLogoProps) {
  const micro = size <= 20;
  return (
    <span
      className={`axiom-logo ${className}`}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "AxiomResearch"}
      aria-hidden={decorative || undefined}
      data-motion={animation}
      data-theme={theme}
      style={{ fontSize: size }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 96 96"
        fill="none"
        strokeWidth={micro ? 8 : 7}
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path className="proof-frame" stroke="currentColor" d={frame} />
        <g className="proof-reveal">
          <path className="proof-core" fill="currentColor" d={micro ? microCore : core} />
        </g>
        {!monochrome && (
          <path
            className="proof-trace"
            d={frame}
            stroke="#0071E3"
            strokeDasharray="46 206"
            strokeDashoffset="-118"
          />
        )}
      </svg>
      {variant === "wordmark" && (
        <span className="proof-name">
          <span>
            <span>A</span>xiom
          </span>
          Research
        </span>
      )}
    </span>
  );
}
