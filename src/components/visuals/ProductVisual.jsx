import { useId } from "react";

function CapsulePlateSvg({ className = "" }) {
  const capsuleShapeId = useId().replace(/:/g, "");

  return (
    <svg
      className={`capsule-plate-svg ${className}`}
      viewBox="0 0 640 430"
      role="img"
      aria-label="VITA-PAK capsule on an elegant plate"
    >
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
          <rect x="110" y="149" width="202" height="168" className="svg-capsule-accent" />
          <rect x="312" y="149" width="18" height="168" className="svg-capsule-band" />
          <rect x="330" y="149" width="200" height="168" className="svg-capsule-dark" />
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

function CapsuleLineupSvg({ className = "" }) {
  return <CapsulePlateSvg className={`capsule-lineup-svg ${className}`} />;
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

export default function ProductVisual({ compact = false }) {
  const Visual = compact ? CapsuleLineupSvg : CapsulePlateSvg;

  return (
    <div className={`product-stage ${compact ? "compact" : ""}`}>
      {/* Replace this SVG component with a product render/photo when final product art is available. */}
      <Visual />
    </div>
  );
}
