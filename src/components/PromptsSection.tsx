import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Compass, Copy, RotateCcw, Search } from 'lucide-react';
import { HANDOFF_TRACKS } from '../data/handoffData';
import type { AiTool, BrandConfig, Language, TrackPhase } from '../types/handoff';
import { filterTracks, renderTrackPrompt } from '../utils/promptBuilder';
import { ArchEmptyIllustration, CelebrationBurst } from './CvBrandMark';
import { SpotlightCard } from './SpotlightCard';

interface PromptsSectionProps {
  lang: Language;
  brandConfig: BrandConfig;
  completedChecklists: Record<string, boolean>;
  onToggleChecklistItem: (key: string) => void;
}

const PRE_PROMPT_STEPS = [
  {
    num: '01',
    titleAr: 'راجع التصميم المرجعي (100% مطابق)',
    titleEn: 'Inspect 100% Exact Design Target',
    descAr: 'افتح تبويب "تطبيق الموبايل" و"لوحة الأدمن" هنا أولاً؛ الشكل والألوان وقوس AURA وفصل الشركات عن الأكاديميات يجب تنفيذها 100%.',
    descEn: 'Open Phone App & Admin Console tabs here first—match every color, .arch-frame mask, category badge, and 1-click email layout 100%.',
  },
  {
    num: '02',
    titleAr: 'ثبّت الأدوات المجانية ($0)',
    titleEn: 'Install Free Tools ($0)',
    descAr: 'تأكد من وجود Antigravity IDE و Git و Node 20+ و Flutter SDK و Supabase CLI و Docker بحسابات مجانية 100%.',
    descEn: 'Verify Antigravity IDE, Git, Node 20+, Flutter SDK, Supabase CLI, and Docker are ready at $0.',
  },
  {
    num: '03',
    titleAr: 'E1 يجمّد العقود لـ 19 فرعاً متوازياً',
    titleEn: 'E1 Contract Freeze Unblocks E2–E20',
    descAr: 'المهندس E1 يجمّد 15 جدولاً وموديلات الـ HR أولاً؛ بعدها افتح برومبتك فور جاهزية UPSTREAM واسحب آخر main.',
    descEn: 'E1 freezes the 15-table contracts & HR schemas first; start your track once UPSTREAM merges and you pull latest main.',
  },
  {
    num: '04',
    titleAr: 'اعزل فرعك والتزم بـ Owned Paths',
    titleEn: 'Isolate Branch & Owned Paths',
    descAr: 'أنشئ فرعاً مستقلاً (git checkout -b) ولا تعدّل أي ملف في Forbidden Paths لضمان صفر تعارض بين الـ 20 مهندساً.',
    descEn: 'Checkout your isolated branch (git checkout -b) and edit strictly inside OWNED PATHS for zero merge conflicts across all 20 tracks.',
  },
  {
    num: '05',
    titleAr: 'ألصق البرومبت واتبع A -> B -> C',
    titleEn: 'Paste Prompt & Run A -> B -> C',
    descAr: 'ألصق البرومبت في Antigravity، أجب على أسئلة Phase A (أو اكتب use defaults)، وتأكد من نجاح البناء قبل التسليم.',
    descEn: 'Paste in Antigravity, answer Phase A (or type "use defaults"), run build checks, and deliver Phase C summary.',
  },
  {
    num: '06',
    titleAr: 'بوابة الفحص الثلاثية (E18 · E19 · E20)',
    titleEn: '3-Track Verification Gate (E18–E20)',
    descAr: 'قبل الإطلاق: E18 يفحص pgTAP والأمان، E19 يشغّل اختبارات Flutter و Playwright و 1-Click Email، و E20 يبني .aab و Crons و /go QR.',
    descEn: 'Before launch: E18 audits pgTAP/Security, E19 verifies Flutter/Playwright/1-click emails, and E20 ships .aab, Crons & /go Smart QR.',
  },
];

