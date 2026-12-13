import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  COST_COMPARISON_ITEMS,
  REQUIRED_SOFTWARE,
  getTeamAllocations,
} from '../data/handoffData';
import type { Language, TeamSizeOption } from '../types/handoff';
import { ArchDivider } from './CvBrandMark';
import { CountUpNumber, SpotlightCard } from './SpotlightCard';

interface OverviewSectionProps {
  lang: Language;
  teamSize: TeamSizeOption;
  onChangeTeamSize: (size: TeamSizeOption) => void;
  onJumpToPrompts: () => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  lang,
  teamSize,
  onChangeTeamSize,
  onJumpToPrompts,
}) => {
  const isAr = lang === 'ar';
  const allocations = getTeamAllocations(teamSize);
  const JumpArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-8">
      {/* Expressive Hero & Tabular Metric Bento */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <SpotlightCard className="lg:col-span-8 p-6 sm:p-9" delay={0.02}>
          <div className="h-full flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="text-xs font-semibold tracking-wide text-emerald-700 dark:text-[#00E5B0]">
                {isAr
                  ? 'تطبيق CV · قوّي سيرتك الذاتية · صفر تكلفة · 100% بالذكاء الاصطناعي'
                  : 'CV · strengthen your cv · $0.00 Stack · 100% AI-Built'}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl xl:text-[2.75rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.18] text-balance max-w-2xl">
                {isAr ? (
                  <>
                    بناء تطبيق <span className="text-emerald-600 dark:text-[#00E5B0]">CV</span> بالكامل{' '}
                    <span className="font-bold text-slate-600 dark:text-slate-300">
                      بفريق متوازٍ بدون تكلفة
                    </span>
                  </>
                ) : (
                  <>
                    Ship <span className="text-emerald-600 dark:text-[#00E5B0]">CV</span> at zero cost{' '}
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      across conflict-free AI tracks
                    </span>
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-relaxed max-w-2xl">
                {isAr
                  ? 'هيكلة كاملة تجعل كل شخص يبني وحدته بالذكاء الاصطناعي مجاناً، مع الهوية الرسمية لتطبيق CV التابع لشركة AURA، ومقدمة قوس AURA الانسيابية وشاشات الإعدادات والحساب الكاملة.'
                  : 'Parallel architecture where every contributor ships an isolated module at $0.00, powered by CV’s signature Aura-arch craft, fluid motion physics, and zero merge conflicts.'}
              </p>
            </div>

            <div className="pt-5 border-t border-slate-900/[0.06] dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'الهيكل الأعلى دقة: 20 مهندساً مستقلين + 3 مسارات فحص ونشر (أو دمج إلى 14 / 12 / 10 / 8 / 5)'
                  : 'Precision roster: 20 autonomous engineers incl. 3 QA & Release specialists (merges to 14 / 12 / 10 / 8 / 5)'}
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onJumpToPrompts}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-2xl arch-frame bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] shadow-lg shadow-emerald-600/20 dark:shadow-[#00E5B0]/20 transition-all whitespace-nowrap shrink-0"
              >
                <span>{isAr ? 'استعراض الـ 20 برومبت' : 'Open 20 Engineer Prompts'}</span>
                <JumpArrow className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard className="lg:col-span-4 p-6 sm:p-8" delay={0.08}>
          <div className="h-full flex flex-col justify-between gap-6">
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {isAr ? 'التكلفة أثناء البناء والتجربة' : 'Build & Pilot Cost'}
              </div>
              <div
                dir="ltr"
                className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-emerald-600 dark:text-[#00E5B0] text-start"
              >
                <CountUpNumber value={0} prefix="$" decimals={2} />
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'Supabase + R2 10GB + NIM/Groq + Brevo/Resend + 60s Cache مجاناً'
                  : 'Supabase + R2 10GB + NIM/Groq + Brevo/Resend + 60s Cache at $0'}
              </p>
            </div>

            <div className="pt-5 border-t border-slate-900/[0.06] dark:border-white/[0.07] grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {isAr ? 'العدد النشط' : 'Team Size'}
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  <CountUpNumber value={teamSize} durationMs={450} />{' '}
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {isAr ? 'مهندس' : 'Eng'}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {isAr ? 'الأدوار والاختبارات' : 'Roles & QA'}
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  20 <span className="text-[#8B5CF6] dark:text-[#A78BFA]">/ 26</span>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </section>

      <ArchDivider />

      {/* Team Headcount Selector & Allocation Table */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.12}>
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isAr
                  ? 'توزيع الـ 20 مهندساً وجدول الدمج المرن'
                  : '20-Engineer Roster & Dynamic Merge Table'}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {isAr
                  ? 'كل مهندس يملك مسارات ملفات حصرية بدون تعارض مع برومبت جاهز وفريق فحص ثلاثي (E18–E20) لضمان 100%.'
                  : 'Disjoint owned paths with zero merge conflicts, standalone Antigravity prompts, and 3 dedicated QA/Release leads.'}
              </p>
            </div>

            <div
              role="group"
              aria-label={isAr ? 'اختيار عدد أعضاء الفريق' : 'Select team size'}
              className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-slate-900/[0.05] dark:bg-white/[0.05] rounded-2xl shrink-0"
            >
              {([20, 14, 12, 10, 8, 5] as TeamSizeOption[]).map((size) => {
                const active = teamSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onChangeTeamSize(size)}
                    className={`relative px-3 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      active
                        ? 'text-slate-900 dark:text-[#06070B]'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="overview-teamsize-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 arch-frame bg-white dark:bg-[#00E5B0] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">
                      {size === 20
                        ? isAr
                          ? '20 (الافتراضي)'
                          : '20 (Default)'
                        : `${size}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-900/[0.08] dark:border-white/[0.08] text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'العضو / الدور' : 'Member / Role'}
                  </th>
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'المسارات' : 'Tracks'}
                  </th>
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'أداة الـ AI' : 'AI Tool'}
                  </th>
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'المسؤولية المباشرة' : 'Primary Scope'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/[0.05] dark:divide-white/[0.05]">
                {allocations.map((row, idx) => (
                  <motion.tr
                    key={`${teamSize}-${idx}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.025, duration: 0.25 }}
                    className="hover:bg-slate-900/[0.02] dark:hover:bg-white/[0.03] transition-colors"
                  >
                    <td className="py-3.5 px-3 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                      {isAr ? row.personLabelAr : row.personLabelEn}
                    </td>
                    <td className="py-3.5 px-3 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00E5B0] whitespace-nowrap tabular-nums">
                      {row.tracks.join(' · ')}
                    </td>
                    <td className="py-3.5 px-3 text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {row.tool}
                    </td>
                    <td className="py-3.5 px-3 text-slate-600 dark:text-slate-300">
                      {isAr ? row.focusAr : row.focusEn}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SpotlightCard>

      {/* Zero-Cost Comparison */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.16}>
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {isAr
                ? 'تعديل البنية التقنية لتصبح مجانية 100%'
                : 'Zero-Cost Stack Replacements (Original vs. Modified)'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {isAr
                ? 'استبدال كل الخدمات التي كانت تطلب بطاقة بنكية أو رسوماً مبدئية ببدائل مجانية بنفس الأمان.'
                : 'Every paid or card-gated service is replaced with a $0 production-grade tier.'}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-900/[0.08] dark:border-white/[0.08] text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'الطبقة' : 'Layer'}
                  </th>
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'الاختيار الأصلي' : 'Original PDF'}
                  </th>
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'البديل المجاني المعدل' : 'Zero-Cost Replacement'}
                  </th>
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'التكلفة' : 'Cost'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/[0.05] dark:divide-white/[0.05]">
                {COST_COMPARISON_ITEMS.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-900/[0.02] dark:hover:bg-white/[0.03] transition-colors align-top"
                  >
                    <td className="py-4 px-3 font-semibold text-slate-900 dark:text-slate-100 min-w-[180px]">
                      {isAr ? item.layerAr : item.layerEn}
                    </td>
                    <td className="py-4 px-3 text-xs text-slate-500 dark:text-slate-400 min-w-[180px]">
                      <div>{item.originalChoice}</div>
                      <div className="mt-1 text-amber-700 dark:text-amber-400">
                        {item.originalCost}
                      </div>
                    </td>
                    <td className="py-4 px-3 text-slate-800 dark:text-slate-200 min-w-[240px]">
                      <div className="font-semibold">{item.zeroCostChoice}</div>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {isAr ? item.whyAr : item.whyEn}
                      </p>
                    </td>
                    <td className="py-4 px-3 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00E5B0] whitespace-nowrap tabular-nums">
                      {item.zeroCostPrice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SpotlightCard>

      {/* Required Free Software */}
      <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.2}>
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {isAr
                ? 'البرامج والأدوات المطلوب تثبيتها على الجهاز (كلها مجانية)'
                : 'Required Free Software, CLIs & Accounts ($0.00)'}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {isAr
                ? 'تُثبّت مرة واحدة فقط ليعمل الذكاء الاصطناعي ويتحكم في الأوامر والاختبارات على جهازك.'
                : 'Install once so Antigravity & AI Studio can execute local builds, migrations, and APK packaging.'}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-900/[0.08] dark:border-white/[0.08] text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'البرنامج / الحساب' : 'Software / Account'}
                  </th>
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'التكلفة' : 'Cost'}
                  </th>
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'يحتاجه' : 'Who Needs It'}
                  </th>
                  <th className="py-3 px-3 text-start">
                    {isAr ? 'الوظيفة والرابط' : 'Purpose & Source'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/[0.05] dark:divide-white/[0.05]">
                {REQUIRED_SOFTWARE.map((sw) => (
                  <tr
                    key={sw.id}
                    className="hover:bg-slate-900/[0.02] dark:hover:bg-white/[0.03] transition-colors align-top"
                  >
                    <td className="py-4 px-3 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                      {sw.name}
                    </td>
                    <td
                      dir="ltr"
                      className="py-4 px-3 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00E5B0] whitespace-nowrap tabular-nums text-start"
                    >
                      {sw.cost}
                    </td>
                    <td className="py-4 px-3 text-xs text-slate-700 dark:text-slate-300 min-w-[180px]">
                      {isAr ? sw.requiredForAr : sw.requiredForEn}
                    </td>
                    <td className="py-4 px-3 text-slate-600 dark:text-slate-300 min-w-[260px]">
                      <p className="text-xs leading-relaxed">
                        {isAr ? sw.purposeAr : sw.purposeEn}
                      </p>
                      <div
                        dir="ltr"
                        className="mt-1 font-mono text-[11px] text-slate-400 dark:text-slate-500 text-left"
                      >
                        {sw.installHint}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
};
