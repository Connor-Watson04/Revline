export const colors = {
    // Surfaces
    background: '#0E0E0F',
    surface: '#1C1C1E',
    surfaceRaised: '#2A2A2D',
    border: '#2E2E31',
    borderStrong: '#5E5E63',

    // Components
    text: '#FFFFFF',
    textMuted: '#A1A1A6',
    input:'#89898a',

    // Brand
    accent: '#C6FF3D',
    onAccent: '#0E0E0F',

    // Status & Overlay
    danger: '#FF6B5B',
    overlay: 'rgba(0,0,0,0.6)',
} as const;

export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
} as const;

export const radius = {
    xs: 8,
    sm: 12,
    md: 16,
    full: 999,
} as const;

export const fontSize = {
    heading: 34,
    wordmark: 28,
    title: 22,
    body: 18,
    caption: 16,
    label: 12,
} as const;

export const fontWeight = {
    regular: '400',
    semibold: '600',
    bold: '700',
    heavy: '800',
} as const;
