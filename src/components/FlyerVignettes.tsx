import React from 'react';
import type { FlyerVectorPalette } from './flyerThemes';

interface FlyerVignettesProps {
  palette: FlyerVectorPalette;
}

/**
 * Pure vector illustration cluster inspired by classic folk-art garage sale posters.
 * Uses only flat fills and crisp strokes on standard SVG primitives for 100% svg2pdf.js fidelity.
 */
export const FlyerVignettes: React.FC<FlyerVignettesProps> = ({ palette: p }) => {
  const line = p.isInkSaver ? p.ink : p.maroon;
  const softStroke = p.isInkSaver ? p.ink : p.ink;
  const accentLine = p.isInkSaver ? p.ink : p.terracotta;
  const blueLine = p.isInkSaver ? p.ink : p.cobalt;
  const detailLight = p.isInkSaver ? '#9CA3AF' : p.paperWhite;

  return (
    <g>
      {/* ================================================================
          1. TOP-LEFT WALL GALLERY (Coastal Art + Wall Clock + Small Frame)
          ================================================================ */}
      <g>
        {/* Hanging pin and string */}
        <polyline
          points="14,52 46,16 78,52"
          fill="none"
          stroke={line}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        <circle cx={46} cy={16} r={3.2} fill={line} />

        {/* Framed coastal sunset painting */}
        <rect
          x={10}
          y={52}
          width={72}
          height={92}
          fill={p.paperWhite}
          stroke={line}
          strokeWidth={1.6}
        />
        {/* Sky upper half */}
        <rect
          x={14}
          y={56}
          width={64}
          height={38}
          fill={p.blush}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={p.isInkSaver ? 0.6 : 0}
        />
        {/* Warm sun */}
        <circle
          cx={63}
          cy={70}
          r={6.5}
          fill={p.gold}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={p.isInkSaver ? 0.9 : 0}
        />
        {/* Sea lower half */}
        <rect
          x={14}
          y={94}
          width={64}
          height={46}
          fill={p.skyBlue}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={p.isInkSaver ? 0.6 : 0}
        />
        {/* Horizon & stylized sea shimmer strokes */}
        <line x1={14} y1={94} x2={78} y2={94} stroke={line} strokeWidth={0.9} />
        <line x1={20} y1={103} x2={44} y2={101} stroke={p.isInkSaver ? p.ink : p.blush} strokeWidth={1.8} strokeLinecap="round" />
        <line x1={48} y1={106} x2={72} y2={104} stroke={p.isInkSaver ? p.ink : p.paperWhite} strokeWidth={1.5} strokeLinecap="round" />
        <line x1={24} y1={113} x2={56} y2={111} stroke={p.isInkSaver ? p.ink : p.blush} strokeWidth={1.8} strokeLinecap="round" />
        <line x1={19} y1={122} x2={42} y2={120} stroke={p.isInkSaver ? p.ink : p.paperWhite} strokeWidth={1.6} strokeLinecap="round" />
        <line x1={46} y1={125} x2={71} y2={123} stroke={p.isInkSaver ? p.ink : p.blush} strokeWidth={1.7} strokeLinecap="round" />
        <line x1={26} y1={133} x2={60} y2={132} stroke={p.isInkSaver ? p.ink : p.paperWhite} strokeWidth={1.5} strokeLinecap="round" />
        <rect x={14} y={56} width={64} height={84} fill="none" stroke={line} strokeWidth={0.9} />

        {/* Round Wall Clock */}
        <circle
          cx={118}
          cy={50}
          r={22}
          fill={p.blush}
          stroke={line}
          strokeWidth={2.2}
        />
        <circle
          cx={118}
          cy={50}
          r={18}
          fill="none"
          stroke={p.isInkSaver ? '#9CA3AF' : p.paperWhite}
          strokeWidth={0.7}
        />
        {/* Clock ticks */}
        <line x1={118} y1={32} x2={118} y2={36} stroke={line} strokeWidth={1.2} />
        <line x1={118} y1={64} x2={118} y2={68} stroke={line} strokeWidth={1.2} />
        <line x1={100} y1={50} x2={104} y2={50} stroke={line} strokeWidth={1.2} />
        <line x1={132} y1={50} x2={136} y2={50} stroke={line} strokeWidth={1.2} />
        {/* Clock hands */}
        <line
          x1={118}
          y1={50}
          x2={125}
          y2={42}
          stroke={p.isInkSaver ? p.ink : p.gold}
          strokeWidth={2}
          strokeLinecap="round"
        />
        <line
          x1={118}
          y1={50}
          x2={118}
          y2={61}
          stroke={p.isInkSaver ? p.ink : p.gold}
          strokeWidth={2}
          strokeLinecap="round"
        />
        <circle cx={118} cy={50} r={2} fill={line} />

        {/* Small Framed Postcard / Note */}
        <rect
          x={96}
          y={88}
          width={46}
          height={30}
          fill={p.paperWhite}
          stroke={line}
          strokeWidth={1.5}
        />
        <rect
          x={100}
          y={92}
          width={38}
          height={22}
          fill={p.isInkSaver ? '#FFFFFF' : p.cream}
          stroke={line}
          strokeWidth={0.8}
        />
        <circle cx={111} cy={99} r={2.2} fill={line} />
        <line x1={117} y1={99} x2={132} y2={99} stroke={line} strokeWidth={1.1} strokeLinecap="round" />
        <line x1={106} y1={105} x2={131} y2={105} stroke={p.isInkSaver ? '#6B7280' : p.cobalt} strokeWidth={1} strokeLinecap="round" />
        <line x1={112} y1={110} x2={125} y2={110} stroke={line} strokeWidth={1} strokeLinecap="round" />
      </g>

      {/* ================================================================
          2. TOP-CENTER HANGING PENDANT LAMP
          ================================================================ */}
      <g>
        {/* Cord from top edge */}
        <line
          x1={266}
          y1={0}
          x2={266}
          y2={28}
          stroke={accentLine}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        {/* Socket cap */}
        <rect
          x={261}
          y={24}
          width={10}
          height={15}
          rx={3}
          fill={line}
        />
        {/* Glass/metal bell neck */}
        <path
          d="M 254 52 C 255 39 260 36 266 36 C 272 36 277 39 278 52 Z"
          fill={p.paperWhite}
          stroke={blueLine}
          strokeWidth={1.4}
        />
        <line x1={262} y1={39} x2={260} y2={51} stroke={blueLine} strokeWidth={0.9} />
        <line x1={266} y1={38} x2={266} y2={51} stroke={blueLine} strokeWidth={0.9} />
        <line x1={270} y1={39} x2={272} y2={51} stroke={blueLine} strokeWidth={0.9} />

        {/* Wide curved lamp dome */}
        <path
          d="M 208 77 C 216 54 240 49 266 49 C 292 49 316 54 324 77 Q 266 84 208 77 Z"
          fill={p.isInkSaver ? '#FFFFFF' : p.maroon}
          stroke={line}
          strokeWidth={p.isInkSaver ? 1.8 : 1.4}
        />
        {/* Dome contour highlights */}
        <path
          d="M 224 68 C 236 58 250 55 262 55"
          fill="none"
          stroke={detailLight}
          strokeWidth={1.2}
          strokeLinecap="round"
        />
        <path
          d="M 294 60 C 304 63 311 67 315 73"
          fill="none"
          stroke={detailLight}
          strokeWidth={1.1}
          strokeLinecap="round"
        />

        {/* Layered louvre diffuser underside */}
        <path
          d="M 218 81 Q 266 89 314 81"
          fill="none"
          stroke={blueLine}
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        <path
          d="M 228 86 Q 266 93 304 86"
          fill="none"
          stroke={blueLine}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
        <path
          d="M 239 91 Q 266 97 293 91"
          fill="none"
          stroke={blueLine}
          strokeWidth={1.3}
          strokeLinecap="round"
        />
        <path
          d="M 250 96 Q 266 100 282 96"
          fill="none"
          stroke={blueLine}
          strokeWidth={1.2}
          strokeLinecap="round"
        />
      </g>

      {/* ================================================================
          3. TOP-RIGHT STACKED PLAID THROW PILLOWS
          ================================================================ */}
      <g>
        {/* Bottom espresso-maroon plaid pillow */}
        {/* Corner tassels */}
        <polygon points="364,96 352,93 354,101" fill={line} />
        <polygon points="518,86 530,82 528,90" fill={line} />
        <polygon points="448,132 444,144 453,143" fill={line} />

        <path
          d="M 364 95 Q 402 72 440 54 Q 480 68 518 86 Q 486 114 448 132 Q 402 117 364 95 Z"
          fill={p.isInkSaver ? '#F8FAFC' : p.espresso}
          stroke={line}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        {/* Bottom pillow plaid grid lines */}
        <line x1={382} y1={104} x2={456} y2={61} stroke={p.isInkSaver ? '#6B7280' : p.cream} strokeWidth={1.1} />
        <line x1={398} y1={112} x2={474} y2={68} stroke={p.isInkSaver ? '#6B7280' : p.cream} strokeWidth={1.1} />
        <line x1={415} y1={119} x2={491} y2={75} stroke={p.isInkSaver ? '#6B7280' : p.cream} strokeWidth={1.1} />
        <line x1={432} y1={126} x2={505} y2={82} stroke={p.isInkSaver ? '#6B7280' : p.cream} strokeWidth={1.1} />

        <line x1={386} y1={84} x2={466} y2={122} stroke={p.isInkSaver ? '#6B7280' : p.cream} strokeWidth={1} />
        <line x1={404} y1={74} x2={482} y2={112} stroke={p.isInkSaver ? '#6B7280' : p.cream} strokeWidth={1} />
        <line x1={422} y1={64} x2={498} y2={100} stroke={p.isInkSaver ? '#6B7280' : p.cream} strokeWidth={1} />

        {/* Top lavender-sky plaid pillow */}
        <path
          d="M 378 68 Q 412 46 444 20 Q 478 44 514 66 Q 480 88 446 112 Q 414 88 378 68 Z"
          fill={p.isInkSaver ? '#FFFFFF' : p.lavender}
          stroke={line}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        {/* Subtle sky-blue upper-left facet on top pillow */}
        {!p.isInkSaver ? (
          <path
            d="M 382 67 Q 414 46 444 23 L 456 54 L 414 83 Z"
            fill={p.skyBlue}
          />
        ) : null}
        {/* Top pillow diagonal plaid stripes */}
        <line x1={398} y1={56} x2={466} y2={98} stroke={line} strokeWidth={1.2} />
        <line x1={415} y1={43} x2={484} y2={85} stroke={line} strokeWidth={1.2} />
        <line x1={432} y1={30} x2={498} y2={74} stroke={line} strokeWidth={1.2} />

        <line x1={396} y1={78} x2={464} y2={35} stroke={blueLine} strokeWidth={1.1} />
        <line x1={414} y1={90} x2={481} y2={46} stroke={blueLine} strokeWidth={1.1} />
        <line x1={430} y1={101} x2={496} y2={56} stroke={blueLine} strokeWidth={1.1} />
        {/* Crisp outer outline over plaid */}
        <path
          d="M 378 68 Q 412 46 444 20 Q 478 44 514 66 Q 480 88 446 112 Q 414 88 378 68 Z"
          fill="none"
          stroke={line}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      </g>

      {/* ================================================================
          4. MIDDLE-LEFT BULBOUS CERAMIC VASE WITH POPPIES
          ================================================================ */}
      <g>
        {/* Arching olive-green leaves */}
        <path
          d="M 62 252 C 40 222 14 238 10 282 C 20 274 36 260 60 258 Z"
          fill={p.olive}
          stroke={p.isInkSaver ? p.ink : p.olive}
          strokeWidth={p.isInkSaver ? 1.4 : 0.8}
        />
        <path
          d="M 55 251 C 37 240 23 252 16 274"
          fill="none"
          stroke={accentLine}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
        <path
          d="M 86 250 C 110 228 128 248 130 286 C 118 276 104 262 84 257 Z"
          fill={p.olive}
          stroke={p.isInkSaver ? p.ink : p.olive}
          strokeWidth={p.isInkSaver ? 1.4 : 0.8}
        />
        <path
          d="M 91 251 C 108 242 120 255 124 277"
          fill="none"
          stroke={accentLine}
          strokeWidth={1.1}
          strokeLinecap="round"
        />

        {/* Flower stems */}
        <path
          d="M 70 252 C 66 238 60 236 54 242"
          fill="none"
          stroke={accentLine}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
        <path
          d="M 77 252 C 80 234 86 226 91 218"
          fill="none"
          stroke={accentLine}
          strokeWidth={1.6}
          strokeLinecap="round"
        />

        {/* Double-gourd cobalt ceramic vase */}
        <path
          d="M 56 248 C 44 253 42 272 54 279 C 34 287 24 307 31 325 C 38 340 56 346 74 346 C 92 346 110 340 117 325 C 124 307 114 287 94 279 C 106 272 104 253 92 248 Z"
          fill={p.cobalt}
          stroke={p.isInkSaver ? p.ink : p.gold}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        {/* Vase neck collar & contour accents */}
        <ellipse
          cx={74}
          cy={248}
          rx={18}
          ry={4}
          fill={p.isInkSaver ? '#FFFFFF' : p.cobalt}
          stroke={p.isInkSaver ? p.ink : p.gold}
          strokeWidth={1.5}
        />
        <path
          d="M 54 279 Q 74 285 94 279"
          fill="none"
          stroke={p.isInkSaver ? p.ink : p.gold}
          strokeWidth={1.1}
        />
        <path
          d="M 34 316 Q 74 309 114 316"
          fill="none"
          stroke={p.isInkSaver ? '#9CA3AF' : p.gold}
          strokeWidth={1}
        />
        <path
          d="M 74 252 L 72 343"
          fill="none"
          stroke={p.isInkSaver ? '#9CA3AF' : p.ink}
          strokeWidth={0.9}
        />
        <path
          d="M 46 296 C 42 308 43 320 48 330"
          fill="none"
          stroke={detailLight}
          strokeWidth={1.2}
          strokeLinecap="round"
        />

        {/* Upper Poppy Flower at (92, 218) */}
        <g transform="translate(92, 218)">
          <circle cx={0} cy={-10} r={8.5} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1.2} />
          <circle cx={10} cy={-3} r={8.5} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1.2} />
          <circle cx={6} cy={9} r={8.5} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1.2} />
          <circle cx={-6} cy={9} r={8.5} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1.2} />
          <circle cx={-10} cy={-3} r={8.5} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1.2} />
          <circle cx={0} cy={0} r={5.2} fill={p.gold} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1} />
          <circle cx={-1.5} cy={-1} r={1.2} fill={softStroke} />
          <circle cx={2} cy={1.2} r={1.2} fill={softStroke} />
        </g>

        {/* Lower Poppy Flower at (54, 244) */}
        <g transform="translate(54, 244)">
          <circle cx={0} cy={-9} r={8} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1.2} />
          <circle cx={9} cy={-2} r={8} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1.2} />
          <circle cx={5.5} cy={8.5} r={8} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1.2} />
          <circle cx={-5.5} cy={8.5} r={8} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1.2} />
          <circle cx={-9} cy={-2} r={8} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1.2} />
          <circle cx={0} cy={0} r={4.8} fill={p.gold} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1} />
          <circle cx={-1.2} cy={-1} r={1.1} fill={softStroke} />
          <circle cx={1.8} cy={1} r={1.1} fill={softStroke} />
        </g>
      </g>

      {/* ================================================================
          5. MIDDLE-RIGHT SPINDLE-BACK CHAIR
          ================================================================ */}
      <g>
        {/* Back chair legs & stretchers (drawn behind front legs) */}
        <line x1={408} y1={314} x2={394} y2={398} stroke={p.isInkSaver ? p.ink : p.skyBlue} strokeWidth={3.2} strokeLinecap="round" />
        <line x1={506} y1={296} x2={522} y2={386} stroke={p.isInkSaver ? p.ink : p.skyBlue} strokeWidth={3.2} strokeLinecap="round" />
        {/* Side & cross stretchers */}
        <line x1={398} y1={364} x2={456} y2={352} stroke={p.isInkSaver ? p.ink : p.skyBlue} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={454} y1={372} x2={514} y2={356} stroke={p.isInkSaver ? p.ink : p.skyBlue} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={422} y1={359} x2={486} y2={364} stroke={p.isInkSaver ? p.ink : p.skyBlue} strokeWidth={2} strokeLinecap="round" />

        {/* Back spindles (8 slender tapered rods) */}
        {[
          [420, 198, 434, 272],
          [435, 193, 446, 269],
          [451, 190, 459, 267],
          [467, 189, 471, 267],
          [483, 190, 483, 268],
          [498, 192, 494, 271],
          [512, 196, 504, 274],
          [524, 200, 513, 279],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={p.isInkSaver ? p.ink : p.skyBlue}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
        ))}

        {/* Curved lilac crest rail */}
        <path
          d="M 410 198 C 446 184 494 184 532 199 C 534 205 531 210 526 209 C 492 196 448 196 415 208 C 409 209 407 203 410 198 Z"
          fill={p.isInkSaver ? '#FFFFFF' : p.lavender}
          stroke={p.isInkSaver ? p.ink : p.lavender}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />

        {/* Chair seat apron & front tapered legs */}
        <path
          d="M 386 296 L 456 312 L 516 286 L 514 298 L 456 326 L 388 309 Z"
          fill={p.isInkSaver ? '#F3F4F6' : p.lavender}
          stroke={p.isInkSaver ? p.ink : p.lavender}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        {/* Front-left tapered leg */}
        <polygon
          points="390,304 401,307 388,406 382,406"
          fill={p.isInkSaver ? '#FFFFFF' : p.lavender}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={p.isInkSaver ? 1.4 : 0}
        />
        {/* Front-right tapered leg */}
        <polygon
          points="450,316 462,315 446,422 439,422"
          fill={p.isInkSaver ? '#FFFFFF' : p.lavender}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={p.isInkSaver ? 1.4 : 0}
        />

        {/* Cushioned terracotta seat */}
        <path
          d="M 386 294 C 406 274 456 264 510 278 C 520 282 518 292 508 297 C 482 310 452 318 424 313 C 404 309 384 301 386 294 Z"
          fill={p.terracotta}
          stroke={p.isInkSaver ? p.ink : p.paperWhite}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        {/* Subtle seat texture strokes */}
        <path
          d="M 426 283 Q 454 278 482 284"
          fill="none"
          stroke={p.isInkSaver ? '#6B7280' : p.ink}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
        <path
          d="M 412 296 Q 436 299 456 297"
          fill="none"
          stroke={p.isInkSaver ? '#6B7280' : p.ink}
          strokeWidth={1}
          strokeLinecap="round"
        />
      </g>

      {/* ================================================================
          6. LOWER-LEFT ROLLING TWO-TIER BAR CART
          ================================================================ */}
      <g>
        {/* Back tubular frame rails */}
        <line x1={104} y1={404} x2={104} y2={502} stroke={line} strokeWidth={2} />
        {/* Bottom wooden shelf */}
        <polygon
          points="6,518 104,478 164,504 66,548"
          fill={p.wood}
          stroke={line}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <polygon
          points="6,518 66,548 66,554 6,524"
          fill={p.isInkSaver ? '#E5E7EB' : p.espresso}
          stroke={line}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
        <polygon
          points="66,548 164,504 164,510 66,554"
          fill={p.isInkSaver ? '#E5E7EB' : p.espresso}
          stroke={line}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
        {/* Wood grain lines on bottom shelf */}
        <line x1={28} y1={520} x2={98} y2={490} stroke={detailLight} strokeWidth={0.9} strokeLinecap="round" />
        <line x1={52} y1={532} x2={132} y2={498} stroke={detailLight} strokeWidth={0.9} strokeLinecap="round" />

        {/* Bottom shelf items: Ribbed bowl & Olive pitcher */}
        <g>
          {/* Ribbed terracotta bowl */}
          <path
            d="M 18 506 L 44 506 C 43 520 37 526 31 526 C 25 526 19 520 18 506 Z"
            fill={p.vermilion}
            stroke={line}
            strokeWidth={1.2}
          />
          <ellipse cx={31} cy={506} rx={13} ry={3.2} fill={p.isInkSaver ? '#FFFFFF' : p.terracotta} stroke={line} strokeWidth={1.1} />
          <line x1={25} y1={509} x2={26} y2={524} stroke={p.isInkSaver ? p.ink : p.paperWhite} strokeWidth={0.9} />
          <line x1={31} y1={510} x2={31} y2={525} stroke={p.isInkSaver ? p.ink : p.paperWhite} strokeWidth={0.9} />
          <line x1={37} y1={509} x2={36} y2={524} stroke={p.isInkSaver ? p.ink : p.paperWhite} strokeWidth={0.9} />

          {/* Chunky olive pitcher */}
          <path
            d="M 76 492 C 72 492 67 500 67 509 C 67 517 75 522 85 522 C 95 522 101 516 101 508 C 101 500 94 494 92 487 L 78 487 Z"
            fill={p.olive}
            stroke={p.isInkSaver ? p.ink : line}
            strokeWidth={1.2}
          />
          {/* Pitcher handle */}
          <path
            d="M 72 496 C 63 497 62 508 69 512"
            fill="none"
            stroke={p.isInkSaver ? p.ink : p.olive}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        </g>

        {/* Top wooden shelf */}
        <polygon
          points="4,448 102,410 162,436 64,478"
          fill={p.wood}
          stroke={line}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <polygon
          points="4,448 64,478 64,484 4,454"
          fill={p.isInkSaver ? '#E5E7EB' : p.espresso}
          stroke={line}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
        <polygon
          points="64,478 162,436 162,442 64,484"
          fill={p.isInkSaver ? '#E5E7EB' : p.espresso}
          stroke={line}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
        {/* Wood grain highlights on top shelf */}
        <line x1={26} y1={450} x2={98} y2={422} stroke={detailLight} strokeWidth={0.9} strokeLinecap="round" />
        <line x1={48} y1={462} x2={132} y2={428} stroke={detailLight} strokeWidth={0.9} strokeLinecap="round" />

        {/* Top shelf items: Wine glass, Bottle, Bud Vase with greenery */}
        <g>
          {/* Wine glass */}
          <ellipse cx={42} cy={456} rx={7} ry={2.2} fill="none" stroke={p.isInkSaver ? p.ink : p.paperWhite} strokeWidth={1.2} />
          <line x1={42} y1={440} x2={42} y2={456} stroke={p.isInkSaver ? p.ink : p.paperWhite} strokeWidth={1.3} />
          <path
            d="M 33 424 L 51 424 C 51 434 47 440 42 440 C 37 440 33 434 33 424 Z"
            fill={p.isInkSaver ? '#FFFFFF' : 'none'}
            stroke={p.isInkSaver ? p.ink : p.paperWhite}
            strokeWidth={1.3}
          />
          <path
            d="M 35 430 L 49 430 C 48 436 45 439 42 439 C 39 439 36 436 35 430 Z"
            fill={p.vermilion}
          />

          {/* Cream wine bottle */}
          <path
            d="M 67 416 C 64 419 63 424 63 430 L 63 449 C 63 451 67 453 72 453 C 77 453 81 451 81 449 L 81 430 C 81 424 80 419 77 416 L 75 400 L 69 400 Z"
            fill={p.cream}
            stroke={line}
            strokeWidth={1.2}
          />
          {/* Bottle green foil neck */}
          <rect x={69} y={398} width={6} height={13} rx={1} fill={p.olive} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={0.9} />
          {/* Bottle terracotta label */}
          <rect x={66} y={428} width={12} height={11} rx={2} fill={p.vermilion} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={0.8} />

          {/* Clear bud vase with olive greenery */}
          <path
            d="M 110 412 C 106 418 102 426 104 434 C 105 438 110 440 116 440 C 122 440 127 438 128 434 C 130 426 126 418 122 412 Z"
            fill={p.isInkSaver ? '#FFFFFF' : 'none'}
            stroke={p.isInkSaver ? p.ink : p.paperWhite}
            strokeWidth={1.3}
          />
          {/* Greenery stems & leaves */}
          <line x1={115} y1={415} x2={106} y2={388} stroke={p.isInkSaver ? p.ink : p.olive} strokeWidth={1.5} strokeLinecap="round" />
          <line x1={117} y1={415} x2={125} y2={382} stroke={p.isInkSaver ? p.ink : p.olive} strokeWidth={1.5} strokeLinecap="round" />
          <circle cx={102} cy={388} r={5} fill={p.olive} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1} />
          <circle cx={111} cy={382} r={5.2} fill={p.olive} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1} />
          <circle cx={123} cy={380} r={5} fill={p.olive} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1} />
          <circle cx={130} cy={389} r={4.6} fill={p.olive} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1} />
          <circle cx={117} cy={394} r={4.5} fill={p.olive} stroke={p.isInkSaver ? p.ink : 'none'} strokeWidth={1} />
        </g>

        {/* Front tubular frame, push handle & rolling wheels */}
        <path
          d="M 4 424 L 106 382 C 122 376 138 380 156 390 L 160 393 L 154 514"
          fill="none"
          stroke={line}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1={62} y1={460} x2={62} y2={560} stroke={line} strokeWidth={2.2} strokeLinecap="round" />
        {/* Caster wheels */}
        <circle cx={42} cy={570} r={10.5} fill={line} />
        <circle cx={42} cy={570} r={3.2} fill={p.paperWhite} />
        <circle cx={154} cy={520} r={10.5} fill={line} />
        <circle cx={154} cy={520} r={3.2} fill={p.paperWhite} />
      </g>

      {/* ================================================================
          7. BOTTOM-LEFT POTTED HOUSEPLANT ON WIRE STAND
          ================================================================ */}
      <g>
        {/* Back stand legs */}
        <line x1={120} y1={626} x2={120} y2={694} stroke={line} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={154} y1={626} x2={154} y2={694} stroke={line} strokeWidth={2.2} strokeLinecap="round" />

        {/* Blue ceramic cylinder planter */}
        <path
          d="M 96 620 L 176 620 L 173 678 C 172 686 156 690 136 690 C 116 690 100 686 99 678 Z"
          fill={p.cobalt}
          stroke={p.isInkSaver ? p.ink : line}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        {/* Soil rim */}
        <ellipse
          cx={136}
          cy={620}
          rx={40}
          ry={7.5}
          fill={p.isInkSaver ? '#E5E7EB' : p.maroon}
          stroke={line}
          strokeWidth={1.4}
        />
        {/* Ceramic highlight accents */}
        <line x1={108} y1={636} x2={109} y2={674} stroke={detailLight} strokeWidth={1.8} strokeLinecap="round" />
        <line x1={162} y1={652} x2={154} y2={676} stroke={detailLight} strokeWidth={1.8} strokeLinecap="round" />

        {/* Front wire plant stand frame */}
        <line x1={94} y1={624} x2={94} y2={700} stroke={line} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={178} y1={624} x2={178} y2={700} stroke={line} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={136} y1={626} x2={136} y2={698} stroke={line} strokeWidth={2.2} strokeLinecap="round" />
        <path
          d="M 94 676 Q 136 686 178 676"
          fill="none"
          stroke={line}
          strokeWidth={2}
        />

        {/* Arching lush houseplant leaves */}
        {/* Far-left arching leaf */}
        <path
          d="M 134 618 C 108 588 76 592 70 622 C 78 616 98 610 132 620 Z"
          fill={p.olive}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={1.3}
        />
        <path d="M 130 618 C 106 600 86 602 76 616" fill="none" stroke={accentLine} strokeWidth={1.3} strokeLinecap="round" />

        {/* Upper-left leaf */}
        <path
          d="M 135 616 C 118 574 86 562 72 580 C 86 584 112 590 134 618 Z"
          fill={p.olive}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={1.3}
        />
        <path d="M 133 616 C 116 584 96 575 81 579" fill="none" stroke={accentLine} strokeWidth={1.3} strokeLinecap="round" />

        {/* Tall central-right crown leaf */}
        <path
          d="M 136 616 C 134 574 152 554 170 558 C 166 574 152 592 140 618 Z"
          fill={p.olive}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={1.3}
        />
        <path d="M 138 615 C 142 584 152 568 164 562" fill="none" stroke={accentLine} strokeWidth={1.3} strokeLinecap="round" />

        {/* Far-right arching leaf */}
        <path
          d="M 140 618 C 168 584 198 584 206 610 C 194 606 174 602 142 620 Z"
          fill={p.olive}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={1.3}
        />
        <path d="M 143 618 C 168 596 188 595 199 606" fill="none" stroke={accentLine} strokeWidth={1.3} strokeLinecap="round" />

        {/* Foreground drooping right leaf */}
        <path
          d="M 142 618 C 170 606 196 624 190 656 C 178 642 162 626 140 622 Z"
          fill={p.olive}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={1.3}
        />
        <path d="M 144 620 C 168 618 182 630 186 648" fill="none" stroke={accentLine} strokeWidth={1.3} strokeLinecap="round" />

        {/* Foreground drooping left leaf overlapping planter rim */}
        <path
          d="M 134 618 C 110 616 98 638 106 664 C 118 652 126 636 138 622 Z"
          fill={p.olive}
          stroke={p.isInkSaver ? p.ink : 'none'}
          strokeWidth={1.3}
        />
        <path d="M 132 620 C 118 626 111 640 109 656" fill="none" stroke={accentLine} strokeWidth={1.3} strokeLinecap="round" />
      </g>

      {/* ================================================================
          8. BOTTOM-RIGHT CLOTHING RACK (Bag, Striped Shirt, Jacket, Slippers & Towels)
          ================================================================ */}
      <g>
        {/* Top horizontal hanging rod */}
        <line
          x1={264}
          y1={448}
          x2={534}
          y2={446}
          stroke={accentLine}
          strokeWidth={3.2}
          strokeLinecap="round"
        />
        {/* Left A-frame legs (behind shelf) */}
        <line
          x1={268}
          y1={448}
          x2={308}
          y2={696}
          stroke={accentLine}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
        {/* Right-back foot cap */}
        <rect x={304} y={690} width={8} height={11} rx={2} fill={line} />

        {/* Lower maroon slatted shelf */}
        <polygon
          points="256,642 536,640 536,664 294,666"
          fill={p.isInkSaver ? '#F8FAFC' : p.maroon}
          stroke={line}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        {/* Front shelf edge */}
        <polygon
          points="256,642 294,666 294,672 256,648"
          fill={p.isInkSaver ? '#E5E7EB' : p.espresso}
          stroke={line}
          strokeWidth={1.3}
        />
        <polygon
          points="294,666 536,664 536,670 294,672"
          fill={p.isInkSaver ? '#E5E7EB' : p.espresso}
          stroke={line}
          strokeWidth={1.3}
        />
        {/* Crisp shelf slat stripes */}
        {[290, 320, 350, 380, 410, 440, 470, 500].map((sx) => (
          <line
            key={sx}
            x1={sx}
            y1={644}
            x2={sx + 16}
            y2={662}
            stroke={detailLight}
            strokeWidth={1.2}
            strokeLinecap="round"
          />
        ))}

        {/* Hanging crossbody bag on far left of rack */}
        <path
          d="M 262 454 C 254 494 250 532 248 562"
          fill="none"
          stroke={blueLine}
          strokeWidth={2.4}
        />
        <path
          d="M 268 456 C 260 496 256 534 255 562"
          fill="none"
          stroke={line}
          strokeWidth={1.8}
        />
        <path
          d="M 232 564 C 232 556 266 556 268 566 L 270 598 C 266 610 236 610 228 596 Z"
          fill={p.cream}
          stroke={line}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <path
          d="M 232 568 L 249 586 L 268 570"
          fill="none"
          stroke={line}
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        <circle cx={249} cy={581} r={2.2} fill={line} />

        {/* Front A-frame leg & finial knob */}
        <line
          x1={266}
          y1={446}
          x2={244}
          y2={690}
          stroke={accentLine}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
        <rect x={240} y={682} width={8} height={11} rx={2} fill={line} />
        <rect x={259} y={436} width={11} height={22} rx={5} fill={line} />

        {/* Cream Jacket / Vest on wide wooden hanger (behind striped shirt slightly) */}
        <g>
          {/* Hook */}
          <path
            d="M 454 446 C 454 436 468 434 469 443 C 469 448 462 452 462 458"
            fill="none"
            stroke={line}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          {/* Wide wooden hanger */}
          <path
            d="M 412 478 C 430 462 446 456 462 456 C 478 456 494 464 508 480 L 494 484 C 482 474 472 470 462 470 C 452 470 440 474 426 483 Z"
            fill={line}
          />
          {/* Cream garment torso */}
          <path
            d="M 434 476 C 446 472 474 472 486 478 L 496 578 C 476 584 448 584 430 578 Z"
            fill={p.cream}
            stroke={p.isInkSaver ? p.ink : line}
            strokeWidth={p.isInkSaver ? 1.4 : 0.9}
          />
          {/* Maroon trim & pocket */}
          <line x1={482} y1={484} x2={490} y2={570} stroke={line} strokeWidth={2.2} strokeLinecap="round" />
          <path
            d="M 452 558 L 452 544 C 452 537 472 537 472 544 L 472 558"
            fill="none"
            stroke={line}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
          <line x1={454} y1={550} x2={470} y2={550} stroke={line} strokeWidth={1.4} />
          <line x1={434} y1={572} x2={493} y2={572} stroke={line} strokeWidth={1.4} />
        </g>

        {/* Blue-and-White Striped Long-Sleeve Shirt */}
        <g>
          {/* Hanger hook */}
          <path
            d="M 366 447 C 366 437 379 436 380 444 C 380 450 374 453 374 460"
            fill="none"
            stroke={line}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          {/* Wire hanger triangle */}
          <path
            d="M 354 472 L 374 459 L 394 472 Z"
            fill="none"
            stroke={line}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {/* Shirt body & sleeves silhouette */}
          <path
            d="M 352 472 L 330 484 C 316 496 306 530 302 604 L 322 606 C 325 566 329 538 334 520 L 334 602 L 414 600 L 414 520 C 420 538 424 564 428 598 L 448 595 C 442 528 432 494 416 482 L 394 472 C 384 480 364 480 352 472 Z"
            fill={p.paperWhite}
            stroke={blueLine}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {/* Vertical shirt stripes (torso) */}
          <line x1={345} y1={477} x2={345} y2={600} stroke={blueLine} strokeWidth={2.2} />
          <line x1={357} y1={479} x2={357} y2={600} stroke={blueLine} strokeWidth={2.2} />
          <line x1={369} y1={480} x2={369} y2={599} stroke={blueLine} strokeWidth={2.2} />
          <line x1={381} y1={480} x2={381} y2={599} stroke={blueLine} strokeWidth={2.2} />
          <line x1={393} y1={479} x2={393} y2={599} stroke={blueLine} strokeWidth={2.2} />
          <line x1={404} y1={478} x2={404} y2={599} stroke={blueLine} strokeWidth={2.2} />
          {/* Sleeve stripes */}
          <path d="M 326 488 C 316 516 312 552 310 604" fill="none" stroke={blueLine} strokeWidth={2.1} />
          <path d="M 336 482 C 328 504 323 534 319 576" fill="none" stroke={blueLine} strokeWidth={1.9} />
          <path d="M 418 486 C 427 516 433 552 438 595" fill="none" stroke={blueLine} strokeWidth={2.1} />
          {/* Chest pocket */}
          <rect
            x={387}
            y={508}
            width={14}
            height={15}
            rx={1.5}
            fill={p.paperWhite}
            stroke={blueLine}
            strokeWidth={1.6}
          />
          <line x1={387} y1={513} x2={401} y2={513} stroke={blueLine} strokeWidth={1.3} />
          {/* Collar neckline */}
          <path
            d="M 352 472 Q 374 484 394 472"
            fill="none"
            stroke={blueLine}
            strokeWidth={2}
          />
        </g>

        {/* Pair of Slippers on lower shelf */}
        <g>
          {/* Left slipper */}
          <g transform="translate(336, 646) rotate(-42)">
            <ellipse
              cx={0}
              cy={0}
              rx={16}
              ry={8}
              fill={p.terracotta}
              stroke={p.isInkSaver ? p.ink : line}
              strokeWidth={1.2}
            />
            <path
              d="M -6 -7.5 L 4 -7.5 L 4 7.5 L -6 7.5 Z"
              fill={p.isInkSaver ? '#E5E7EB' : p.cobalt}
              stroke={p.isInkSaver ? p.ink : 'none'}
              strokeWidth={1}
            />
          </g>
          {/* Right slipper */}
          <g transform="translate(362, 641) rotate(-42)">
            <ellipse
              cx={0}
              cy={0}
              rx={16}
              ry={8}
              fill={p.terracotta}
              stroke={p.isInkSaver ? p.ink : line}
              strokeWidth={1.2}
            />
            <path
              d="M -6 -7.5 L 4 -7.5 L 4 7.5 L -6 7.5 Z"
              fill={p.isInkSaver ? '#E5E7EB' : p.cobalt}
              stroke={p.isInkSaver ? p.ink : 'none'}
              strokeWidth={1}
            />
          </g>
        </g>

        {/* Folded Blankets / Towels stack on far right of shelf */}
        <g>
          {/* Bottom cream folded layer */}
          <rect
            x={468}
            y={638}
            width={64}
            height={14}
            rx={6}
            fill={p.cream}
            stroke={line}
            strokeWidth={1.3}
          />
          <line x1={476} y1={645} x2={522} y2={645} stroke={p.isInkSaver ? '#6B7280' : p.terracotta} strokeWidth={1.4} strokeLinecap="round" />

          {/* Middle blush-cream folded layer */}
          <rect
            x={472}
            y={628}
            width={58}
            height={12}
            rx={5}
            fill={p.blush}
            stroke={line}
            strokeWidth={1.2}
          />

          {/* Top cobalt folded blanket */}
          <path
            d="M 484 612 L 522 612 C 530 612 534 618 534 624 C 534 630 529 634 522 634 L 478 634 C 472 634 468 630 468 625 C 468 620 473 617 480 617 L 502 617"
            fill={p.cobalt}
            stroke={p.isInkSaver ? p.ink : line}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
          <line x1={478} y1={625} x2={520} y2={625} stroke={detailLight} strokeWidth={1.3} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};
