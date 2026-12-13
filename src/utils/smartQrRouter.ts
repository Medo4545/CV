export type DevicePlatform = 'android' | 'ios' | 'desktop';

export interface SmartQrRouteInput {
  userAgent: string;
  domain: string;
  playStorePackageId?: string;
  apkFallbackUrl?: string;
}

export interface SmartQrRouteResolution {
  platform: DevicePlatform;
  primaryUrl: string;
  storeIntentUrl?: string;
  labelAr: string;
  labelEn: string;
}

export function normalizeAppDomain(domain: string): string {
  const cleaned = domain
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '');
  return cleaned || 'cv-aura.pages.dev';
}

export function buildSmartQrEntryUrl(domain: string): string {
  return `https://${normalizeAppDomain(domain)}/go`;
}

export function detectDevicePlatform(userAgent: string): DevicePlatform {
  const ua = userAgent.toLowerCase();
  if (ua.includes('android')) {
    return 'android';
  }
  if (
    ua.includes('iphone') ||
    ua.includes('ipad') ||
    ua.includes('ipod') ||
    (ua.includes('macintosh') && ua.includes('mobile'))
  ) {
    return 'ios';
  }
  return 'desktop';
}

export function resolveSmartQrTarget(
  input: SmartQrRouteInput
): SmartQrRouteResolution {
  const host = normalizeAppDomain(input.domain);
  const pkg = (input.playStorePackageId || 'com.aura.cv').trim() || 'com.aura.cv';
  const platform = detectDevicePlatform(input.userAgent);

  if (platform === 'android') {
    const playHttps = `https://play.google.com/store/apps/details?id=${encodeURIComponent(pkg)}`;
    return {
      platform,
      primaryUrl: input.apkFallbackUrl?.trim() ? input.apkFallbackUrl.trim() : playHttps,
      storeIntentUrl: `market://details?id=${encodeURIComponent(pkg)}`,
      labelAr: 'يوجّه فوراً إلى صفحة تطبيق CV على Google Play (أو رابط التحميل المباشر)',
      labelEn: 'Redirects immediately to CV on Google Play Store (with APK fallback)',
    };
  }

  if (platform === 'ios') {
    return {
      platform,
      primaryUrl: `https://${host}/app?source=qr_ios`,
      labelAr: 'يفتح تطبيق CV (نسخة iOS PWA التفاعلية) فوراً داخل Safari بدون متجر',
      labelEn: 'Launches the CV iOS PWA app directly in Safari without App Store friction',
    };
  }

  return {
    platform,
    primaryUrl: `https://${host}/?source=qr_desktop`,
    labelAr: 'يفتح صفحة الهبوط الرسمية مع أزرار تنزيل Android وفتح نسخة iOS',
    labelEn: 'Opens the official CV landing page with Android Google Play & iOS PWA options',
  };
}
