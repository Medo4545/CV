import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import QRCode from 'qrcode';
import {
  AlertTriangle,
  Check,
  Copy,
  Database,
  Download,
  KeyRound,
  QrCode,
  Rocket,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  DATA_MODEL_SPECS,
  DATA_RULES_LIST,
  DEFAULT_BRAND_CONFIG,
  GOOGLE_PLAY_LAUNCH_STEPS,
  LOGIN_RULES_LIST,
  QA_CHECKS,
  SECURITY_RULES_LIST,
  THREAT_MAP_ITEMS,
} from '../data/handoffData';
import type { Language } from '../types/handoff';
import {
  buildSmartQrEntryUrl,
  resolveSmartQrTarget,
} from '../utils/smartQrRouter';
import { ArchDivider, CelebrationBurst } from './CvBrandMark';
import { SpotlightCard } from './SpotlightCard';

interface ArchitectureSectionProps {
  lang: Language;
  qaChecked: Record<number, boolean>;
  onToggleQa: (id: number) => void;
}

export const ArchitectureSection: React.FC<ArchitectureSectionProps> = ({
  lang,
  qaChecked,
  onToggleQa,
}) => {
  const isAr = lang === 'ar';

  const [qrDomain, setQrDomain] = useState(DEFAULT_BRAND_CONFIG.domain);
  const [playPackageId, setPlayPackageId] = useState('com.aura.cv');
  const [qrPreviewDevice, setQrPreviewDevice] = useState<'android' | 'ios' | 'desktop'>('android');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedQrLink, setCopiedQrLink] = useState(false);

  const smartQrEntryUrl = buildSmartQrEntryUrl(qrDomain);
  const simulatedUa =
    qrPreviewDevice === 'android'
      ? 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36'
      : qrPreviewDevice === 'ios'
        ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15'
        : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
  const resolvedQrPreview = resolveSmartQrTarget({
    userAgent: simulatedUa,
    domain: qrDomain,
    playStorePackageId: playPackageId,
  });

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(smartQrEntryUrl, {
      width: 240,
      margin: 2,
      color: {
        dark: '#0B0F19',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [smartQrEntryUrl]);

  const handleCopyQrLink = async () => {
    try {
      await navigator.clipboard.writeText(smartQrEntryUrl);
    } catch {
      // ignore restricted clipboard errors
    }
    setCopiedQrLink(true);
    window.setTimeout(() => setCopiedQrLink(false), 2000);
  };

  const handleDownloadQrPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'cv-smart-qr.png';
    link.click();
  };

  const completedQaCount = QA_CHECKS.filter((q) => qaChecked[q.id]).length;

  const securityRules = isAr ? SECURITY_RULES_LIST.ar : SECURITY_RULES_LIST.en;
  const loginRules = isAr ? LOGIN_RULES_LIST.ar : LOGIN_RULES_LIST.en;
  const dataRules = isAr ? DATA_RULES_LIST.ar : DATA_RULES_LIST.en;

  const severityStyle = (sev: 'critical' | 'high' | 'medium' | 'low') => {
    if (sev === 'critical') {
      return {
        badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
        label: isAr ? 'حرج' : 'CRITICAL',
      };
    }
    if (sev === 'high') {
      return {
        badge: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
        label: isAr ? 'عالي' : 'HIGH',
      };
    }
    if (sev === 'medium') {
      return {
        badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
        label: isAr ? 'متوسط' : 'MEDIUM',
      };
    }
    return {
      badge: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30',
      label: isAr ? 'منخفض' : 'LOW',
    };
  };

  return (
    <div className="space-y-8">
      {/* 1. Hardened Security, Login & Data Rules */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.02}>
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {isAr
                ? 'قواعد الأمان، تسجيل الدخول، وحماية البيانات (Security + Login + Data Rules)'
                : 'Hardened Security, Login & Data Guardrails'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {isAr
                ? 'محوّلة مباشرة إلى سياسات Supabase RLS، توقيع Webhooks، 2FA للأدمن، وحماية الـ 1GB/500MB المجانية.'
                : 'Enforced directly across Postgres RLS, signed inbound webhooks, Admin 2FA, and free-tier quota hygiene.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 border-t border-slate-900/[0.06] dark:border-white/[0.07] pt-5">
            {/* Security Rules */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/[0.025] dark:bg-white/[0.025] border border-slate-900/[0.06] dark:border-white/[0.06] space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-[#00E5B0]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'قواعد الأمان (Security)' : 'Security Rules'}</span>
              </div>
              <ol className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                {securityRules.map((rule, i) => (
                  <li key={i} className="pb-2 border-b border-slate-900/[0.05] dark:border-white/[0.05] last:border-b-0 last:pb-0">
                    {rule}
                  </li>
                ))}
              </ol>
            </div>

            {/* Login Rules */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/[0.025] dark:bg-white/[0.025] border border-slate-900/[0.06] dark:border-white/[0.06] space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-sky-700 dark:text-sky-300">
                <KeyRound className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'قواعد الدخول (Login & Auth)' : 'Login & Access Rules'}</span>
              </div>
              <ol className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                {loginRules.map((rule, i) => (
                  <li key={i} className="pb-2 border-b border-slate-900/[0.05] dark:border-white/[0.05] last:border-b-0 last:pb-0">
                    {rule}
                  </li>
                ))}
              </ol>
            </div>

            {/* Data Rules */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/[0.025] dark:bg-white/[0.025] border border-slate-900/[0.06] dark:border-white/[0.06] space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-violet-700 dark:text-violet-300">
                <Database className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'قواعد البيانات والملفات (Data)' : 'Data & Storage Rules'}</span>
              </div>
              <ol className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                {dataRules.map((rule, i) => (
                  <li key={i} className="pb-2 border-b border-slate-900/[0.05] dark:border-white/[0.05] last:border-b-0 last:pb-0">
                    {rule}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* 2. Threat Map */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.05}>
        <div className="space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 arch-frame bg-amber-500/15 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isAr ? 'خريطة التهديدات وخطتها الدفاعية (Threat Map)' : 'Platform Threat Map & Mitigations'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {isAr
                  ? 'كل سيناريو هجوم محتمل على التطبيق أو الإيميلات أو الباقة المجانية وكيف يمنعه النظام تلقائياً.'
                  : 'Real attack vectors mapped directly to automated guards inside Edge Functions, Postgres, and Mobile.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {THREAT_MAP_ITEMS.map((item) => {
              const sev = severityStyle(item.severity);
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-slate-900/[0.025] dark:bg-white/[0.025] border border-slate-900/[0.06] dark:border-white/[0.06] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold text-slate-500 dark:text-slate-400">
                      {item.id}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-lg border ${sev.badge}`}>
                      {sev.label}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {isAr ? item.threatAr : item.threatEn}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {isAr ? 'الخطر: ' : 'Risk: '}
                    </span>
                    {isAr ? item.impactAr : item.impactEn}
                  </p>
                  <p className="text-[11px] text-emerald-800 dark:text-[#00E5B0] leading-relaxed bg-emerald-500/[0.07] dark:bg-[#00E5B0]/[0.08] p-2.5 rounded-xl">
                    <span className="font-bold">
                      {isAr ? 'الحل المطبّق: ' : 'Guard: '}
                    </span>
                    {isAr ? item.mitigationAr : item.mitigationEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </SpotlightCard>

      <ArchDivider />

      {/* 3. Post-Build Google Play Launch & Smart QR Guide */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.07}>
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 arch-frame bg-emerald-600/12 dark:bg-[#00E5B0]/15 text-emerald-700 dark:text-[#00E5B0] flex items-center justify-center shrink-0">
                <Rocket className="w-4 h-4" />
              </span>
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {isAr
                    ? 'الدليل الاسترشادي لما بعد البرمجة: نشر Google Play + Smart QR'
                    : 'Post-Build Launch Guide: Google Play Publishing & Smart QR'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {isAr
                    ? 'خطوات رفع التطبيق على Google Play + كود QR ذكي واحد يوجّه Android للمتجر ويفتح التطبيق فوراً على iPhone.'
                    : 'Exact Google Play release steps plus one Smart QR (/go) routing Android to Play Store and launching iOS PWA directly.'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Google Play Steps */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {GOOGLE_PLAY_LAUNCH_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="p-4 rounded-2xl bg-slate-900/[0.025] dark:bg-white/[0.025] border border-slate-900/[0.06] dark:border-white/[0.06] space-y-1.5"
                >
                  <div className="font-mono text-xs font-extrabold text-emerald-700 dark:text-[#00E5B0]">
                    {step.num}
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                    {isAr ? step.titleAr : step.titleEn}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isAr ? step.detailAr : step.detailEn}
                  </p>
                </div>
              ))}
            </div>

            {/* Live Smart QR Generator & Device Simulator */}
            <div className="lg:col-span-5 p-5 rounded-3xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/[0.08] dark:border-white/[0.08] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <QrCode className="w-4 h-4 text-emerald-700 dark:text-[#00E5B0]" />
                  <span>{isAr ? 'مولّد Smart QR التلقائي (/go)' : 'Smart QR Generator (/go)'}</span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-emerald-600/12 dark:bg-[#00E5B0]/15 text-emerald-700 dark:text-[#00E5B0]">
                  Android + iOS
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label htmlFor="smart-qr-domain" className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {isAr ? 'دومين الموقع / PWA' : 'App Domain'}
                  </label>
                  <input
                    id="smart-qr-domain"
                    type="text"
                    dir="ltr"
                    value={qrDomain}
                    onChange={(e) => setQrDomain(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-[#0B101D] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="smart-qr-pkg" className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {isAr ? 'معرّف Google Play' : 'Google Play Package ID'}
                  </label>
                  <input
                    id="smart-qr-pkg"
                    type="text"
                    dir="ltr"
                    value={playPackageId}
                    onChange={(e) => setPlayPackageId(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-[#0B101D] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm shrink-0">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={isAr ? 'كود QR الذكي لتطبيق CV' : 'CV Smart QR Code'}
                      className="w-32 h-32 block"
                    />
                  ) : (
                    <div className="w-32 h-32 flex items-center justify-center text-xs text-slate-400">
                      QR...
                    </div>
                  )}
                </div>

                <div className="flex-1 w-full space-y-2.5">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 break-all" dir="ltr">
                    {smartQrEntryUrl}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={handleDownloadQrPng}
                      disabled={!qrDataUrl}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl arch-frame bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تحميل QR' : 'Download QR'}</span>
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={handleCopyQrLink}
                      className="relative inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-900/[0.1] dark:border-white/[0.1] text-slate-800 dark:text-slate-200 hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.04]"
                    >
                      <CelebrationBurst active={copiedQrLink} />
                      {copiedQrLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedQrLink ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ /go' : 'Copy /go')}</span>
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Interactive Android vs iOS Resolution Tester */}
              <div className="pt-3 border-t border-slate-900/[0.06] dark:border-white/[0.07] space-y-2">
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-emerald-700 dark:text-[#00E5B0]" />
                    <span>{isAr ? 'جرّب سلوك الـ QR عند مسحه من:' : 'Test QR Scan Behavior On:'}</span>
                  </span>
                  <div className="inline-flex self-start items-center gap-1 p-0.5 rounded-xl bg-slate-900/[0.06] dark:bg-white/[0.06]">
                    {(['android', 'ios', 'desktop'] as const).map((dev) => (
                      <button
                        key={dev}
                        type="button"
                        onClick={() => setQrPreviewDevice(dev)}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-colors whitespace-nowrap ${
                          qrPreviewDevice === dev
                            ? 'bg-white dark:bg-[#00E5B0] text-slate-900 dark:text-[#06070B] shadow-xs'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {dev === 'android' ? 'Android' : dev === 'ios' ? 'iPhone (iOS)' : 'Desktop'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/80 dark:bg-[#0B101D] border border-slate-900/[0.06] dark:border-white/[0.07] space-y-1">
                  <div className="text-[11px] font-bold text-emerald-700 dark:text-[#00E5B0]">
                    {isAr ? resolvedQrPreview.labelAr : resolvedQrPreview.labelEn}
                  </div>
                  <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300 break-all" dir="ltr">
                    {'-> '} {resolvedQrPreview.primaryUrl}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* 4. Data Model Table */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.1}>
        <div className="space-y-5">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {isAr
                ? 'هيكل قاعدة البيانات (Supabase Postgres + RLS)'
                : 'Shared Data Contract (Supabase Postgres + RLS)'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {isAr
                ? 'نفس الحقول والقيم المتفق عليها مع قيود المقاعد وفحص الملفات وحذف البيانات القديمة.'
                : 'Normalized 15-table relational schema enforcing seat underflow locks, upload guards, and RLS.'}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-900/[0.08] dark:border-white/[0.08] text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-3 text-start">{isAr ? 'الجدول' : 'Table'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'الحقول' : 'Fields'}</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'صلاحيات الوصول (RLS)' : 'Access Policy'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/[0.05] dark:divide-white/[0.05]">
                {DATA_MODEL_SPECS.map((row) => (
                  <tr
                    key={row.collection}
                    className="hover:bg-slate-900/[0.02] dark:hover:bg-white/[0.03] align-top"
                  >
                    <td className="py-3.5 px-3 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00E5B0] whitespace-nowrap">
                      {row.collection}
                    </td>
                    <td className="py-3.5 px-3 font-mono text-xs text-slate-600 dark:text-slate-300 leading-relaxed min-w-[260px]">
                      {row.fields}
                    </td>
                    <td className="py-3.5 px-3 text-xs text-slate-700 dark:text-slate-200 min-w-[220px]">
                      {isAr ? row.accessAr : row.accessEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SpotlightCard>

      {/* 5. 26-Point QA & Launch Checklist */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.14}>
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isAr
                  ? 'قائمة فحص الأمان والـ HR والتوسع المجاني وإطلاق Google Play (26 سيناريو)'
                  : '26-Scenario Security, HR, $0 Scale & Google Play Launch Matrix'}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {isAr
                  ? 'ينفذها فريق التحقق الثلاثي: E18 (pgTAP وأمن RLS والمناوبة)، و E19 (Flutter وضغط WebP و Playwright)، و E20 (حزمة Play .aab و Smart QR و Crons).'
                  : 'Verified by 3 specialists: E18 (pgTAP/Security/Failover), E19 (Flutter/WebP/Playwright E2E), and E20 (Google Play .aab, Crons & /go Smart QR).'}
              </p>
            </div>
            <div className="text-sm font-mono font-bold text-emerald-700 dark:text-[#00E5B0] tabular-nums whitespace-nowrap">
              {completedQaCount} / {QA_CHECKS.length}
            </div>
          </div>

          <div className="divide-y divide-slate-900/[0.05] dark:divide-white/[0.05]">
            {QA_CHECKS.map((qa) => {
              const done = Boolean(qaChecked[qa.id]);
              return (
                <label
                  key={qa.id}
                  className="flex items-start gap-3 py-3.5 px-2.5 rounded-xl hover:bg-slate-900/[0.03] dark:hover:bg-white/[0.04] cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => onToggleQa(qa.id)}
                    className="mt-1 h-4 w-4 rounded accent-emerald-600 dark:accent-[#00E5B0]"
                  />
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <span
                      className={`font-semibold ${
                        done
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {qa.id}. {isAr ? qa.testAr : qa.testEn}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">
                      {isAr ? qa.expectedAr : qa.expectedEn}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
};
