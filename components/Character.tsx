"use client";

import { useId, type Ref } from "react";

type Props = {
  eye: { x: number; y: number };
  happy?: boolean;
  laptop?: boolean;
  tilt?: number;
  /** soft 3D shading: light from the top-left, rim shadows, highlights */
  depth?: boolean;
  className?: string;
  svgRef?: Ref<SVGSVGElement>;
};

/** The line-art cartoon of Pratham, shared by the hero and the intro loader. */
export default function Character({ eye, happy = false, laptop = true, tilt = 0, depth = false, className = "mascot__svg", svgRef }: Props) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const skin = depth ? `url(#${u}g-skin3d)` : `url(#${u}g-skin)`;
  const shirt = depth ? `url(#${u}g-shirt3d)` : `url(#${u}g-shirt)`;
  return (
    <svg ref={svgRef} viewBox="0 0 320 380" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${u}g-skin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2cba5" />
          <stop offset="1" stopColor="#e4b086" />
        </linearGradient>
        <linearGradient id={`${u}g-shirt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8aa283" />
          <stop offset="1" stopColor="#6f8869" />
        </linearGradient>
        <linearGradient id={`${u}g-laptop`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef0f2" />
          <stop offset="1" stopColor="#c3c8ce" />
        </linearGradient>
        <radialGradient id={`${u}g-glow`}>
          <stop offset="0" stopColor="#7fe0a6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#7fe0a6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${u}g-face-shade`} cx="0.5" cy="0.15" r="0.6">
          <stop offset="0" stopColor="#b9805a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#b9805a" stopOpacity="0" />
        </radialGradient>
        {depth && (
          <>
            {/* sphere-like skin: lit top-left, darker towards the edge */}
            <radialGradient id={`${u}g-skin3d`} cx="0.38" cy="0.32" r="0.78">
              <stop offset="0" stopColor="#ffe2c6" />
              <stop offset="0.55" stopColor="#f0c39c" />
              <stop offset="1" stopColor="#c98a5f" />
            </radialGradient>
            <radialGradient id={`${u}g-shirt3d`} cx="0.42" cy="0.15" r="0.95">
              <stop offset="0" stopColor="#a9c1a1" />
              <stop offset="0.6" stopColor="#748d6e" />
              <stop offset="1" stopColor="#4f654a" />
            </radialGradient>
            {/* white highlight for hair, cups and lenses */}
            <radialGradient id={`${u}g-sheen`} cx="0.3" cy="0.25" r="0.6">
              <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${u}g-lens`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
              <stop offset="0.45" stopColor="#fff" stopOpacity="0.06" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.22" />
              <stop offset="0.62" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={`${u}g-blush`}>
              <stop offset="0" stopColor="#ff8f86" stopOpacity="0.45" />
              <stop offset="1" stopColor="#ff8f86" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${u}g-bodyshade`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#000" stopOpacity="0" />
              <stop offset="0.7" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity="0.22" />
            </linearGradient>
          </>
        )}
      </defs>

      {/* body / t-shirt */}
      <path d="M50 380c2-64 32-106 84-116h52c52 10 82 52 84 116Z" fill={shirt} className="c-out" />
      {depth && <path d="M50 380c2-64 32-106 84-116h52c52 10 82 52 84 116Z" fill={`url(#${u}g-bodyshade)`} />}
      <path d="M134 264c8 20 44 20 52 0" className="c-collar" />
      <path d="M92 300c-8 20-12 48-12 80M228 300c8 20 12 48 12 80" className="c-crease" />

      {/* neck */}
      <path d="M140 222v44c11 9 29 9 40 0v-44" fill={depth ? "#d9a074" : `url(#${u}g-skin)`} className="c-out" />
      <path d="M140 230c10 12 30 12 40 0v14c-10 8-30 8-40 0Z" className="c-shadow" />

      <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: "160px 240px" }} className="c-head">
        {/* hair back */}
        <path d="M88 150c-6-52 18-96 72-98 56-2 82 42 74 98l-14 24H100Z" className="c-hair" />

        {/* ears */}
        <ellipse cx="96" cy="160" rx="10" ry="14" fill={skin} className="c-out" />
        <ellipse cx="224" cy="160" rx="10" ry="14" fill={skin} className="c-out" />

        {/* round face */}
        <circle cx="160" cy="156" r="64" fill={skin} className="c-out" />
        <circle cx="160" cy="156" r="64" fill={`url(#${u}g-face-shade)`} />
        <path d="M118 196c12 22 30 30 42 30s30-8 42-30c-10 30-26 40-42 40s-32-10-42-40Z" className="c-shadow" />
        {depth && (
          <>
            <ellipse cx="124" cy="184" rx="14" ry="8" fill={`url(#${u}g-blush)`} />
            <ellipse cx="196" cy="184" rx="14" ry="8" fill={`url(#${u}g-blush)`} />
          </>
        )}

        {/* natural short beard + moustache */}
        <path
          d="M97 156C99 202 126 226 160 226s61-24 63-70l-7 6c-3 26-18 42-34 46-7 6-14 8-22 8s-15-2-22-8c-16-4-31-20-34-46Z"
          className="c-beard"
        />
        <path d="M146 222c9 2 19 2 28 0M118 206c4 4 8 7 12 9M202 206c-4 4-8 7-12 9" className="c-beard-tex" />
        <path d="M145 192c6-3 11-2 15-1 4-1 9-2 15 1-5 3-10 3-15 3s-10 0-15-3Z" className="c-beard" />

        {/* hair front: soft messy fringe */}
        <path
          d="M94 150c-8-56 22-92 66-92 48 0 76 32 70 88-6-18-18-32-32-38 2 10-2 20-10 26 0-10-4-20-12-24-8 16-28 24-48 24 6-6 8-12 8-18-10 10-22 18-36 22 0 5-1 8-6 12Z"
          className="c-hair"
        />
        <path d="M124 60c-2-14 8-24 22-22M160 50c6-14 22-16 30-6M196 62c10-6 22 0 22 12" className="c-hair-tuft" />
        <path d="M130 82c10-8 24-10 36-8M182 80c8 2 14 6 18 12M112 110c4-8 10-14 16-18" className="c-shine" />
        {depth && (
          <path
            d="M94 150c-8-56 22-92 66-92 48 0 76 32 70 88-6-18-18-32-32-38 2 10-2 20-10 26 0-10-4-20-12-24-8 16-28 24-48 24 6-6 8-12 8-18-10 10-22 18-36 22 0 5-1 8-6 12Z"
            fill={`url(#${u}g-sheen)`}
          />
        )}

        {/* headphones */}
        <path d="M92 152c-10-72 26-116 68-116s78 44 68 116" className="c-band-out" />
        <path d="M92 152c-10-72 26-116 68-116s78 44 68 116" className="c-band-in" />
        <rect x="76" y="134" width="30" height="56" rx="14" className="c-cup" />
        <rect x="83" y="144" width="16" height="36" rx="8" className="c-cushion" />
        <rect x="214" y="134" width="30" height="56" rx="14" className="c-cup" />
        <rect x="221" y="144" width="16" height="36" rx="8" className="c-cushion" />
        {depth && (
          <>
            <rect x="76" y="134" width="30" height="56" rx="14" fill={`url(#${u}g-sheen)`} />
            <rect x="214" y="134" width="30" height="56" rx="14" fill={`url(#${u}g-sheen)`} />
          </>
        )}

        {/* brows */}
        <path d={happy ? "M120 130q14-9 28-2M172 128q14-7 28 2" : "M120 133q14-6 28-1M172 132q14-5 28 1"} className="c-brow" />

        {/* eyes */}
        <ellipse cx="136" cy="156" rx="10" ry="9" className="c-white" />
        <ellipse cx="184" cy="156" rx="10" ry="9" className="c-white" />
        <g transform={`translate(${eye.x} ${eye.y})`}>
          <circle cx="136" cy="157" r="5.8" className="c-pupil" />
          <circle cx="184" cy="157" r="5.8" className="c-pupil" />
          <circle cx="138" cy="155" r="1.8" className="c-glint" />
          <circle cx="186" cy="155" r="1.8" className="c-glint" />
        </g>
        <path d="M125 150q11-8 22 0M173 150q11-8 22 0" className="c-lid" />

        {/* glasses */}
        <rect x="114" y="139" width="44" height="34" rx="14" className="c-glass" />
        <rect x="162" y="139" width="44" height="34" rx="14" className="c-glass" />
        <path d="M158 153q2-4 4 0M114 150l-14-4M206 150l14-4" className="c-frame" />
        <path d="M122 146l6-5M170 146l6-5" className="c-glare" />
        {depth && (
          <>
            <rect x="114" y="139" width="44" height="34" rx="14" fill={`url(#${u}g-lens)`} />
            <rect x="162" y="139" width="44" height="34" rx="14" fill={`url(#${u}g-lens)`} />
          </>
        )}

        {/* nose + mouth (plain cheeks) */}
        <path d="M160 172q-5 10 3 12" className="c-nose" />
        {happy ? (
          <path d="M144 198q16 20 32 0Z" className="c-mouth-open" />
        ) : (
          <path d="M146 200q14 10 28 0" className="c-mouth" />
        )}
      </g>

      {/* laptop */}
      <g className="c-laptop" data-on={laptop}>
        <path d="M70 296h180a12 12 0 0 1 12 12v72H58v-72a12 12 0 0 1 12-12Z" fill={`url(#${u}g-laptop)`} className="c-out" />
        <circle cx="160" cy="338" r="30" fill={`url(#${u}g-glow)`} className="c-glow" />
        <circle cx="160" cy="338" r="14" className="c-logo" />
        <path d="M160 329l7 3v5c0 4-3 7-7 9-4-2-7-5-7-9v-5Z" className="c-logo-mark" />
      </g>
    </svg>
  );
}
