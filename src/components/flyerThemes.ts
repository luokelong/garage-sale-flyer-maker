import type { ThemeId, ThemeOption } from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white line-art for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#18181B]', 'bg-[#94A3B8]'],
  },
  {
    id: 'vintage-market',
    name: 'Vintage Market',
    description: 'Warm cream medallion with maroon, cobalt & terracotta art',
    isPro: true,
    swatchClasses: ['bg-[#F5EFE4]', 'bg-[#812E40]', 'bg-[#3474B4]'],
  },
  {
    id: 'sunny-market',
    name: 'Sunny Market',
    description: 'Sunlit ivory, burnt terracotta & deep coastal teal',
    isPro: true,
    swatchClasses: ['bg-[#FBF0D1]', 'bg-[#B84326]', 'bg-[#1F5B6B]'],
  },
  {
    id: 'classic-navy',
    name: 'Classic Navy',
    description: 'Heritage estate navy, muted brass & classic serif type',
    isPro: true,
    swatchClasses: ['bg-[#EDF2F7]', 'bg-[#1B365D]', 'bg-[#A68246]'],
  },
];

export interface FlyerVectorPalette {
  isInkSaver: boolean;
  pageFill: string;
  circleFill: string;
  circleStroke: string | null;
  headlineFill: string;
  detailFill: string;
  highlightFill: string;
  noteFill: string;
  dividerStroke: string;
  titleFont: string;
  bodyFont: string;
  // Illustration palette tokens (flat fills & crisp strokes only)
  maroon: string;
  cobalt: string;
  skyBlue: string;
  lavender: string;
  terracotta: string;
  vermilion: string;
  olive: string;
  wood: string;
  espresso: string;
  blush: string;
  cream: string;
  gold: string;
  ink: string;
  paperWhite: string;
}

export const FLYER_PALETTES: Record<ThemeId, FlyerVectorPalette> = {
  'ink-saver': {
    isInkSaver: true,
    pageFill: '#FFFFFF',
    circleFill: '#FFFFFF',
    circleStroke: '#CBD5E1',
    headlineFill: '#111827',
    detailFill: '#1F2937',
    highlightFill: '#111827',
    noteFill: '#4B5563',
    dividerStroke: '#9CA3AF',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    maroon: '#1F2937',
    cobalt: '#FFFFFF',
    skyBlue: '#F3F4F6',
    lavender: '#FFFFFF',
    terracotta: '#F8FAFC',
    vermilion: '#E5E7EB',
    olive: '#F3F4F6',
    wood: '#F8FAFC',
    espresso: '#E5E7EB',
    blush: '#FFFFFF',
    cream: '#FFFFFF',
    gold: '#D1D5DB',
    ink: '#1F2937',
    paperWhite: '#FFFFFF',
  },
  'vintage-market': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    circleFill: '#F5EFE4',
    circleStroke: null,
    headlineFill: '#812E40',
    detailFill: '#3474B4',
    highlightFill: '#812E40',
    noteFill: '#5C4A43',
    dividerStroke: '#C8B9A6',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    maroon: '#7C2F3E',
    cobalt: '#3D7FC2',
    skyBlue: '#A3C0DC',
    lavender: '#C8A9D8',
    terracotta: '#DD864B',
    vermilion: '#D75032',
    olive: '#6E8545',
    wood: '#A2724B',
    espresso: '#6D353A',
    blush: '#EBADB9',
    cream: '#EFE7D6',
    gold: '#E3BA54',
    ink: '#48272D',
    paperWhite: '#FFFFFF',
  },
  'sunny-market': {
    isInkSaver: false,
    pageFill: '#FFFDF8',
    circleFill: '#FBF0D1',
    circleStroke: null,
    headlineFill: '#B84326',
    detailFill: '#1F5B6B',
    highlightFill: '#9B3820',
    noteFill: '#5A4A3B',
    dividerStroke: '#D9C396',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    maroon: '#8F3524',
    cobalt: '#2B6E7D',
    skyBlue: '#8EBBC2',
    lavender: '#E3B06B',
    terracotta: '#D97B38',
    vermilion: '#D95338',
    olive: '#66824B',
    wood: '#A66F42',
    espresso: '#753B2C',
    blush: '#F4C5A6',
    cream: '#F5EBD6',
    gold: '#E8B838',
    ink: '#4A2B1D',
    paperWhite: '#FFFDF8',
  },
  'classic-navy': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    circleFill: '#EDF2F7',
    circleStroke: null,
    headlineFill: '#1B365D',
    detailFill: '#2E5685',
    highlightFill: '#8B6A36',
    noteFill: '#4A5B72',
    dividerStroke: '#BAC8D9',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    maroon: '#1B365D',
    cobalt: '#3D6B99',
    skyBlue: '#9EB6CE',
    lavender: '#B8C4D4',
    terracotta: '#B58E52',
    vermilion: '#9E4B42',
    olive: '#5C7761',
    wood: '#8C6C4F',
    espresso: '#2B4263',
    blush: '#D9CFC1',
    cream: '#F1ECE1',
    gold: '#C9A255',
    ink: '#172A45',
    paperWhite: '#FFFFFF',
  },
};
