import React from 'react';
import type { HostTier, PaperConfig, ThemeId } from '../types/print';
import { FLYER_PALETTES, THEME_OPTIONS } from './flyerThemes';
import { FlyerVignettes } from './FlyerVignettes';

export interface FlyerCanvasProps {
  headlineTop: string;
  headlineBottom: string;
  saleDates: string;
  saleHours: string;
  streetAddress: string;
  cityZip: string;
  featuredItems: string;
  extraNote: string;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

const ARTBOARD_W = 540;
const ARTBOARD_H = 720;

/**
 * Compute a clean font size that stays comfortably within maxWidthPt for PDF-safe fonts.
 */
function fitFontSize(
  text: string,
  baseSize: number,
  minSize: number,
  maxWidthPt: number,
  avgCharWidthRatio: number
): number {
  const len = Math.max(1, text.length);
  const estimated = len * baseSize * avgCharWidthRatio;
  if (estimated <= maxWidthPt) {
    return baseSize;
  }
  return Math.max(minSize, Math.floor((maxWidthPt / (len * avgCharWidthRatio)) * 10) / 10);
}

export function FlyerCanvas({
  headlineTop,
  headlineBottom,
  saleDates,
  saleHours,
  streetAddress,
  cityZip,
  featuredItems,
  extraNote,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: FlyerCanvasProps) {
  const palette = FLYER_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;

  // Scale normalized 540x720 artboard cleanly inside the 36pt safe margin with 14pt bottom breathing room for the optional free footer credit
  const usableH = innerH - 14;
  const scale = Math.min(innerW / ARTBOARD_W, usableH / ARTBOARD_H);
  const renderedW = ARTBOARD_W * scale;
  const renderedH = ARTBOARD_H * scale;
  const offsetX = (widthPt - renderedW) / 2;
  const offsetY = marginPt + (usableH - renderedH) / 2;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Clean normalized display strings
  const topLine = (headlineTop.trim() || 'GARAGE').toUpperCase();
  const bottomLine = headlineBottom.trim().toUpperCase();
  const datesLine = saleDates.trim().toUpperCase();
  const hoursLine = saleHours.trim().toUpperCase();
  const streetLine = streetAddress.trim().toUpperCase();
  const cityLine = cityZip.trim().toUpperCase();
  const itemsLine = featuredItems.trim().toUpperCase();
  const noteLine = extraNote.trim();

  const hasBottomHeadline = bottomLine.length > 0;
  const hasOptionalDetails = itemsLine.length > 0 || noteLine.length > 0;

  // Adaptive typography sizes so user copy never collides with surrounding vignettes
  const isSerif = themeId === 'classic-navy';
  const headlineRatio = isSerif ? 0.68 : 0.72;
  const topHeadlineSize = fitFontSize(topLine, hasOptionalDetails ? 54 : 58, 24, 315, headlineRatio);
  const bottomHeadlineSize = fitFontSize(bottomLine, hasOptionalDetails ? 54 : 58, 24, 248, headlineRatio);

  const datesSize = fitFontSize(datesLine, hasOptionalDetails ? 15.5 : 17, 10.5, 224, 0.62);
  const hoursSize = fitFontSize(hoursLine, hasOptionalDetails ? 15.5 : 17, 10.5, 224, 0.62);
  const streetSize = fitFontSize(streetLine, hasOptionalDetails ? 14.5 : 16, 10, 224, 0.62);
  const citySize = fitFontSize(cityLine, hasOptionalDetails ? 14.5 : 16, 10, 224, 0.62);
  const itemsSize = fitFontSize(itemsLine, 10.5, 8, 226, 0.63);
  const noteSize = fitFontSize(noteLine, 10, 8, 226, 0.54);

  // Vertical rhythm inside the central circular medallion (cx = 266, y = 56..480)
  const centerX = 266;
  const headlineTopY = hasBottomHeadline
    ? hasOptionalDetails
      ? 178
      : 194
    : hasOptionalDetails
      ? 212
      : 228;
  const headlineBottomY = hasOptionalDetails ? 234 : 254;
  const datesY = hasOptionalDetails ? 276 : 302;
  const hoursY = datesY + (datesLine ? 20 : 0);
  const streetY = hasOptionalDetails ? 326 : 362;
  const cityY = streetY + (streetLine ? 19 : 0);
  const dividerY = 364;
  const itemsY = 384;
  const noteY = itemsLine ? 403 : 386;

  const ariaLabel = [topLine, bottomLine].filter(Boolean).join(' ') + ' Flyer';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={ariaLabel}
      >
        {/* Full-bleed flat paper background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Subtle pendant cord extension on taller A4 sheets so the lamp hangs cleanly from top safe margin */}
        {offsetY > marginPt + 2 ? (
          <line
            x1={offsetX + 266 * scale}
            y1={marginPt}
            x2={offsetX + 266 * scale}
            y2={offsetY + 2 * scale}
            stroke={palette.isInkSaver ? palette.ink : palette.terracotta}
            strokeWidth={2.2 * scale}
            strokeLinecap="round"
          />
        ) : null}

        {/* Master 540 × 720 print-safe vector artboard */}
        <g transform={`translate(${offsetX}, ${offsetY}) scale(${scale})`}>
          {/* Central warm circular medallion */}
          <circle
            cx={centerX}
            cy={268}
            r={212}
            fill={palette.circleFill}
            stroke={palette.circleStroke ?? 'none'}
            strokeWidth={palette.circleStroke ? 1.2 : 0}
            strokeDasharray={palette.circleStroke ? '4 4' : undefined}
          />

          {/* Eight surrounding illustrated garage-sale vignettes */}
          <FlyerVignettes palette={palette} />

          {/* Centered Display Headline */}
          <g>
            <text
              x={centerX}
              y={headlineTopY}
              fill={palette.headlineFill}
              fontFamily={palette.titleFont}
              fontSize={topHeadlineSize}
              fontWeight={700}
              letterSpacing={isSerif ? 2.5 : 2}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {topLine}
            </text>

            {hasBottomHeadline ? (
              <text
                x={centerX}
                y={headlineBottomY}
                fill={palette.headlineFill}
                fontFamily={palette.titleFont}
                fontSize={bottomHeadlineSize}
                fontWeight={700}
                letterSpacing={isSerif ? 2.5 : 2}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {bottomLine}
              </text>
            ) : null}
          </g>

          {/* Schedule Block: Dates & Hours */}
          <g>
            {datesLine ? (
              <text
                x={centerX}
                y={datesY}
                fill={palette.detailFill}
                fontFamily={palette.bodyFont}
                fontSize={datesSize}
                fontWeight={700}
                letterSpacing={0.9}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {datesLine}
              </text>
            ) : null}

            {hoursLine ? (
              <text
                x={centerX}
                y={hoursY}
                fill={palette.detailFill}
                fontFamily={palette.bodyFont}
                fontSize={hoursSize}
                fontWeight={700}
                letterSpacing={0.9}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {hoursLine}
              </text>
            ) : null}
          </g>

          {/* Location Block: Street Address & City/ZIP */}
          <g>
            {streetLine ? (
              <text
                x={centerX}
                y={streetY}
                fill={palette.detailFill}
                fontFamily={palette.bodyFont}
                fontSize={streetSize}
                fontWeight={700}
                letterSpacing={0.8}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {streetLine}
              </text>
            ) : null}

            {cityLine ? (
              <text
                x={centerX}
                y={cityY}
                fill={palette.detailFill}
                fontFamily={palette.bodyFont}
                fontSize={citySize}
                fontWeight={700}
                letterSpacing={0.8}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {cityLine}
              </text>
            ) : null}
          </g>

          {/* Optional Featured Items & Extra Note */}
          {hasOptionalDetails ? (
            <g>
              <line
                x1={centerX - 32}
                y1={dividerY}
                x2={centerX + 32}
                y2={dividerY}
                stroke={palette.dividerStroke}
                strokeWidth={1}
                strokeLinecap="round"
              />

              {itemsLine ? (
                <text
                  x={centerX}
                  y={itemsY}
                  fill={palette.highlightFill}
                  fontFamily={palette.bodyFont}
                  fontSize={itemsSize}
                  fontWeight={700}
                  letterSpacing={0.8}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {itemsLine}
                </text>
              ) : null}

              {noteLine ? (
                <text
                  x={centerX}
                  y={noteY}
                  fill={palette.noteFill}
                  fontFamily={palette.bodyFont}
                  fontSize={noteSize}
                  fontWeight={400}
                  letterSpacing={0.25}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {noteLine}
                </text>
              ) : null}
            </g>
          ) : null}
        </g>

        {/* Conditional Free-Tier Centered Footer Watermark (Ink Saver Free only; NEVER on Pro themes) */}
        {showFreeWatermark ? (
          <text
            x={widthPt / 2}
            y={heightPt - marginPt - 2}
            fill="#94A3B8"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