const PRECISION_TRACK_MAP = [
  {
    groupAr: 'واجهة الموبايل والهوية (E2 – E7)',
    groupEn: 'Mobile UI & Identity (E2 – E7)',
    tracks: 'E2 · E3 · E4 · E5 · E6 · E7',
    detailAr: '6 مهندسين: ثيم AURA، بادج .edu.eg وضغط الصورة WebP<=150KB، الموافقة v1.1، خزنة الوثائق WebP<=300KB، فصل الفرص + Voice Note 48kbps، والإشعارات.',
    detailEn: '6 specialists: AURA theme, .edu.eg badge + WebP<=150KB avatar, Consent v1.1, Vault WebP<=300KB, split feed + 48kbps audio, notifications.',
  },
  {
    groupAr: 'الباك إند، الإيميل الذكي والأمن (E8 – E12)',
    groupEn: 'Backend, R2 Storage & Dual Email (E8 – E12)',
    tracks: 'E8 · E9 · E10 · E11 · E12',
    detailAr: '5 مهندسين: 15 جدولاً بـ FORCE RLS، محوّل Cloudflare R2 (10GB/$0) و.edu.eg OTP، تقديم ذري وكاش 60s، مناوبة Brevo+Resend (~400/يوم) و1-Click HMAC، وضمان 14 يوم.',
    detailEn: '5 specialists: 15-table FORCE RLS, Cloudflare R2 10GB adapter, atomic apply + 60s cache, Brevo->Resend failover (~400/d) + 1-click HMAC, 14d replacement.',
  },
  {
    groupAr: 'الذكاء الاصطناعي والويب والأدمن (E13 – E17)',
    groupEn: 'Multi-LLM AI, 60s Edge Web & Admin (E13 – E17)',
    tracks: 'E13 · E14 · E15 · E16 · E17',
    detailAr: '5 مهندسين: راوتر NIM->Groq/Gemini مجاني مع أولوية الموثقين، تحليل المشاريع، كاش الحافة 60s و/go QR، iOS PWA مضغوط + /cv-summary، ولوحة الأدمن 2FA.',
    detailEn: '5 specialists: Multi-LLM NIM->Groq/Gemini failover, AI-2 portfolio, 60s Edge cache + /go QR, compressed iOS PWA + /cv-summary, 2FA /admin.',
  },
  {
    groupAr: 'فريق التحقق وضمان 100% (E18 – E20)',
    groupEn: 'Zero-Bug Verification & Release (E18 – E20)',
    tracks: 'E18 · E19 · E20',
    detailAr: '3 مهندسين متخصصين للجودة وحدها: E18 لاختبارات pgTAP وأمان R2/409/429، و E19 لـ Flutter WebP + Playwright (26 سيناريو)، و E20 لـ GitHub Actions و Play Store .aab.',
    detailEn: '3 dedicated QA leads: E18 pgTAP, R2 & failover QA, E19 Flutter + Playwright 26-QA, E20 zero-cost Crons & Google Play .aab release.',
  },
];

