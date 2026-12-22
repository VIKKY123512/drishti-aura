export interface RitualThemeConfig {
  id: string;
  slug: string;
  name: string;
  description: string;
  primaryHex: string;
  accentHex: string;
  bgGradient: string;
  particleHex: string;
  isActive: boolean;
}

export const DEFAULT_RITUAL_THEMES: RitualThemeConfig[] = [
  {
    id: 'theme_celestial',
    slug: 'celestial-midnight',
    name: 'Celestial Midnight',
    description: 'Deep midnight indigo, royal violet rings, and warm starlight gold.',
    primaryHex: '#0b1026',
    accentHex: '#eab308',
    bgGradient: 'linear-gradient(135deg, #060918 0%, #1e1b4b 55%, #0f172a 100%)',
    particleHex: '#fbbf24',
    isActive: true,
  },
  {
    id: 'theme_saffron',
    slug: 'temple-saffron',
    name: 'Temple Saffron & Lamp',
    description: 'Sacred twilight bronze with glowing saffron and earthen diya highlights.',
    primaryHex: '#1f100a',
    accentHex: '#f97316',
    bgGradient: 'linear-gradient(135deg, #1a0c07 0%, #431407 50%, #1c1917 100%)',
    particleHex: '#fb923c',
    isActive: true,
  },
  {
    id: 'theme_lotus',
    slug: 'lotus-amethyst',
    name: 'Lotus Amethyst',
    description: 'Calm royal purple aura with soft rose-gold ornamental mandalas.',
    primaryHex: '#170a2b',
    accentHex: '#a855f7',
    bgGradient: 'linear-gradient(135deg, #0f0720 0%, #3b0764 55%, #1e1b4b 100%)',
    particleHex: '#e879f9',
    isActive: true,
  },
  {
    id: 'theme_emerald',
    slug: 'sacred-emerald',
    name: 'Sacred Peacock Dusk',
    description: 'Peacock teal and deep sapphire accented with antique temple gold.',
    primaryHex: '#051a1c',
    accentHex: '#14b8a6',
    bgGradient: 'linear-gradient(135deg, #041517 0%, #115e59 50%, #0f172a 100%)',
    particleHex: '#5eead4',
    isActive: true,
  },
];

export function getRitualThemeById(id?: string | null): RitualThemeConfig {
  return (
    DEFAULT_RITUAL_THEMES.find((t) => t.id === id || t.slug === id) ??
    DEFAULT_RITUAL_THEMES[0]
  );
}
