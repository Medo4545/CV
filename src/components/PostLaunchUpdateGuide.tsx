import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  GitBranch,
  RefreshCw,
  ShieldAlert,
  Smartphone,
  Terminal,
} from 'lucide-react';
import type { BrandConfig, Language } from '../types/handoff';
import { resolveBrandTokens } from '../utils/promptBuilder';
import { CelebrationBurst } from './CvBrandMark';
import { SpotlightCard } from './SpotlightCard';

interface PostLaunchUpdateGuideProps {
  lang: Language;
  brandConfig: BrandConfig;
}

export const PostLaunchUpdateGuide: React.FC<PostLaunchUpdateGuideProps> = ({
  lang,
  brandConfig,
}) => {
  const isAr = lang === 'ar';
  const brand = resolveBrandTokens(brandConfig);

  const [changeRequest, setChangeRequest] = useState<string>(
    isAr
      ? 'إضافة تصفية بالمدينة وإشعار عند قبول الطلب، مع الحفاظ على بيانات الطلاب الحالية'
      : 'Add city filter and status push notification while preserving existing student data'
  );
  const [updateTarget, setUpdateTarget] = useState<'ui' | 'db' | 'brand'>('ui');
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);

  const generatedUpdatePrompt = `ROLE: Autonomous Post-Launch Update Engineer running in Google Antigravity IDE for ${brand.appName} ("${brand.sloganEn}") by ${brand.companyName}.
UPDATE TYPE: ${
    updateTarget === 'ui'
      ? 'Mobile/Web UI & Feature Update'
      : updateTarget === 'db'
        ? 'Additive Database Migration (Zero Data Loss)'
        : 'Brand / Visual Skin Adjustment'
  }
REQUESTED CHANGE FROM OWNER:
"${changeRequest.trim() || 'Describe your update here'}"

====================================================================
MANDATORY SAFETY RULES (PRODUCTION USERS ALREADY ACTIVE)
====================================================================
1. PHASE A — ASK BEFORE CODING:
   Before editing any file, ask me 3 concise questions about the exact visual/functional outcome I want, and warn me if the change requires users to download a new APK or goes live instantly on Web/PWA.
2. NEVER DESTROY LIVE DATA:
   - NEVER edit existing \`supabase/migrations/001_*.sql\` or \`002_*.sql\` files. Always create a NEW sequential migration (e.g., \`003_update_feature.sql\`) using \`ADD COLUMN IF NOT EXISTS\` or additive tables.
   - NEVER weaken RLS policies, student consent checks, or pre-apply private detail locks.
   - Preserve Aura Arch identity rules: \`${brand.companyName}\` appears ONLY on launch reveal + quiet bottom credit; \`${brand.appName}\` leads inside all app screens.
3. PHASE B — BRANCH, IMPLEMENT, TEST & BUMP VERSION:
   - Create an isolated branch: \`git checkout -b update/$(date +%Y%m%d)\`.
   - Implement the change cleanly across owned files.
   - Bump \`version:\` in \`mobile/pubspec.yaml\` (e.g., \`1.0.1+2\`) if Flutter changed.
   - Run \`flutter analyze\`, \`npm run build\`, and Playwright QA checks until 0 errors.
   - If Android APK changed, run \`flutter build apk --release\`.
4. PHASE C — ROLLOUT SUMMARY:
   Give me exact 1-line commands to push to GitHub (\`git push origin update/...\`), deploy Supabase edge/migrations if changed, and publish the new APK release for Android users.`;

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedUpdatePrompt);
    } catch {
      // ignore clipboard errors
    }
    setCopiedPrompt(true);
    window.setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const updateTracks = isAr
    ? [
        {
          Icon: RefreshCw,
          badge: 'تلقائي 100% · بدون زر Update',
          title: '1. الشركات الجديدة، المتطلبات، القبول/الرفض، وتعلّم الـ AI',
          steps: [
            'عند إضافة شركة أو تعديل مطالبها أو إرسال رد شركة بالإيميل يعالجه AI — يظهر التحديث فوراً.',
            'يقوم محرك AI تلقائياً باستيعاب الردود والفرص الجديدة ويعيد ترتيب الترشيحات للطالب بدون أي تدخل.',
            'لا يظهر زر Update للمستخدم نهائياً عند هذه التغييرات ليبقى التطبيق سلساً دون إزعاج.',
          ],
        },
        {
          Icon: GitBranch,
          badge: 'زر Update يظهر عند تحديث الواجهة فقط',
          title: '2. تعديل الموقع، لوحة التحكم، أو نسخة iPhone (PWA)',
          steps: [
            'افتح المشروع في Google Antigravity واطلب التعديل البرمجي على فرع جديد (update/...).',
            'عند تغيير واجهة أو ميزة برمجية، يظهر زر Update للمستخدم لإعادة تحميل النسخة الجديدة بأمان.',
            'يقوم Cloudflare Pages / Vercel بالنشر التلقائي خلال دقيقة بـ $0.',
          ],
        },
        {
          Icon: Smartphone,
          badge: 'زر Update واضح لأندرويد (APK)',
          title: '3. تعديل شاشات أو كود تطبيق أندرويد (Flutter)',
          steps: [
            'عدّل الأكواد على فرع جديد وتأكد من نجاح flutter analyze واختبارات QA.',
            'ارفع رقم الإصدار في pubspec.yaml (مثلاً من v1.1.0 إلى v1.2.0) وسجّله في جدول app_releases.',
            'يظهر شريط وزر «Update» واضح داخل شاشات الموبايل بمجرد توفر إصدار كود جديد فقط.',
          ],
        },
        {
          Icon: ShieldAlert,
          badge: 'قاعدة أمان حرجة',
          title: '4. تعديل قاعدة البيانات بعد وجود طلاب مسجلين',
          steps: [
            'ممنوع تماماً تعديل ملفات 001 أو 002 القديمة أو عمل reset على قاعدة البيانات الحية.',
            'أنشئ ملف هجرة جديد متسلسل (005_add_feature.sql) يضيف حقولاً اختيارية فقط.',
            'نفّذ npx supabase db push ليتم التحديث دون فقدان أي حساب طالب أو طلب تقديم.',
          ],
        },
      ]
    : [
        {
          Icon: RefreshCw,
          badge: '100% Auto · Zero Update Button',
          title: '1. Companies, Agreed Requirements, Decisions & AI Self-Adaptation',
          steps: [
            'Adding companies, requiring an English Voice Note, or approving/rejecting applicants streams live immediately.',
            'The AI engine reads decisions and requirements and adapts student rankings automatically.',
            'NO Update button is ever shown for data or AI adaptations.',
          ],
        },
        {
          Icon: GitBranch,
          badge: 'Visible Update on Code Change Only',
          title: '2. Updating Public Website, /admin, or iOS PWA',
          steps: [
            'Make code/UI changes in Google Antigravity on an isolated branch (update/...).',
            'Surface the clean in-app Update button only when UI/feature code changes.',
            'Cloudflare Pages / Vercel auto-deploys in ~60 seconds for web & iOS PWA users.',
          ],
        },
        {
          Icon: Smartphone,
          badge: 'Visible Update Button · Android APK',
          title: '3. Updating Flutter Screens or Native Mobile Features',
          steps: [
            'Test changes cleanly on branch and pass flutter analyze + QA suite.',
            'Bump version in mobile/pubspec.yaml (e.g., 1.1.0 -> 1.2.0) and publish to app_releases.',
            'Students see the prominent Update button inside the app ONLY when a new APK/UI build ships.',
          ],
        },
        {
          Icon: ShieldAlert,
          badge: 'Critical Data Guardrail',
          title: '4. Updating Database Tables After Live Launch',
          steps: [
            'NEVER edit old 001/002 migrations or run db reset on live production data.',
            'Always create an additive migration file (005_add_feature.sql).',
            'Run npx supabase db push so zero student accounts or applications are lost.',
          ],
        },
      ];

  return (
    <SpotlightCard as="section" className="p-6 sm:p-8" delay={0.14}>
      <div className="space-y-6">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-emerald-700 dark:text-[#00E5B0]">
            {isAr
              ? 'نظام التحديث ذو المسارين (Two-Lane Update Policy)'
              : 'Two-Lane Post-Launch Update Architecture'}
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {isAr
              ? `متى يظهر زر Update للمستخدم؟ ومتى يتطور ${brand.appName} والـ AI تلقائياً؟`
              : `When Does the Update Button Appear vs. Zero-Update AI Auto-Adaptation?`}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {isAr
              ? 'القاعدة الذهبية: الشركات والفرص ومتطلبات الـ Voice Note وقرارات القبول/الرفض وتطوّر ترشيحات الـ AI تحدث تلقائياً بدون إظهار زر Update أبداً؛ بينما يظهر زر «Update» الواضح فقط عند إصدار تغيير في كود أو واجهة التطبيق نفسه.'
              : 'Golden Rule: Companies, agreed Voice Note requirements, decisions, and AI self-adaptation evolve live with ZERO Update prompt. The visible Update button appears ONLY when code or UI releases ship.'}
          </p>
        </div>

        {/* 4 Update Paths */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {updateTracks.map(({ Icon, badge, title, steps }) => (
            <div
              key={title}
              className="p-5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.06] space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 arch-frame bg-emerald-600/10 dark:bg-[#00E5B0]/12 text-emerald-700 dark:text-[#00E5B0] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {title}
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-emerald-700 dark:text-[#00E5B0] whitespace-nowrap shrink-0">
                  {badge}
                </span>
              </div>

              <ol className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                {steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        {/* Interactive Post-Launch Update Prompt Generator */}
        <div className="pt-5 border-t border-slate-900/[0.07] dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-6 items-start">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Terminal className="w-4 h-4 text-emerald-700 dark:text-[#00E5B0]" />
              <span>
                {isAr
                  ? 'مولّد برومبت التعديل السريع لـ Google Antigravity'
                  : 'Quick Update Prompt Builder for Google Antigravity'}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {isAr
                ? 'اكتب أي ميزة أو تعديل تريده بعد إطلاق التطبيق للناس، وانسخ هذا البرومبت وأعطه لـ Antigravity؛ سينشئ فرعاً آمناً، يحافظ على بيانات الطلاب، يرفع رقم الإصدار، ويفحص كل الاختبارات.'
                : 'Describe any post-launch feature or fix below, then copy the prompt into Google Antigravity so it branches safely, protects live student data, bumps versions, and verifies builds.'}
            </p>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {isAr ? 'نوع التعديل المطلوب:' : 'Update Scope:'}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'ui', labelAr: 'شاشات / ميزة جديدة', labelEn: 'UI / Feature' },
                    { id: 'db', labelAr: 'تعديل قاعدة بيانات', labelEn: 'Database Add' },
                    { id: 'brand', labelAr: 'ألوان / تصميم', labelEn: 'Brand / Skin' },
                  ] as const
                ).map((opt) => {
                  const active = updateTarget === opt.id;
                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setUpdateTarget(opt.id)}
                      className={`py-2 px-2 text-xs font-semibold rounded-xl border transition-colors ${
                        active
                          ? 'bg-emerald-600 dark:bg-[#00E5B0] border-transparent text-white dark:text-[#06070B]'
                          : 'border-slate-900/[0.08] dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      {isAr ? opt.labelAr : opt.labelEn}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="post-launch-change-input"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {isAr ? 'اكتب التعديل الذي تريده:' : 'Describe your desired update:'}
              </label>
              <textarea
                id="post-launch-change-input"
                rows={3}
                value={changeRequest}
                onChange={(e) => setChangeRequest(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {isAr
                  ? 'برومبت التحديث الآمن (انسخه لـ Antigravity)'
                  : 'Safe Post-Launch Update Prompt'}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleCopyPrompt}
                className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl arch-frame bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] transition-all"
              >
                <CelebrationBurst active={copiedPrompt} />
                {copiedPrompt ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تم النسخ' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isAr ? 'نسخ برومبت التحديث' : 'Copy Update Prompt'}</span>
                  </>
                )}
              </motion.button>
            </div>
            <pre
              dir="ltr"
              className="p-4 rounded-2xl bg-slate-50/90 dark:bg-[#0B101D] text-slate-800 dark:text-slate-100 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-64 overflow-y-auto border border-slate-200/80 dark:border-white/[0.08]"
            >
              {generatedUpdatePrompt}
            </pre>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
};
