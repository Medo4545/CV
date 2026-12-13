export type AppIconTheme = 'light' | 'dark';
export type AppIconShape = 'arch' | 'square-store' | 'aura-arch';

export interface AppIconPreset {
  id: string;
  size: number;
  labelAr: string;
  labelEn: string;
  subAr: string;
  subEn: string;
  recommendedShape: AppIconShape;
  filenamePrefix: string;
}

export const APP_ICON_EXPORT_PRESETS: AppIconPreset[] = [
  {
    id: 'play-512',
    size: 512,
    labelAr: 'Google Play Store',
    labelEn: 'Google Play Store',
    subAr: '512 × 512 PNG عالي الدقة',
    subEn: '512 × 512 High-Res PNG',
    recommendedShape: 'square-store',
    filenamePrefix: 'cv-play-store-icon-512',
  },
  {
    id: 'master-1024',
    size: 1024,
    labelAr: 'النسخة الرئيسية / iOS',
    labelEn: 'Master / iOS Icon',
    subAr: '1024 × 1024 PNG فائقة الوضوح',
    subEn: '1024 × 1024 Ultra PNG',
    recommendedShape: 'square-store',
    filenamePrefix: 'cv-master-icon-1024',
  },
  {
    id: 'pwa-192',
    size: 192,
    labelAr: 'أيقونة PWA / الويب',
    labelEn: 'PWA / Web App Icon',
    subAr: '192 × 192 PNG للمتصفح والـ Manifest',
    subEn: '192 × 192 PNG for Manifest',
    recommendedShape: 'arch',
    filenamePrefix: 'cv-pwa-icon-192',
  },
];

export interface BuildIconSvgOptions {
  theme: AppIconTheme;
  shape: AppIconShape;
  size?: number;
}

/**
 * Generates a 100% self-contained SVG string with explicit hex/rgba stops (no CSS variables)
 * so downloads and offscreen HTML5 Canvas PNG exports match CvBrandMark & AuraArchSvg verbatim.
 */
export function buildAppIconSvg({
  theme,
  shape,
  size = 512,
}: BuildIconSvgOptions): string {
  const isDark = theme === 'dark';

  if (shape === 'aura-arch') {
    const bgFill = isDark ? '#0B0F19' : '#FAFAFA';
    const dotFill = isDark ? '#F8FAFC' : '#1D1D1F';
    return `<svg width="${size}" height="${size}" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="88" height="88" rx="20" fill="${bgFill}"/>
  <path d="M 19 68 C 19 46 28 16 44 16 C 60 16 69 46 69 68 C 69 74 62.6 76.4 57.6 70.8 L 46.8 58.6 C 45.3 56.9 42.7 56.9 41.2 58.6 L 30.4 70.8 C 25.4 76.4 19 74 19 68 Z" stroke="#0075EB" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="44" cy="38.5" r="4.8" fill="${dotFill}"/>
</svg>`;
  }

  const tileStart = isDark ? '#13192B' : '#FFFFFF';
  const tileEnd = isDark ? '#070910' : '#EBFDF6';
  const rimBottom = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(15,23,42,0.14)';
  const cStroke = isDark ? '#F8FAFC' : '#0F172A';
  const vStart = isDark ? '#00E5B0' : '#059669';
  const vEnd = isDark ? '#38BDF8' : '#0284C7';
  const crownDot = isDark ? '#00E5B0' : '#10B981';

  const defs = `<defs>
    <linearGradient id="cvArchSurface" x1="10" y1="4" x2="54" y2="60" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${tileStart}"/>
      <stop offset="100%" stop-color="${tileEnd}"/>
    </linearGradient>
    <linearGradient id="cvArchRim" x1="32" y1="2" x2="32" y2="62" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#10B981" stop-opacity="0.6"/>
      <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${rimBottom}"/>
    </linearGradient>
    <linearGradient id="cvMintStroke" x1="34" y1="22" x2="49" y2="46" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${vStart}"/>
      <stop offset="100%" stop-color="${vEnd}"/>
    </linearGradient>
    <linearGradient id="cvStoreBackdrop" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${isDark ? '#0B0F19' : '#F4F7FB'}"/>
      <stop offset="100%" stop-color="${isDark ? '#111827' : '#DDF9EE'}"/>
    </linearGradient>
    <radialGradient id="cvStoreGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 22) rotate(90) scale(34)">
      <stop offset="0%" stop-color="${isDark ? '#00E5B0' : '#10B981'}" stop-opacity="${isDark ? '0.22' : '0.18'}"/>
      <stop offset="100%" stop-color="${isDark ? '#0B0F19' : '#FFFFFF'}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;

  const cvArchArtwork = `
    <path d="M4 34C4 14.5 16.5 4 32 4C47.5 4 60 14.5 60 34V47C60 54.7 53.7 60 46 60H18C10.3 60 4 54.7 4 47V34Z" fill="url(#cvArchSurface)" stroke="url(#cvArchRim)" stroke-width="1.6"/>
    <path d="M27.4 27.6C25.8 25.9 23.7 25 21.3 25C16.4 25 12.6 29.1 12.6 35.8C12.6 42.5 16.4 46.6 21.3 46.6C23.8 46.6 25.9 45.7 27.5 44" stroke="${cStroke}" stroke-width="4.3" stroke-linecap="round"/>
    <path d="M34.2 25.6L41.8 46L49.4 25.6" stroke="url(#cvMintStroke)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="41.8" cy="17.2" r="2.4" fill="${crownDot}"/>
  `;

  if (shape === 'square-store') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="64" height="64" fill="url(#cvStoreBackdrop)"/>
  <rect width="64" height="64" fill="url(#cvStoreGlow)"/>
  <g transform="translate(7.68 7.68) scale(0.76)">
    ${cvArchArtwork}
  </g>
</svg>`;
  }

  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  ${cvArchArtwork}
</svg>`;
}

/**
 * Renders any generated SVG icon onto an offscreen canvas and triggers a browser PNG download.
 */
export async function downloadSvgAsPng(
  svgString: string,
  size: number,
  filename: string
): Promise<void> {
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Failed to decode SVG icon for PNG export.'));
      image.src = svgUrl;
    });

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('2D Canvas context unavailable');
    }
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(img, 0, 0, size, size);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Canvas failed to serialize PNG blob'));
        },
        'image/png',
        1
      );
    });

    const pngUrl = URL.createObjectURL(pngBlob);
    try {
      const anchor = document.createElement('a');
      anchor.href = pngUrl;
      anchor.download = filename.endsWith('.png') ? filename : `${filename}.png`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } finally {
      URL.revokeObjectURL(pngUrl);
    }
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}

export function downloadSvgFile(svgString: string, filename: string): void {
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  try {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename.endsWith('.svg') ? filename : `${filename}.svg`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  } finally {
    URL.revokeObjectURL(url);
  }
}
