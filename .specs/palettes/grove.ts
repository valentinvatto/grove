import type { Palette } from './theme';

// The default palette. Dark only. Contrast is measured: every text pair is 4.5:1 or better on
// canvas, surface and raised (ink-disabled excepted); edgeStrong is 3.7:1 on surface.
export const grove: Palette = {
  id: 'grove',
  name: 'Grove',
  colors: {
    canvas: '#0E100C',
    surface: '#171A14',
    raised: '#1F2319',
    edge: '#2A2E22',
    edgeStrong: '#70765F',

    ink: '#F3F0E5',
    inkSoft: '#C9C7B8',
    inkMuted: '#A3A695',
    inkDisabled: '#7A7E6C',

    primary: '#008000',
    primaryHover: '#008A00',
    primaryPressed: '#006B00',
    onPrimary: '#FFFFFF',
    primaryText: '#4CC24C',

    danger: '#FF8A6B',
    warning: '#F6C453',
    success: '#6FE3A5',
    info: '#7CC4FF',
    onStatus: '#12140B',

    focusRing: '#F3F0E5',
    scrim: 'rgba(6, 7, 5, 0.72)',
    shadow: 'rgba(0, 0, 0, 0.55)',
  },
};
