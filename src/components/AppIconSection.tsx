import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Code2,
  Download,
  Moon,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Sun,
} from 'lucide-react';
import type { BrandConfig, Language } from '../types/handoff';
import {
  APP_ICON_EXPORT_PRESETS,
  buildAppIconSvg,
  downloadSvgAsPng,
  downloadSvgFile,
  type AppIconShape,
  type AppIconTheme,
} from '../utils/appIconExporter';
import { resolveBrandTokens } from '../utils/promptBuilder';
import {
  ArchDivider,
  AuraArchSvg,
  BuiltWithAuraCredit,
  CelebrationBurst,
  CvBrandMark,
} from './CvBrandMark';
import { SpotlightCard } from './SpotlightCard';

interface AppIconSectionProps {
  lang: Language;
  brandConfig: BrandConfig;
}

export const AppIconSection: React.FC<AppIconSectionProps> = ({
  lang,
  brandConfig,
}) => {
  const isAr = lang === 'ar';
  const resolvedBrand = resolveBrandTokens(brandConfig);

  const [iconTheme, setIconTheme] = useState<AppIconTheme>('light');
  const [iconShape, setIconShape] = useState<'arch' | 'square-store'>('square-store');
  const [launcherMask, setLauncherMask] = useState<'squircle' | 'circle'>('squircle');
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const triggerToast = (id: string) => {
    setDownloadedId(id);
    setTimeout(() => {
      setDownloadedId((current) => (current === id ? null : current));
    }, 2000);
  };

  const handleDownloadPng = async (
    id: string,
    shape: AppIconShape,
    theme: AppIconTheme,
    size: number,
    filename: string
  ) => {
    setBusyId(id);
    try {
      const svg = buildAppIconSvg({ theme, shape, size });
      await downloadSvgAsPng(svg, size, `${filename}-${theme}.png`);
      triggerToast(id);
    } catch {
      // Fallback: if browser canvas blocks or fails, offer clean SVG download
      const svg = buildAppIconSvg({ theme, shape, size });
      downloadSvgFile(svg, `${filename}-${theme}.svg`);
      triggerToast(id);
    } finally {
      setBusyId(null);
    }
  };

  const handleDownloadSvg = (
    id: string,
    shape: AppIconShape,
    theme: AppIconTheme,
    filename: string
  ) => {
    const svg = buildAppIconSvg({ theme, shape, size: 512 });
    downloadSvgFile(svg, `${filename}-${theme}.svg`);
    triggerToast(id);
  };

  const isDarkTile = iconTheme === 'dark';

  return (
    <div className="space-y-8">
      {/* Main Hero Showcase & Export Controls */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.02}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Icon Stage */}
          <div className="lg:col-span-5 flex flex-col items-center gap-5">
            <div
              className={`relative w-full max-w-[300px] aspect-square rounded-[34px] border flex items-center justify-center p-8 overflow-hidden transition-colors duration-300 ${
                isDarkTile
                  ? 'bg-[#070B14] border-white/[0.1] shadow-[0_24px_60px_-20px_rgba(0,229,176,0.22)]'
                  : 'bg-[#F6FBF9] border-slate-900/[0.08] shadow-[0_24px_60px_-20px_rgba(16,185,129,0.2)]'
              }`}
            >
              {/* Soft radial aura */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 pointer-events-none ${
                  isDarkTile
                    ? 'bg-[radial-gradient(circle_at_50%_38%,rgba(0,229,176,0.22),transparent_68%)]'
                    : 'bg-[radial-gradient(circle_at_50%_38%,rgba(16,185,129,0.18),transparent_68%)]'
                }`}
              />

              {/* Subtle grid */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 pointer-events-none opacity-35 ${
                  isDarkTile
                    ? 'bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)]'
                    : 'bg-[radial-gradient(rgba(15,23,42,0.12)_1px,transparent_1px)]'
                } [background-size:18px_18px]`}
              />

              {/* Actual Render of Selected Variant */}
              <motion.div
                key={`${iconTheme}-${iconShape}`}
                initial={{ scale: 0.94, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex items-center justify-center"
              >
                {iconShape === 'square-store' ? (
                  <div
                    className={`w-44 h-44 rounded-[36px] p-4 flex items-center justify-center border transition-all ${
                      isDarkTile
                        ? 'bg-gradient-to-br from-[#0E1525] to-[#090D18] border-white/[0.12] shadow-2xl shadow-black/60'
                        : 'bg-gradient-to-br from-white to-[#DDF9EE] border-emerald-600/15 shadow-2xl shadow-emerald-900/15'
                    }`}
                  >
                    <CvBrandMark size={124} forceDark={isDarkTile} />
                  </div>
                ) : (
                  <div className="drop-shadow-[0_20px_36px_rgba(16,185,129,0.22)]">
                    <CvBrandMark size={160} forceDark={isDarkTile} />
                  </div>
                )}
              </motion.div>
            </div>

            {/* Dual Theme Mini Strip */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIconTheme('light')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-2xl border text-xs font-semibold transition-all ${
                  iconTheme === 'light'
                    ? 'bg-white dark:bg-white/10 border-emerald-500 text-slate-900 dark:text-white shadow-sm'
                    : 'bg-slate-900/[0.03] dark:bg-white/[0.03] border-slate-900/[0.08] dark:border-white/[0.08] text-slate-500 dark:text-slate-400'
                }`}
              >
                <CvBrandMark size={24} forceDark={false} />
                <span>{isAr ? 'النسخة المشرقة' : 'Light Studio'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIconTheme('dark')}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-2xl border text-xs font-semibold transition-all ${
                  iconTheme === 'dark'
                    ? 'bg-slate-900 text-white border-[#00E5B0] shadow-sm'
                    : 'bg-slate-900/[0.03] dark:bg-white/[0.03] border-slate-900/[0.08] dark:border-white/[0.08] text-slate-500 dark:text-slate-400'
                }`}
              >
                <CvBrandMark size={24} forceDark={true} />
                <span>{isAr ? 'النسخة الداكنة' : 'Obsidian Dark'}</span>
              </button>
            </div>
          </div>

          {/* Controls + Export Matrix */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-[#00E5B0]">
                <Sparkles className="w-4 h-4" />
                <span>
                  {isAr
                    ? `الأيقونة الرسمية لتطبيق ${resolvedBrand.appName}`
                    : `Official ${resolvedBrand.appName} App Icon Kit`}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {isAr
                  ? 'قوس CV المعماري جاهز للموبايل والمتاجر'
                  : 'CV Arch Emblem · Store & Mobile Launcher Ready'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isAr
                  ? 'هذه هي الأيقونة المصممة للتطبيق: حرف C باللون الحبري وحرف V بتدرج النعناع والأزرق السماوي مع نقطة التاج داخل قوس AURA. يمكنك معاينتها هنا وتنزيلها فوراً بمقاسات Google Play و iOS و PWA بدون أي خطوات إضافية.'
                  : 'Designed with high-contrast C ink stroke, Mint-to-Sky V gradient, and crown spark seated inside the signature Aura Arch tile. Download crisp PNG or SVG files directly for Google Play, iOS, and PWA.'}
              </p>
            </div>

            {/* Theme + Shape Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-1.5 rounded-2xl bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/[0.07] grid grid-cols-2 gap-1">
                <button
                  type="button"
                  onClick={() => setIconTheme('light')}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                    iconTheme === 'light'
                      ? 'bg-white dark:bg-white/15 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>{isAr ? 'مشرق (Light)' : 'Light'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIconTheme('dark')}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                    iconTheme === 'dark'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{isAr ? 'داكن (Dark)' : 'Dark'}</span>
                </button>
              </div>

              <div className="p-1.5 rounded-2xl bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/[0.07] grid grid-cols-2 gap-1">
                <button
                  type="button"
                  onClick={() => setIconShape('square-store')}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                    iconShape === 'square-store'
                      ? 'bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>{isAr ? 'خلفية كاملة للمتجر' : 'Store Square'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIconShape('arch')}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                    iconShape === 'arch'
                      ? 'bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isAr ? 'قوس شفاف (PNG)' : 'Transparent Arch'}</span>
                </button>
              </div>
            </div>

            {/* Instant Download Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {APP_ICON_EXPORT_PRESETS.map((preset) => {
                const done = downloadedId === preset.id;
                const busy = busyId === preset.id;
                return (
                  <motion.button
                    key={preset.id}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    disabled={busy}
                    onClick={() =>
                      handleDownloadPng(
                        preset.id,
                        iconShape,
                        iconTheme,
                        preset.size,
                        `${preset.filenamePrefix}-${iconShape}`
                      )
                    }
                    className="relative min-h-[62px] px-4 py-3 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.04] hover:bg-emerald-600/[0.08] dark:hover:bg-[#00E5B0]/[0.09] border border-slate-900/[0.08] dark:border-white/[0.09] flex items-center justify-between gap-3 text-start transition-colors"
                  >
                    <CelebrationBurst active={done} />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {isAr ? preset.labelAr : preset.labelEn}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                        {isAr ? preset.subAr : preset.subEn}
                      </div>
                    </div>
                    <span className="w-9 h-9 rounded-xl bg-emerald-600/12 dark:bg-[#00E5B0]/15 text-emerald-700 dark:text-[#00E5B0] inline-flex items-center justify-center shrink-0">
                      {done ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Download className="w-4 h-4" />
                      )}
                    </span>
                  </motion.button>
                );
              })}

              {/* SVG Vector Download */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  handleDownloadSvg(
                    'svg-vector',
                    iconShape,
                    iconTheme,
                    `cv-app-icon-${iconShape}`
                  )
                }
                className="relative min-h-[62px] px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-[#00E5B0] dark:to-[#10B981] text-white dark:text-[#06070B] shadow-md shadow-emerald-600/15 flex items-center justify-between gap-3 text-start transition-opacity hover:opacity-95"
              >
                <CelebrationBurst active={downloadedId === 'svg-vector'} />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold truncate">
                    {isAr ? 'ملف فيكتور أصلي (SVG)' : 'Vector Source (SVG)'}
                  </div>
                  <div className="text-[11px] opacity-85 mt-0.5 truncate">
                    {isAr
                      ? 'للمصممين ومبرمجي أندرويد مباشرة'
                      : 'Infinite crisp scale for code & Android Studio'}
                  </div>
                </div>
                <span className="w-9 h-9 rounded-xl bg-white/20 dark:bg-black/15 inline-flex items-center justify-center shrink-0">
                  {downloadedId === 'svg-vector' ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Code2 className="w-4 h-4" />
                  )}
                </span>
              </motion.button>
            </div>
          </div>
        </div>
      </SpotlightCard>

      <ArchDivider />

      {/* Live Context Previews: Phone Home Screen + Google Play Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 1. Phone Launcher Mock */}
        <SpotlightCard as="section" className="lg:col-span-6 p-6 space-y-5" delay={0.08}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 arch-frame bg-emerald-600/12 dark:bg-[#00E5B0]/15 text-emerald-700 dark:text-[#00E5B0] inline-flex items-center justify-center">
                <Smartphone className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {isAr ? 'شكل الأيقونة على شاشة الموبايل' : 'On Phone Home Screen'}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr
                    ? 'معاينة شكل الأيقونة وسط تطبيقات الموبايل على أندرويد و iPhone'
                    : 'Live Adaptive Icon preview inside Android & iOS launcher grid'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.04]">
              <button
                type="button"
                onClick={() => setLauncherMask('squircle')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors ${
                  launcherMask === 'squircle'
                    ? 'bg-white dark:bg-white/15 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {isAr ? 'مربع دائري' : 'Squircle'}
              </button>
              <button
                type="button"
                onClick={() => setLauncherMask('circle')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-colors ${
                  launcherMask === 'circle'
                    ? 'bg-white dark:bg-white/15 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {isAr ? 'دائري (Pixel)' : 'Circle'}
              </button>
            </div>
          </div>

          {/* Realistic wallpaper launcher row */}
          <div className="rounded-[28px] p-6 bg-gradient-to-br from-slate-900 via-[#0F1D2E] to-[#0B2C28] border border-white/[0.08] shadow-xl">
            <div className="grid grid-cols-4 gap-4 items-start justify-items-center">
              {/* Neighbor generic utility icon 1 */}
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-14 h-14 ${
                    launcherMask === 'circle' ? 'rounded-full' : 'rounded-2xl'
                  } bg-slate-800/80 border border-white/10 flex items-center justify-center text-slate-400 text-xs font-bold`}
                >
                  Mail
                </div>
                <span className="text-[10px] text-slate-300/80">Mail</span>
              </div>

              {/* HERO CV APP ICON */}
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-14 h-14 ${
                    launcherMask === 'circle' ? 'rounded-full' : 'rounded-2xl'
                  } p-1.5 flex items-center justify-center shadow-lg shadow-[#00E5B0]/30 ring-2 ring-[#00E5B0]/60 ${
                    isDarkTile
                      ? 'bg-gradient-to-br from-[#0F172A] to-[#070B14]'
                      : 'bg-gradient-to-br from-white to-[#DDF9EE]'
                  }`}
                >
                  <CvBrandMark size={42} forceDark={isDarkTile} />
                </div>
                <span className="text-[11px] font-bold text-[#00E5B0]">
                  {resolvedBrand.appName}
                </span>
              </div>

              {/* Neighbor icon 2 */}
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-14 h-14 ${
                    launcherMask === 'circle' ? 'rounded-full' : 'rounded-2xl'
                  } bg-slate-800/80 border border-white/10 flex items-center justify-center text-slate-400 text-xs font-bold`}
                >
                  Docs
                </div>
                <span className="text-[10px] text-slate-300/80">Docs</span>
              </div>

              {/* Neighbor icon 3 */}
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-14 h-14 ${
                    launcherMask === 'circle' ? 'rounded-full' : 'rounded-2xl'
                  } bg-slate-800/80 border border-white/10 flex items-center justify-center text-slate-400 text-xs font-bold`}
                >
                  Calendar
                </div>
                <span className="text-[10px] text-slate-300/80">Calendar</span>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* 2. Google Play Store Listing Card Preview */}
        <SpotlightCard as="section" className="lg:col-span-6 p-6 space-y-5" delay={0.12}>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 arch-frame bg-sky-500/12 text-sky-700 dark:text-sky-300 inline-flex items-center justify-center">
              <Store className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {isAr ? 'معاينة صفحة متجر Google Play' : 'Google Play Store Listing Preview'}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'كيف سيظهر شعار التطبيق أمام الطالب لحظة فحص الـ QR'
                  : 'How students see the app header after scanning the Smart QR'}
              </p>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-white dark:bg-[#0D1322] border border-slate-900/[0.08] dark:border-white/[0.08] space-y-4 shadow-sm">
            <div className="flex items-center gap-4">
              <div
                className={`w-16 h-16 rounded-2xl p-2 flex items-center justify-center border shrink-0 shadow-md ${
                  isDarkTile
                    ? 'bg-gradient-to-br from-[#0F172A] to-[#070B14] border-white/10'
                    : 'bg-gradient-to-br from-white to-[#DDF9EE] border-emerald-600/15'
                }`}
              >
                <CvBrandMark size={48} forceDark={isDarkTile} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="font-display text-base font-extrabold text-slate-900 dark:text-white truncate">
                  {resolvedBrand.appName} — {resolvedBrand.sloganEn}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-[#00E5B0] mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{resolvedBrand.companyName} · Egypt Universities</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr ? 'مجاني بالكامل · طلاب وخريجو مصر' : '100% Free · Verified Egyptian Students'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="inline-flex items-center justify-center flex-1 min-h-[40px] rounded-xl bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] text-xs font-extrabold">
                {isAr ? 'تثبيت (Install)' : 'Install'}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                512×512 PNG
              </span>
            </div>
          </div>
        </SpotlightCard>
      </div>

      {/* Parent AURA Arch Emblem Section */}
      <SpotlightCard as="section" className="p-6" delay={0.16}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-[#FAFAFA] border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
              <AuraArchSvg className="w-14 h-14" animated={false} />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#0075EB]">
                {isAr
                  ? `الشعار الهندسي للشركة الأم (${resolvedBrand.companyName})`
                  : `Parent Company Arch Mark (${resolvedBrand.companyName})`}
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr
                  ? 'قوس AURA المخصص لشاشة البداية (3.5s) والفوتر فقط'
                  : 'AURA Arch · Cold-Launch Reveal & Quiet Footer Only'}
              </h3>
              <div className="pt-1">
                <BuiltWithAuraCredit companyName={resolvedBrand.companyName} size="footer" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleDownloadPng(
                  'aura-png-512',
                  'aura-arch',
                  iconTheme,
                  512,
                  'aura-arch-emblem-512'
                )
              }
              className="relative min-h-[42px] px-4 rounded-xl border border-slate-900/[0.1] dark:border-white/[0.12] hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.06] text-xs font-bold text-slate-800 dark:text-slate-100 inline-flex items-center gap-2 transition-colors"
            >
              <CelebrationBurst active={downloadedId === 'aura-png-512'} />
              {downloadedId === 'aura-png-512' ? (
                <Check className="w-4 h-4 text-emerald-600 dark:text-[#00E5B0]" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{isAr ? 'تنزيل PNG 512×512' : 'PNG 512×512'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                handleDownloadSvg(
                  'aura-svg',
                  'aura-arch',
                  iconTheme,
                  'aura-arch-emblem'
                )
              }
              className="relative min-h-[42px] px-4 rounded-xl bg-[#0075EB] text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
            >
              <CelebrationBurst active={downloadedId === 'aura-svg'} />
              {downloadedId === 'aura-svg' ? (
                <Check className="w-4 h-4" />
              ) : (
                <Code2 className="w-4 h-4" />
              )}
              <span>{isAr ? 'تنزيل SVG' : 'Download SVG'}</span>
            </button>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
};
