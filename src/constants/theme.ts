export const colors = {
    // Surfaces
    background: '#0E0E0F',
    surface: '#1C1C1E',
    surfaceRaised: '#2A2A2D',
    border: '#2E2E31',

    // Text
    text: '#FFFFFF',
    textMuted: '#A1A1A6',

    // Brand
    accent: '#C6FF3D',
    onAccent: '#0E0E0F',

    // Status & Overlay
    danger: '#FF6B5B',
    overlay: 'rgba(0,0,0,0.6)',
} as const;

export const spacing = {
    '2xs': '4',
    'xs': '8',
    'sm': '12',
    'md': '16',
    'lg': '24',
    'xl': '32',
} as const;

export const radius = {
    'xs': '8',
    'sm': '12',
    'md': '16',
    'full': '999',
} as const;

export const fontSize = {
    wordmark: 28,
    title: 17,
    body: 15,
    caption: 13,
    label: 12,
} as const;

export const fontWeight = {
    wordmark: 800,
    title: 600,
    body: 400,
    label: 600,
} as const;