export const PromptsSection: React.FC<PromptsSectionProps> = ({
  lang,
  brandConfig,
  completedChecklists,
  onToggleChecklistItem,
}) => {
  const isAr = lang === 'ar';
  const [toolFilter, setToolFilter] = useState<'all' | AiTool>('all');
  const [phaseFilter, setPhaseFilter] = useState<'all' | TrackPhase>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrackId, setSelectedTrackId] = useState<string>(HANDOFF_TRACKS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleTracks = filterTracks(HANDOFF_TRACKS, toolFilter, phaseFilter, searchQuery);
  const activeTrack =
    visibleTracks.find((t) => t.id === selectedTrackId) ?? visibleTracks[0] ?? null;

  const handleCopyPrompt = async (trackId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted clipboard environments
    }
    setCopiedId(trackId);
    setTimeout(() => setCopiedId((prev) => (prev === trackId ? null : prev)), 2000);
  };

  const resetFilters = () => {
    setToolFilter('all');
    setPhaseFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      {/* Step-by-Step Engineer Pre-Prompt Onboarding Guide */}
      <SpotlightCard as="section" className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-900/[0.06] dark:border-white/[0.07]">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 arch-frame bg-emerald-600/12 dark:bg-[#00E5B0]/15 text-emerald-700 dark:text-[#00E5B0] flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {isAr
                  ? 'دليل الخطوات الاسترشادية للمهندسين الـ 20 (ماذا تفعل قبل لصق البرومبت؟)'
                  : '20-Engineer Pre-Prompt Onboarding Guide (Run Before Pasting)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'اتبع هذه الخطوات الـ 6 بالترتيب لضمان تنفيذ مطابق 100% للتصميم وأمان الإنتاج وجاهزية Google Play مجاناً ($0).'
                  : 'Follow these 6 ordered steps for 100% design parity, hardened security, and Google Play readiness at $0.'}
              </p>
            </div>
          </div>
          <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-xl bg-emerald-600/10 dark:bg-[#00E5B0]/15 text-emerald-700 dark:text-[#00E5B0] self-start sm:self-center">
            {isAr ? '20 مساراً · 26 فحصاً · $0.00' : '20 Tracks · 26 QA · $0.00'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PRE_PROMPT_STEPS.map((step) => (
            <div
              key={step.num}
              className="p-3.5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.06] flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-extrabold text-emerald-700 dark:text-[#00E5B0] tabular-nums">
                  {step.num}
                </span>
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                {isAr ? step.titleAr : step.titleEn}
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {isAr ? step.descAr : step.descEn}
              </p>
            </div>
          ))}
        </div>

        {/* 20-Track Precision Split & 5 Free HR Upgrades Summary */}
        <div className="mt-5 pt-4 border-t border-slate-900/[0.06] dark:border-white/[0.07] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
              {isAr
                ? 'خطة تقسيم الشغل الـ 20 ومميزات الـ HR المجانية ($0.00)'
                : '20-Engineer Precision Division & Free HR Recruiter Upgrades ($0.00)'}
            </h3>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
              {isAr
                ? '1) E1 تجميد العقود · 2) E2–E17 البناء المتوازي · 3) E18–E20 الفحص والإطلاق'
                : '1) E1 Freeze · 2) E2–E17 Parallel Build · 3) E18–E20 Verification'}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PRECISION_TRACK_MAP.map((group) => (
              <div
                key={group.tracks}
                className="p-3.5 rounded-2xl bg-emerald-500/[0.04] dark:bg-[#00E5B0]/[0.04] border border-emerald-500/15 dark:border-[#00E5B0]/15 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {isAr ? group.groupAr : group.groupEn}
                  </span>
                  <span dir="ltr" className="font-mono text-[10px] font-bold text-emerald-700 dark:text-[#00E5B0]">
                    {group.tracks}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isAr ? group.detailAr : group.detailEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SpotlightCard>

      {/* Glass Search & Segmented Filter Dock */}
      <SpotlightCard as="section" className="p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="track-search" className="sr-only">
              {isAr ? 'بحث في المسارات والملفات' : 'Search tracks or paths'}
            </label>
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              id="track-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'ابحث بالمسار أو اسم الملف (مثل: apply-to-opportunity)...'
                  : 'Search by track, role, or file path...'
              }
              className="w-full min-h-[44px] ps-10 pe-3.5 py-2 text-sm bg-slate-900/[0.04] dark:bg-white/[0.05] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-2xl text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label={isAr ? 'تصفية حسب أداة الذكاء الاصطناعي' : 'Filter by AI tool'}
              className="inline-flex items-center gap-1 p-1 bg-slate-900/[0.05] dark:bg-white/[0.05] rounded-2xl"
            >
              {(
                [
                  { id: 'all', labelAr: 'الكل', labelEn: 'All Tools' },
                  { id: 'Google AI Studio', labelAr: 'Google AI Studio', labelEn: 'Google AI Studio' },
                  { id: 'Google Antigravity', labelAr: 'Google Antigravity', labelEn: 'Google Antigravity' },
                ] as const
              ).map((item) => {
                const active = toolFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setToolFilter(item.id)}
                    className={`relative px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-slate-900 dark:text-[#06070B]'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="prompts-tool-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 arch-frame bg-white dark:bg-[#00E5B0] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">
                      {isAr ? item.labelAr : item.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label={isAr ? 'تصفية حسب المرحلة' : 'Filter by phase'}
              className="inline-flex items-center gap-1 p-1 bg-slate-900/[0.05] dark:bg-white/[0.05] rounded-2xl"
            >
              {(['all', 'Phase 0', 'Phase 1', 'Phase 2', 'Phase 3'] as const).map((phase) => {
                const active = phaseFilter === phase;
                return (
                  <button
                    key={phase}
                    type="button"
                    onClick={() => setPhaseFilter(phase)}
                    className={`relative px-2.5 py-1.5 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-slate-900 dark:text-[#06070B]'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="prompts-phase-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 arch-frame bg-white dark:bg-[#00E5B0] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">
                      {phase === 'all' ? (isAr ? 'كل المراحل' : 'All Phases') : phase}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Main Split Workbench */}
      {visibleTracks.length === 0 ? (
        <SpotlightCard className="p-12 text-center">
          <div className="flex flex-col items-center space-y-4">
            <ArchEmptyIllustration className="w-24 h-24 text-slate-400 dark:text-slate-500" />
            <p className="text-base font-bold text-slate-900 dark:text-white">
              {isAr ? 'لا توجد مسارات مطابقة لبحثك' : 'No matching tracks in sight'}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">
              {isAr
                ? 'امسح نص البحث أو أعد ضبط الفلاتر لعرض جميع المسارات الـ 20 الجاهزة.'
                : 'Clear your query or reset filters to bring all 20 engineer prompts back.'}
            </p>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={resetFilters}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 text-sm font-bold rounded-2xl arch-frame bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{isAr ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}</span>
            </motion.button>
          </div>
        </SpotlightCard>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Staggered Track Rail */}
          <div className="lg:col-span-4 space-y-2.5">
            {visibleTracks.map((track, idx) => {
              const isSelected = activeTrack?.id === track.id;
              const checkCount = track.checklistEn.length;
              const doneCount = track.checklistEn.filter(
                (_, i) => completedChecklists[`${track.id}-${i}`]
              ).length;

              return (
                <motion.button
                  key={track.id}
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.025, duration: 0.25 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`relative w-full text-start p-4 rounded-2xl transition-all overflow-hidden border ${
                    isSelected
                      ? 'bg-white/95 dark:bg-[#121827] border-emerald-500/70 dark:border-[#00E5B0]/60 shadow-lg shadow-emerald-600/10 dark:shadow-[#00E5B0]/10'
                      : 'bg-white/75 dark:bg-[#0E121D]/65 border-slate-900/[0.06] dark:border-white/[0.07] hover:bg-white dark:hover:bg-[#121827]/90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-bold text-emerald-700 dark:text-[#00E5B0]">
                      {track.code} · {track.phase}
                    </span>
                    <span className="tabular-nums font-medium">
                      {doneCount}/{checkCount}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {isAr ? track.titleAr : track.titleEn}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {track.tool} · {isAr ? track.roleAr : track.roleEn}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Selected Track Detail & Copyable Prompt */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {activeTrack && (
                <motion.div
                  key={activeTrack.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SpotlightCard className="p-6 sm:p-8">
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-900/[0.07] dark:border-white/[0.08]">
                        <div className="space-y-1.5">
                          <div className="text-xs font-mono font-semibold text-emerald-700 dark:text-[#00E5B0]">
                            {activeTrack.code} · {activeTrack.phase} · {activeTrack.tool} · {activeTrack.effortDays}
                          </div>
                          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                            {isAr ? activeTrack.titleAr : activeTrack.titleEn}
                          </h2>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {isAr ? activeTrack.summaryAr : activeTrack.summaryEn}
                          </p>
                          <div
                            dir="ltr"
                            className="pt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-slate-500 dark:text-slate-400"
                          >
                            <span>branch: {activeTrack.branchName}</span>
                            <span>upstream: {activeTrack.upstream}</span>
                            <span>downstream: {activeTrack.downstream}</span>
                          </div>
                        </div>

                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() =>
                            handleCopyPrompt(
                              activeTrack.id,
                              renderTrackPrompt(activeTrack, brandConfig)
                            )
                          }
                          className="relative min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold rounded-2xl arch-frame bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] shadow-lg shadow-emerald-600/20 dark:shadow-[#00E5B0]/20 transition-all whitespace-nowrap shrink-0"
                        >
                          <CelebrationBurst active={copiedId === activeTrack.id} />
                          {copiedId === activeTrack.id ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>{isAr ? 'تم نسخ البرومبت' : 'Ready to paste'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              <span>{isAr ? 'نسخ البرومبت الجاهز' : 'Copy AI Prompt'}</span>
                            </>
                          )}
                        </motion.button>
                      </div>

                      {/* Owned vs Forbidden Paths */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-1">
                        <div className="space-y-2">
                          <div className="text-xs font-bold text-emerald-700 dark:text-[#00E5B0]">
                            {isAr ? 'المسارات المسموح تعديلها (الملكية)' : 'Owned Files (Safe to Edit)'}
                          </div>
                          <ul
                            dir="ltr"
                            className="space-y-1 text-xs font-mono text-slate-700 dark:text-slate-300 text-left"
                          >
                            {activeTrack.ownedPaths.map((p) => (
                              <li key={p}>{p}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2">
                          <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                            {isAr ? 'ممنوع لمسها (لتفادي التعارض)' : 'Forbidden Paths (No Conflicts)'}
                          </div>
                          <ul
                            dir="ltr"
                            className="space-y-1 text-xs font-mono text-slate-700 dark:text-slate-300 text-left"
                          >
                            {activeTrack.forbiddenPaths.map((p) => (
                              <li key={p}>{p}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Ready-to-Paste Prompt */}
                      <div className="space-y-2">
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {isAr
                            ? 'انسخ هذا البرومبت كما هو وألصقه في الأداة المخصصة (محدث تلقائياً ببيانات الهوية):'
                            : 'Paste directly into the target AI tool (auto-synced with Brand Config):'}
                        </div>
                        <pre
                          dir="ltr"
                          className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 dark:bg-[#0B101D] text-slate-800 dark:text-slate-100 text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap border border-slate-200/80 dark:border-white/[0.08]"
                        >
                          {renderTrackPrompt(activeTrack, brandConfig)}
                        </pre>
                      </div>

                      {/* Acceptance Checklist */}
                      <div className="space-y-3 pt-4 border-t border-slate-900/[0.07] dark:border-white/[0.08]">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {isAr ? 'قائمة التحقق قبل تسليم المسار' : 'Self-Verification Checklist'}
                        </h3>
                        <div className="space-y-1.5">
                          {(isAr ? activeTrack.checklistAr : activeTrack.checklistEn).map(
                            (item, idx) => {
                              const key = `${activeTrack.id}-${idx}`;
                              const checked = Boolean(completedChecklists[key]);
                              return (
                                <label
                                  key={key}
                                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-900/[0.03] dark:hover:bg-white/[0.04] cursor-pointer transition-colors"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => onToggleChecklistItem(key)}
                                    className="mt-1 h-4 w-4 rounded accent-emerald-600 dark:accent-[#00E5B0]"
                                  />
                                  <span
                                    className={`text-sm ${
                                      checked
                                        ? 'line-through text-slate-400 dark:text-slate-500'
                                        : 'text-slate-700 dark:text-slate-200'
                                    }`}
                                  >
                                    {item}
                                  </span>
                                </label>
                              );
                            }
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
};
