import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Play, RotateCcw } from 'lucide-react';
import { DEFAULT_BRAND_CONFIG, HANDOFF_TRACKS } from '../data/handoffData';
import type { BrandConfig, Language } from '../types/handoff';
import { buildSharedBrandJson, renderTrackPrompt } from '../utils/promptBuilder';
import {
  ArchDivider,
  AuraArchSvg,
  CelebrationBurst,
  CvBrandMark,
} from './CvBrandMark';
import { SpotlightCard } from './SpotlightCard';

interface BrandMergeSectionProps {
  lang: Language;
  brandConfig: BrandConfig;
  onChangeBrandConfig: (next: BrandConfig) => void;
  onReplaySplash: () => void;
}

export const BrandMergeSection: React.FC<BrandMergeSectionProps> = ({
  lang,
  brandConfig,
  onChangeBrandConfig,
  onReplaySplash,
}) => {
  const isAr = lang === 'ar';
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedMergePrompt, setCopiedMergePrompt] = useState(false);
  const [failedAssets, setFailedAssets] = useState<Record<string, boolean>>({});

  const track1 =
    HANDOFF_TRACKS.find((t) => t.code === 'E1') ?? HANDOFF_TRACKS[0];
  const brandJsonText = buildSharedBrandJson(brandConfig);
  const mergePromptText = renderTrackPrompt(track1, brandConfig);

  const updateField = <K extends keyof BrandConfig>(
    field: K,
    value: BrandConfig[K]
  ) => {
    onChangeBrandConfig({ ...brandConfig, [field]: value });
  };

  const handleCopy = async (kind: 'json' | 'prompt', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // ignore clipboard errors
    }
    if (kind === 'json') {
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } else {
      setCopiedMergePrompt(true);
      setTimeout(() => setCopiedMergePrompt(false), 2000);
    }
  };

  const markAssetFailed = (key: string) => {
    setFailedAssets((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="space-y-8">
      {/* Parent Architecture Explanation */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.02}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="text-xs font-semibold text-emerald-700 dark:text-[#00E5B0]">
              {isAr
                ? 'نظام الهوية الموحد (موتيف قوس AURA)'
                : 'Signature Aura Arch Identity System'}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isAr
                ? 'تطبيق CV (strengthen your cv) · قوس AURA في المقدمة والأسفل فقط'
                : 'CV ("strengthen your cv") · Aura Arch Reveal & Quiet Footer Credit'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isAr
                ? 'تبدأ الشاشة بخلفية فاتحة نظيفة مع رسم متدرج لقوس AURA الأزرق ثم كلمة built with AURA، وبعدها ينفتح القوس بانتقال سينمائي إلى عالم CV المشرق بألوانه الفاتحة ولمساته النعناعية.'
                : 'Cold launch begins minimal on #FAFAFA as the Aura Arch draws itself in #0075EB before expanding cleanly through an Arch mask into CV’s bright mint-pearl interface.'}
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onReplaySplash}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold rounded-2xl arch-frame bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] shadow-lg shadow-emerald-600/20 dark:shadow-[#00E5B0]/20 transition-all whitespace-nowrap shrink-0"
          >
            <Play className="w-4 h-4" />
            <span>
              {isAr ? 'معاينة المقدمة السينمائية (3.5s)' : 'Replay 3.5s Intro'}
            </span>
          </motion.button>
        </div>
      </SpotlightCard>

      {/* Official Brand Assets Kit */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.08}>
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              {isAr ? 'أصول الهوية المعتمدة (AURA & CV)' : 'Approved Brand Assets (AURA & CV)'}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {isAr
                ? 'كل أصل مخصص لمكانه الدقيق داخل تطبيق الموبايل والموقع والإيميلات.'
                : 'Each brand asset is mapped to its exact placement across Mobile, Web, and Emails.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. CV Arch Icon */}
            <div className="p-4 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.06] flex flex-col justify-between gap-4">
              <div className="h-24 flex items-center justify-center">
                <CvBrandMark size={64} />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'أيقونة تطبيق CV' : 'CV Arch Emblem'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr ? 'الشريط الجانبي · المتاجر · PWA' : 'App Rail · Launcher · PWA'}
                </div>
              </div>
            </div>

            {/* 2. AURA Arch Self-Draw SVG */}
            <div className="p-4 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.06] flex flex-col justify-between gap-4">
              <div className="h-24 rounded-xl bg-[#FAFAFA] flex items-center justify-center overflow-hidden border border-slate-200/70">
                <AuraArchSvg className="w-16 h-16" animated={false} />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'قوس AURA المرسوم (#0075EB)' : 'Aura Inline Arch SVG'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr ? 'مقدمة البداية 3.5 ثانية' : '3.5s Cold-Launch Reveal'}
                </div>
              </div>
            </div>

            {/* 3. AURA Wordmark */}
            <div className="p-4 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.06] flex flex-col justify-between gap-4">
              <div className="h-24 rounded-xl bg-[#FAFAFA] flex items-center justify-center px-4 border border-slate-200/70">
                {!failedAssets.lockup ? (
                  <img
                    src="/assets/aistudio/aura-logo-and-name-horizontal-ribbon-4x_9366eefc.png"
                    alt="AURA horizontal lockup"
                    referrerPolicy="no-referrer"
                    onError={() => markAssetFailed('lockup')}
                    className="max-h-12 w-auto object-contain"
                  />
                ) : (
                  <span className="font-bold text-lg text-[#1D1D1F]">AURA</span>
                )}
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'شعار واسم AURA' : 'AURA Company Lockup'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr ? 'المستندات القانونية والإطلاق' : 'Legal & Launch Screens'}
                </div>
              </div>
            </div>

            {/* 4. Built with AURA Footer Credit */}
            <div className="p-4 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.06] flex flex-col justify-between gap-4">
              <div className="h-24 rounded-xl bg-[#FAFAFA] flex items-center justify-center px-4 border border-slate-200/70">
                {!failedAssets.credit ? (
                  <img
                    src="/assets/aistudio/aura-slogan-only-ribbon-4x_75d69ce8.png"
                    alt="built with AURA"
                    referrerPolicy="no-referrer"
                    onError={() => markAssetFailed('credit')}
                    className="max-h-8 w-auto object-contain"
                  />
                ) : (
                  <span className="text-xs text-[#515154]">built with AURA</span>
                )}
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {isAr ? 'كريديت الفوتر الصغير' : 'Quiet Footer Credit'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {isAr ? 'أسفل الإعدادات والفوتر فقط' : 'Bottom Footer & Settings Only'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>

      <ArchDivider />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live Brand Config Form */}
        <SpotlightCard as="section" className="lg:col-span-6 p-6" delay={0.12}>
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isAr
                  ? 'بيانات الهوية والتصميم (تُحدّث كل البرومبتات فوراً)'
                  : 'Brand & Design Inputs (Live Sync)'}
              </h3>
              <button
                type="button"
                onClick={() => onChangeBrandConfig(DEFAULT_BRAND_CONFIG)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline dark:text-[#00E5B0]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'استعادة CV · AURA' : 'Restore CV · AURA'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="brand-app-name"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {isAr ? 'اسم التطبيق / البرنامج' : 'App Name'}
                </label>
                <input
                  id="brand-app-name"
                  type="text"
                  dir="ltr"
                  value={brandConfig.appName}
                  onChange={(e) => updateField('appName', e.target.value)}
                  placeholder="CV"
                  className="w-full px-3.5 py-2 text-sm bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="brand-company-name"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {isAr ? 'اسم الشركة الأم' : 'Parent Company'}
                </label>
                <input
                  id="brand-company-name"
                  type="text"
                  dir="ltr"
                  value={brandConfig.companyName}
                  onChange={(e) => updateField('companyName', e.target.value)}
                  placeholder="AURA"
                  className="w-full px-3.5 py-2 text-sm bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="brand-slogan-en"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {isAr ? 'السلوجان (إنجليزي)' : 'Slogan (English)'}
                </label>
                <input
                  id="brand-slogan-en"
                  type="text"
                  dir="ltr"
                  value={brandConfig.sloganEn}
                  onChange={(e) => updateField('sloganEn', e.target.value)}
                  placeholder="strengthen your cv"
                  className="w-full px-3.5 py-2 text-sm bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="brand-slogan-ar"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {isAr ? 'السلوجان (عربي)' : 'Slogan (Arabic)'}
                </label>
                <input
                  id="brand-slogan-ar"
                  type="text"
                  value={brandConfig.sloganAr}
                  onChange={(e) => updateField('sloganAr', e.target.value)}
                  placeholder="قوّي سيرتك الذاتية"
                  className="w-full px-3.5 py-2 text-sm bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="brand-primary-color"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {isAr ? 'اللون الأساسي (Primary)' : 'Primary Color'}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="brand-primary-color"
                    type="color"
                    value={brandConfig.primaryColor}
                    onChange={(e) => updateField('primaryColor', e.target.value)}
                    className="h-9 w-12 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-transparent cursor-pointer"
                  />
                  <input
                    type="text"
                    aria-label={isAr ? 'كود اللون الأساسي' : 'Primary color hex'}
                    value={brandConfig.primaryColor}
                    onChange={(e) => updateField('primaryColor', e.target.value)}
                    dir="ltr"
                    className="flex-1 px-3 py-2 text-sm font-mono bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="brand-accent-color"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {isAr ? 'اللون الثانوي (Accent)' : 'Accent Color'}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="brand-accent-color"
                    type="color"
                    value={brandConfig.accentColor}
                    onChange={(e) => updateField('accentColor', e.target.value)}
                    className="h-9 w-12 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-transparent cursor-pointer"
                  />
                  <input
                    type="text"
                    aria-label={isAr ? 'كود اللون الثانوي' : 'Accent color hex'}
                    value={brandConfig.accentColor}
                    onChange={(e) => updateField('accentColor', e.target.value)}
                    dir="ltr"
                    className="flex-1 px-3 py-2 text-sm font-mono bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="brand-domain"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {isAr ? 'الدومين المجاني' : 'Free Domain'}
                </label>
                <input
                  id="brand-domain"
                  type="text"
                  dir="ltr"
                  value={brandConfig.domain}
                  onChange={(e) => updateField('domain', e.target.value)}
                  className="w-full px-3.5 py-2 text-sm font-mono bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="brand-support-email"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {isAr ? 'بريد الدعم / الإرسال' : 'Support / Sender Email'}
                </label>
                <input
                  id="brand-support-email"
                  type="email"
                  dir="ltr"
                  value={brandConfig.supportEmail}
                  onChange={(e) => updateField('supportEmail', e.target.value)}
                  className="w-full px-3.5 py-2 text-sm font-mono bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="brand-design-notes"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {isAr
                  ? 'توجيهات التصميم والأنيميشن (تُحقن في برومبت T9)'
                  : 'Design & Motion Direction (Injected into Track 9)'}
              </label>
              <textarea
                id="brand-design-notes"
                rows={3}
                value={brandConfig.designNotes}
                onChange={(e) => updateField('designNotes', e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
              />
            </div>
          </div>
        </SpotlightCard>

        {/* Live Output */}
        <section className="lg:col-span-6 space-y-6">
          <SpotlightCard className="p-6" delay={0.14}>
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                  shared/brand_config.json
                </h3>
                <button
                  type="button"
                  onClick={() => handleCopy('json', brandJsonText)}
                  className="relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-slate-900/[0.1] dark:border-white/[0.1] hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.06] text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <CelebrationBurst active={copiedJson} />
                  {copiedJson ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-[#00E5B0]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedJson
                      ? isAr
                        ? 'تم النسخ'
                        : 'Copied'
                      : isAr
                        ? 'نسخ JSON'
                        : 'Copy JSON'}
                  </span>
                </button>
              </div>
              <pre
                dir="ltr"
                className="p-4 rounded-2xl bg-slate-50/90 dark:bg-[#0B101D] text-slate-800 dark:text-slate-100 text-xs overflow-x-auto leading-relaxed border border-slate-200/80 dark:border-white/[0.08]"
              >
                {brandJsonText}
              </pre>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6" delay={0.18}>
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {isAr
                    ? 'برومبت المعمارية والهوية (E1 — لـ Google Antigravity)'
                    : 'E1 Architect & Brand Contract Prompt (Google Antigravity)'}
                </h3>
                <button
                  type="button"
                  onClick={() => handleCopy('prompt', mergePromptText)}
                  className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl arch-frame bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] transition-all"
                >
                  <CelebrationBurst active={copiedMergePrompt} />
                  {copiedMergePrompt ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedMergePrompt
                      ? isAr
                        ? 'تم النسخ'
                        : 'Copied'
                      : isAr
                        ? 'نسخ برومبت الدمج'
                        : 'Copy Merge Prompt'}
                  </span>
                </button>
              </div>
              <pre
                dir="ltr"
                className="p-4 rounded-2xl bg-slate-50/90 dark:bg-[#0B101D] text-slate-800 dark:text-slate-100 text-xs overflow-x-auto whitespace-pre-wrap leading-relaxed border border-slate-200/80 dark:border-white/[0.08]"
              >
                {mergePromptText}
              </pre>
            </div>
          </SpotlightCard>
        </section>
      </div>
    </div>
  );
};
