import { useId } from "react";

function CapsulePlateSvg({ className = "" }) {
  const capsuleShapeId = useId().replace(/:/g, "");
  const tomatoGradientId = `${capsuleShapeId}Tomato`;
  const creamGradientId = `${capsuleShapeId}Cream`;
  const custardGradientId = `${capsuleShapeId}Custard`;

  return (
    <svg
      className={`capsule-plate-svg ${className}`}
      viewBox="0 0 640 430"
      role="img"
      aria-label="VITA-PAK capsule on an elegant plate"
    >
      <defs>
        <linearGradient id={tomatoGradientId} x1="110" y1="156" x2="310" y2="310" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--capsule-tomato-light)" />
          <stop offset="0.58" stopColor="var(--capsule-tomato)" />
          <stop offset="1" stopColor="var(--capsule-paprika)" />
        </linearGradient>
        <linearGradient id={creamGradientId} x1="326" y1="149" x2="532" y2="308" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--capsule-vanilla)" />
          <stop offset="0.58" stopColor="var(--capsule-cream)" />
          <stop offset="1" stopColor="var(--capsule-biscuit)" />
        </linearGradient>
        <linearGradient id={custardGradientId} x1="312" y1="149" x2="330" y2="317" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--capsule-custard)" />
          <stop offset="1" stopColor="var(--capsule-caramel)" />
        </linearGradient>
      </defs>
      <g className="svg-orbits">
        <ellipse cx="320" cy="225" rx="258" ry="82" transform="rotate(-18 320 225)" />
        <ellipse cx="320" cy="225" rx="258" ry="82" transform="rotate(18 320 225)" />
      </g>
      <g className="svg-plate">
        <ellipse cx="320" cy="278" rx="270" ry="88" />
        <ellipse cx="320" cy="278" rx="194" ry="55" />
      </g>
      <g className="svg-capsule" transform="rotate(-7 320 220)">
        <clipPath id={capsuleShapeId}>
          <rect x="110" y="149" width="420" height="168" rx="84" />
        </clipPath>
        <rect x="110" y="149" width="420" height="168" rx="84" />
        <g clipPath={`url(#${capsuleShapeId})`}>
          <rect x="110" y="149" width="202" height="168" fill={`url(#${tomatoGradientId})`} />
          <rect x="312" y="149" width="18" height="168" fill={`url(#${custardGradientId})`} />
          <rect x="330" y="149" width="200" height="168" fill={`url(#${creamGradientId})`} />
          <path className="svg-capsule-gloss" d="M151 184C206 163 268 169 315 183" />
          <path className="svg-capsule-gloss" d="M368 176C414 158 476 159 509 183" />
        </g>
        <text x="320" y="242" textAnchor="middle">
          VITA-PAK
        </text>
      </g>
      <g className="svg-measures">
        <path d="M34 30H120" />
        <text x="34" y="54">
          12 sec
        </text>
        <path d="M520 170H606" />
        <text x="520" y="194">
          98.6%
        </text>
        <path d="M34 372H122" />
        <text x="34" y="396">
          meal unit
        </text>
      </g>
    </svg>
  );
}

export function PackageMarkSvg({ label, variant = "plain" }) {
  const words = label.split(" ");

  return (
    <svg
      className={`package-mark-svg ${variant}`}
      role="img"
      aria-label={`${label} packaging mark`}
    >
      <rect x="0.5" y="0.5" width="99.7%" height="99.5%" />
      <text x="22" y={words.length > 2 ? 52 : 78}>
        {words.map((word, index) => (
          <tspan key={word} x="22" dy={index === 0 ? 0 : 40}>
            {word}
          </tspan>
        ))}
      </text>
    </svg>
  );
}

export default function ProductVisual() {
  return (
    <div className="product-stage">
      <CapsulePlateSvg />
    </div>
  );
}
