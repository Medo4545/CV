import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Mic,
  Plus,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  EGYPT_UNIVERSITIES,
  type AiAdaptationLogItem,
  type MobileSampleApplication,
  type MobileSampleOpportunity,
  type OpportunityCategoryKind,
  type StudentRegistrationProfile,
} from '../data/mobilePreviewData';
import type { Language } from '../types/handoff';
import { CelebrationBurst } from './CvBrandMark';
import { SpotlightCard } from './SpotlightCard';

interface AdminCompanyBuilderProps {
  lang: Language;
  opportunities: MobileSampleOpportunity[];
  applications: MobileSampleApplication[];
  studentProfile: StudentRegistrationProfile;
  aiLogs: AiAdaptationLogItem[];
  currentAppVersion: string;
  pendingCodeUpdateVersion: string | null;
  onPublishOpportunity: (opp: MobileSampleOpportunity) => void;
  onUpdateOpportunity: (opp: MobileSampleOpportunity) => void;
  onAdminUpdateAppStatus: (
    appId: string,
    status: 'under_review' | 'interview_scheduled' | 'accepted' | 'rejected',
    note: string
  ) => void;
  onApproveStudentUniversity?: () => void;
  onReportNoShowAndReplace?: (appId: string) => void;
  onTriggerCodeUpdateRelease: () => void;
  onClearCodeUpdateRelease: () => void;
  onJumpToMobilePreview: () => void;
}

export const AdminCompanyBuilder: React.FC<AdminCompanyBuilderProps> = ({
  lang,
  opportunities,
  applications,
  studentProfile,
  aiLogs,
  currentAppVersion,
  pendingCodeUpdateVersion,
  onPublishOpportunity,
  onUpdateOpportunity,
  onAdminUpdateAppStatus,
  onApproveStudentUniversity,
  onReportNoShowAndReplace,
  onTriggerCodeUpdateRelease,
  onClearCodeUpdateRelease,
  onJumpToMobilePreview,
}) => {
  const isAr = lang === 'ar';
  const JumpArrow = isAr ? ArrowLeft : ArrowRight;

  // Create vs Edit Existing Company/Opportunity Mode
  const [selectedOppToEditId, setSelectedOppToEditId] = useState<string>('new');

  // Admin Intake Form State
  const [companyName, setCompanyName] = useState('Pharos FinTech');
  const [companyEmail, setCompanyEmail] = useState('talent@pharosfintech.eg');
  const [titleAr, setTitleAr] = useState('تدريب تطوير واجهات وتكامل AI');
  const [titleEn, setTitleEn] = useState('Frontend & AI Integration Internship');
  const [field, setField] = useState<'software' | 'design' | 'data'>('software');
  const [areaAr, setAreaAr] = useState('التجمع الخامس، القاهرة');
  const [areaEn, setAreaEn] = useState('New Cairo, Cairo');
  const [seatsTotal, setSeatsTotal] = useState(12);
  const [durationWeeks, setDurationWeeks] = useState(8);
  const [isPaidTraining, setIsPaidTraining] = useState(false);
  const [opportunityKind, setOpportunityKind] =
    useState<OpportunityCategoryKind>('company_internship');
  const [hasReplacementGuarantee, setHasReplacementGuarantee] = useState(true);
  const [hrDigestMode, setHrDigestMode] = useState<'instant' | 'daily_digest'>('instant');
  const [trainingFeeEgp, setTrainingFeeEgp] = useState(1500);
  const [commissionRatePct, setCommissionRatePct] = useState(15);
  const [branchAddressAr, setBranchAddressAr] = useState(
    'مبنى 4، كايرو بيزنس بارك، التجمع الخامس'
  );
  const [branchAddressEn, setBranchAddressEn] = useState(
    'Building 4, Cairo Business Park, New Cairo'
  );

  // Agreed Company Requirements Builder
  const [voiceNoteRequired, setVoiceNoteRequired] = useState(true);
  const [voiceNoteMaxSec, setVoiceNoteMaxSec] = useState(60);
  const [voiceNotePromptAr, setVoiceNotePromptAr] = useState(
    'سجّل Voice Note باللغة الإنجليزية (60 ثانية) تعرف فيه نفسك وجامعتك وسبب اهتمامك بالشركة.'
  );
  const [voiceNotePromptEn, setVoiceNotePromptEn] = useState(
    'Record a 60s English Voice Note introducing yourself, your Egyptian university, and why this team fits your goals.'
  );
  const [portfolioLinkRequired, setPortfolioLinkRequired] = useState(true);
  const [customQuestionAr, setCustomQuestionAr] = useState(
    'اذكر مشروعاً عملت عليه وأهم تحدٍ قمت بحله.'
  );
  const [customQuestionEn, setCustomQuestionEn] = useState(
    'Describe one project you built and the hardest problem you solved.'
  );
  const [targetStatus, setTargetStatus] = useState<
    'all' | 'students_only' | 'graduates_only'
  >('all');

  const [publishedToast, setPublishedToast] = useState(false);
  const [adminNote, setAdminNote] = useState('');

  const studentUni =
    EGYPT_UNIVERSITIES.find((u) => u.id === studentProfile.universityId) ??
    EGYPT_UNIVERSITIES[0];

  const loadOppIntoForm = (targetId: string) => {
    setSelectedOppToEditId(targetId);
    if (targetId === 'new') {
      setCompanyName('Pharos FinTech');
      setCompanyEmail('talent@pharosfintech.eg');
      setTitleAr('تدريب تطوير واجهات وتكامل AI');
      setTitleEn('Frontend & AI Integration Internship');
      setField('software');
      setAreaAr('التجمع الخامس، القاهرة');
      setAreaEn('New Cairo, Cairo');
      setSeatsTotal(12);
      setDurationWeeks(8);
      setIsPaidTraining(false);
      setOpportunityKind('company_internship');
      setHasReplacementGuarantee(true);
      setHrDigestMode('instant');
      setTrainingFeeEgp(1500);
      setBranchAddressAr('مبنى 4، كايرو بيزنس بارك، التجمع الخامس');
      setBranchAddressEn('Building 4, Cairo Business Park, New Cairo');
      setVoiceNoteRequired(true);
      setVoiceNoteMaxSec(60);
      setVoiceNotePromptAr(
        'سجّل Voice Note باللغة الإنجليزية (60 ثانية) تعرف فيه نفسك وجامعتك وسبب اهتمامك بالشركة.'
      );
      setVoiceNotePromptEn(
        'Record a 60s English Voice Note introducing yourself, your Egyptian university, and why this team fits your goals.'
      );
      setPortfolioLinkRequired(true);
      setCustomQuestionAr('اذكر مشروعاً عملت عليه وأهم تحدٍ قمت بحله.');
      setCustomQuestionEn(
        'Describe one project you built and the hardest problem you solved.'
      );
      setTargetStatus('all');
      return;
    }

    const opp = opportunities.find((o) => o.id === targetId);
    if (!opp) return;
    setCompanyName(opp.companyDisplayName);
    setTitleAr(opp.titleAr);
    setTitleEn(opp.titleEn);
    setField(opp.field === 'marketing' ? 'software' : opp.field);
    setAreaAr(opp.areaAr);
    setAreaEn(opp.areaEn);
    setSeatsTotal(opp.seatsTotal);
    setDurationWeeks(opp.durationWeeks);
    setIsPaidTraining(opp.isPaidTraining);
    setOpportunityKind(
      opp.opportunityKind ?? (opp.isPaidTraining ? 'paid_academy' : 'company_internship')
    );
    setHasReplacementGuarantee(opp.hasReplacementGuarantee ?? !opp.isPaidTraining);
    setHrDigestMode(opp.hrDigestMode ?? 'instant');
    setTrainingFeeEgp(opp.trainingFeeEgp ?? 1500);
    setBranchAddressAr(opp.privateDetails.addressAr);
    setBranchAddressEn(opp.privateDetails.addressEn);
    setVoiceNoteRequired(opp.agreedRequirements.voiceNoteRequired);
    setVoiceNoteMaxSec(opp.agreedRequirements.voiceNoteMaxSec || 60);
    setVoiceNotePromptAr(opp.agreedRequirements.voiceNotePromptAr || '');
    setVoiceNotePromptEn(opp.agreedRequirements.voiceNotePromptEn || '');
    setPortfolioLinkRequired(opp.agreedRequirements.portfolioLinkRequired);
    setCustomQuestionAr(opp.agreedRequirements.customQuestionAr || '');
    setCustomQuestionEn(opp.agreedRequirements.customQuestionEn || '');
    setTargetStatus(opp.agreedRequirements.targetStatus);
  };

  const handleCreateOrUpdateCompanyOpp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !titleEn.trim()) return;

    const existing =
      selectedOppToEditId !== 'new'
        ? opportunities.find((o) => o.id === selectedOppToEditId)
        : undefined;

    const nextOpp: MobileSampleOpportunity = {
      id: existing ? existing.id : `opp-${Date.now()}`,
      companyDisplayName: companyName.trim(),
      titleAr: titleAr.trim() || titleEn.trim(),
      titleEn: titleEn.trim(),
      field,
      fieldLabelAr:
        field === 'software' ? 'برمجة' : field === 'design' ? 'تصميم' : 'بيانات',
      fieldLabelEn:
        field === 'software' ? 'Software' : field === 'design' ? 'Design' : 'Data',
      opportunityKind,
      hasReplacementGuarantee,
      hrDigestMode,
      areaAr: areaAr.trim(),
      areaEn: areaEn.trim(),
      durationWeeks,
      isPaidTraining: opportunityKind === 'paid_academy' || isPaidTraining,
      trainingFeeEgp: opportunityKind === 'paid_academy' || isPaidTraining ? trainingFeeEgp : null,
      seatsTotal,
      seatsReserved: existing ? Math.min(existing.seatsReserved, seatsTotal) : 1,
      deadline: existing ? existing.deadline : '2026-08-15',
      recommended: true, // AI-1 evaluates automatically without app update
      descriptionAr: `فرصة ${existing ? 'محدثة' : 'جديدة'} من لوحة الأدمن لشركة ${companyName.trim()} متوافقة مع الطلاب في مصر (${isPaidTraining ? `${trainingFeeEgp} ج.م` : 'مجاني'}).`,
      descriptionEn: `Admin-${existing ? 'updated' : 'published'} internship at ${companyName.trim()} tailored for Egyptian university talent (${isPaidTraining ? `${trainingFeeEgp} EGP` : 'Free'}).`,
      agreedRequirements: {
        voiceNoteRequired,
        voiceNotePromptAr: voiceNotePromptAr.trim(),
        voiceNotePromptEn: voiceNotePromptEn.trim(),
        voiceNoteMaxSec,
        portfolioLinkRequired,
        customQuestionAr: customQuestionAr.trim() || undefined,
        customQuestionEn: customQuestionEn.trim() || undefined,
        targetStatus,
        minYearLabelAr:
          targetStatus === 'graduates_only'
            ? 'خريجو الجامعات المصرية فقط'
            : targetStatus === 'students_only'
              ? 'طلاب الجامعات المصرية فقط'
              : 'طلاب وخريجو مصر',
        minYearLabelEn:
          targetStatus === 'graduates_only'
            ? 'Egyptian Graduates Only'
            : targetStatus === 'students_only'
              ? 'Egyptian Students Only'
              : 'All Egyptian Students & Graduates',
      },
      privateDetails: {
        branchAr: `${companyName.trim()} · المقر الرئيسي`,
        branchEn: `${companyName.trim()} · Main Campus`,
        addressAr: branchAddressAr.trim(),
        addressEn: branchAddressEn.trim(),
        interviewAr: 'المقابلات والردود تُنسّق تلقائياً عبر الإيميل بإدارة AI خلال 72 ساعة',
        interviewEn: 'Interviews & HR replies coordinated automatically by AI Email Agent within 72h',
      },
    };

    if (existing) {
      onUpdateOpportunity(nextOpp);
    } else {
      onPublishOpportunity(nextOpp);
    }
    setPublishedToast(true);
    window.setTimeout(() => setPublishedToast(false), 3200);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <SpotlightCard as="section" className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-[#00E5B0]">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {isAr
                  ? 'لوحة تحكم المالك الحية (/admin) · مرتبطة فوراً بالموبايل'
                  : 'Live Owner Admin Console (/admin) · Synced to Mobile'}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {isAr
                ? 'إدخال بيانات الشركة، الاحتياجات الخاصة (Voice Note)، وإدارة التحديثات'
                : 'Add Company Profile, Custom Requirements (Voice Note) & Smart Updates'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isAr
                ? 'أي شركة أو متطلب تضيفه هنا يظهر فوراً للطلاب في شاشة الموبايل ويستوعبه AI تلقائياً دون الحاجة لزر Update، بينما زر Update يظهر فقط عندما تنشر تعديلاً برمجياً أو ميزة جديدة للتطبيق.'
                : 'Companies, Voice Note requirements, and application decisions go live instantly with AI auto-adaptation and zero Update prompts. The App Update button only appears when you ship a real code/UI release.'}
            </p>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={onJumpToMobilePreview}
            className="arch-frame inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#04110D] shadow-lg shadow-emerald-600/20 whitespace-nowrap"
          >
            <Smartphone className="w-4 h-4" />
            <span>{isAr ? 'شاهد النتيجة على الموبايل الآن' : 'Inspect Live on Phone App'}</span>
            <JumpArrow className="w-4 h-4" />
          </motion.button>
        </div>
      </SpotlightCard>

      {/* Two-Lane Update Policy Console (Visible Code Update Button vs Auto Data/AI Evolution) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <SpotlightCard className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-emerald-700 dark:text-[#00E5B0]">
                {isAr ? 'المسار 1: التطور التلقائي للبيانات والـ AI' : 'Lane 1: Live Data & AI Auto-Adaptation'}
              </span>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                {isAr ? 'بدون إزعاج المستخدم بأي Update' : 'Zero App Update Popups for Data'}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-[#00E5B0] text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isAr ? 'نشط دائماً' : 'Always Live'}</span>
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {isAr
              ? 'إضافة الشركات، تعديل المقاعد أو الـ Voice Note المطلوب، والموافقة أو الرفض تصل عبر Supabase Realtime فوراً، والذكاء الاصطناعي يستوعب ردود الشركات وبيانات الجامعات ليعيد ترتيب الفرص تلقائياً.'
              : 'New companies, Voice Note requirements, and approvals sync via Supabase Realtime while NVIDIA NIM AI adapts rankings from outcomes silently.'}
          </p>
          <div className="space-y-2 max-h-36 overflow-y-auto">
            {aiLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/[0.06] text-[11px] space-y-0.5"
              >
                <div className="flex items-center justify-between font-bold text-emerald-700 dark:text-[#00E5B0]">
                  <span>{isAr ? log.triggerAr : log.triggerEn}</span>
                  <span className="text-[10px] text-slate-400">{log.timestampLabel}</span>
                </div>
                <div className="text-slate-600 dark:text-slate-300">
                  {isAr ? log.effectAr : log.effectEn}
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-sky-700 dark:text-sky-400">
                {isAr ? 'المسار 2: زر Update للتعديلات البرمجية فقط' : 'Lane 2: Visible Update Button (Code/UI Changes Only)'}
              </span>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                {isAr
                  ? `إصدار التطبيق الحالي: ${currentAppVersion}`
                  : `Live App Build: ${currentAppVersion}`}
              </h2>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                pendingCodeUpdateVersion
                  ? 'bg-sky-500/20 text-sky-700 dark:text-sky-300'
                  : 'bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300'
              }`}
            >
              {pendingCodeUpdateVersion
                ? isAr
                  ? `تحديث ظاهر: ${pendingCodeUpdateVersion}`
                  : `Button Visible: ${pendingCodeUpdateVersion}`
                : isAr
                  ? 'الزر مخفي (لا يوجد تعديل كود)'
                  : 'Hidden (No code change)'}
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {isAr
              ? 'هنا تجرب إظهار زر «تحديث متاح» داخل تطبيق الطالب فقط عندما تصدر أنت تعديلاً جديداً في التصميم أو شاشة جديدة (مثل v1.2.0) — وليس مع كل شركة جديدة.'
              : 'Simulate publishing a UI/code release (e.g. v1.2.0). Only then does the visible Update button appear in the student Phone App.'}
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {!pendingCodeUpdateVersion ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={onTriggerCodeUpdateRelease}
                className="arch-frame inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-sky-600 text-white shadow-md shadow-sky-600/20"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? 'إطلاق تحديث كود v1.2 (إظهار زر Update بالموبايل)'
                    : 'Ship Code Release v1.2 (Show Update Button)'}
                </span>
              </motion.button>
            ) : (
              <button
                type="button"
                onClick={onClearCodeUpdateRelease}
                className="px-4 py-2.5 text-xs font-semibold rounded-2xl bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-slate-200"
              >
                {isAr ? 'إلغاء / إخفاء إشعار التحديث البرمجي' : 'Dismiss Code Update Flag'}
              </button>
            )}
          </div>
        </SpotlightCard>
      </div>

      {/* Main Two-Column Admin Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Column 1: Add OR Edit Existing Company & Custom Requirements Form */}
        <SpotlightCard as="section" className="xl:col-span-7 p-6 sm:p-8">
          <form onSubmit={handleCreateOrUpdateCompanyOpp} className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-900/[0.07] dark:border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 arch-frame bg-emerald-600/15 dark:bg-[#00E5B0]/15 text-emerald-700 dark:text-[#00E5B0] flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {isAr
                      ? '1. تسجيل أو تعديل بيانات الشركة والاحتياجات بالاتفاق'
                      : '1. Register or Edit Company, Role & Agreed Requirements'}
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    {isAr
                      ? 'ينشر ويُحدّث الموبايل فوراً ويجهّز رسائل الإيميل الذكية للشركة (بدون بوابة خارجية)'
                      : 'Updates the Phone App immediately & drives AI-managed company emails'}
                  </p>
                </div>
              </div>

              <select
                aria-label={isAr ? 'اختر إضافة جديدة أو تعديل شركة قائمة' : 'Create new or edit existing company'}
                value={selectedOppToEditId}
                onChange={(e) => loadOppIntoForm(e.target.value)}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900/[0.05] dark:bg-[#0D1322] border border-slate-900/10 dark:border-white/15 text-slate-900 dark:text-slate-100"
              >
                <option value="new">
                  {isAr ? '+ إضافة شركة وفرصة جديدة' : '+ Add New Company & Role'}
                </option>
                {opportunities.map((opp) => (
                  <option key={opp.id} value={opp.id}>
                    {isAr ? `تعديل: ${opp.companyDisplayName}` : `Edit: ${opp.companyDisplayName}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Company Core Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'اسم الشركة المعتمد *' : 'Company Display Name *'}
                </span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/10"
                />
              </label>

              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'بريد الشركة لإرسال المتقدمين *' : 'Company HR Email (Brevo) *'}
                </span>
                <input
                  type="email"
                  dir="ltr"
                  required
                  value={companyEmail}
                  onChange={(e) => setCompanyEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/10"
                />
              </label>

              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'عنوان التدريب (عربي)' : 'Role Title (Arabic)'}
                </span>
                <input
                  type="text"
                  value={titleAr}
                  onChange={(e) => setTitleAr(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/10"
                />
              </label>

              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'عنوان التدريب (English) *' : 'Role Title (English) *'}
                </span>
                <input
                  type="text"
                  dir="ltr"
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/10"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'المجال' : 'Track'}
                </span>
                <select
                  value={field}
                  onChange={(e) =>
                    setField(e.target.value as 'software' | 'design' | 'data')
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900/[0.04] dark:bg-[#0D1322] border border-slate-900/10 dark:border-white/10"
                >
                  <option value="software">{isAr ? 'برمجة Software' : 'Software'}</option>
                  <option value="design">{isAr ? 'تصميم UI/UX' : 'Design'}</option>
                  <option value="data">{isAr ? 'بيانات Data/AI' : 'Data/AI'}</option>
                </select>
              </label>

              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'المنطقة (مصر)' : 'City / Area'}
                </span>
                <input
                  type="text"
                  value={isAr ? areaAr : areaEn}
                  onChange={(e) =>
                    isAr ? setAreaAr(e.target.value) : setAreaEn(e.target.value)
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/10"
                />
              </label>

              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'المقاعد' : 'Seats'}
                </span>
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={seatsTotal}
                  onChange={(e) => setSeatsTotal(Number(e.target.value) || 10)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/10"
                />
              </label>

              <label className="space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'المدة (أسابيع)' : 'Weeks'}
                </span>
                <input
                  type="number"
                  min={2}
                  max={52}
                  value={durationWeeks}
                  onChange={(e) => setDurationWeeks(Number(e.target.value) || 8)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/10"
                />
              </label>
            </div>

            {/* Category Separation, Guarantee & HR Email Mode */}
            <div className="p-4 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.06] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {isAr ? 'تصنيف الفرصة (فصل الشركات عن الأكاديميات)' : 'Listing Category (Explicit Separation)'}
                  </span>
                  <select
                    value={opportunityKind}
                    onChange={(e) => {
                      const nextKind = e.target.value as OpportunityCategoryKind;
                      setOpportunityKind(nextKind);
                      setIsPaidTraining(nextKind === 'paid_academy');
                      if (nextKind === 'paid_academy') {
                        setHasReplacementGuarantee(false);
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0D1322] border border-slate-900/10 dark:border-white/10"
                  >
                    <option value="company_internship">
                      {isAr ? 'تدريب شركة (مجاني للطالب)' : 'Company Internship (Free)'}
                    </option>
                    <option value="entry_job">
                      {isAr ? 'وظيفة خريج (Junior / Entry)' : 'Entry-Level Job (Graduates)'}
                    </option>
                    <option value="paid_academy">
                      {isAr ? 'أكاديمية / معسكر مدفوع (Paid Academy)' : 'Paid Academy / Bootcamp'}
                    </option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {isAr ? 'وضع إيميلات HR المجانية (Brevo)' : 'HR Email Dispatch Mode (Brevo Free)'}
                  </span>
                  <select
                    value={hrDigestMode}
                    onChange={(e) =>
                      setHrDigestMode(e.target.value as 'instant' | 'daily_digest')
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0D1322] border border-slate-900/10 dark:border-white/10"
                  >
                    <option value="instant">
                      {isAr ? 'إرسال فوري لكل متقدم (Instant + 1-Click)' : 'Instant per Applicant (1-Click HMAC)'}
                    </option>
                    <option value="daily_digest">
                      {isAr ? 'ملخص يومي مجمّع 6 مساءً (Daily Digest)' : 'Daily Digest at 18:00 Cairo (Anti-Flood)'}
                    </option>
                  </select>
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasReplacementGuarantee}
                    onChange={(e) => setHasReplacementGuarantee(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <span>
                    {isAr
                      ? 'تفعيل ضمان الاستبدال المجاني خلال 14 يوم للشركة (No-Show Protection)'
                      : '14-Day Free Replacement Guarantee for HR ($0 extra)'}
                  </span>
                </label>

                {isPaidTraining && (
                  <div className="flex items-center gap-2 text-xs">
                    <input
                      type="number"
                      min={100}
                      value={trainingFeeEgp}
                      onChange={(e) => setTrainingFeeEgp(Number(e.target.value) || 0)}
                      className="w-24 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0D1322] border border-slate-300 dark:border-white/10"
                    />
                    <span>EGP ×</span>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={commissionRatePct}
                      onChange={(e) => setCommissionRatePct(Number(e.target.value) || 0)}
                      className="w-16 px-2 py-1.5 rounded-lg bg-white dark:bg-[#0D1322] border border-slate-300 dark:border-white/10"
                    />
                    <span className="font-mono font-bold text-emerald-700 dark:text-[#00E5B0]">
                      = {Math.round((trainingFeeEgp * commissionRatePct) / 100)} EGP
                    </span>
                  </div>
                )}
              </div>

              <label className="block space-y-1 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {isAr
                    ? 'العنوان السري للفرع والمقابلة (يفتح للطالب بعد التقديم فقط)'
                    : 'Private Branch Address & Interview Note (Unlocked only after applying)'}
                </span>
                <input
                  type="text"
                  value={isAr ? branchAddressAr : branchAddressEn}
                  onChange={(e) =>
                    isAr
                      ? setBranchAddressAr(e.target.value)
                      : setBranchAddressEn(e.target.value)
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-[#0D1322] border border-slate-900/10 dark:border-white/10"
                />
              </label>
            </div>

            {/* Agreed Company Requirements Builder (Voice Note + Question + Eligibility) */}
            <div className="p-4 sm:p-5 rounded-2xl border border-emerald-500/30 bg-emerald-50/70 dark:bg-[#00E5B0]/[0.06] space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-[#00E5B0]">
                <Mic className="w-4 h-4" />
                <span>
                  {isAr
                    ? 'متطلبات الشركة الخاصة بالاتفاق (تظهر للطالب لتسليمها بعد التقديم)'
                    : 'Agreed Company Requirements (Displayed to Student Post-Apply)'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs">
                <label className="inline-flex items-center gap-2 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={voiceNoteRequired}
                    onChange={(e) => setVoiceNoteRequired(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <span>
                    {isAr
                      ? 'طلب Voice Note تعريفي بالإنجليزية'
                      : 'Require English Intro Voice Note'}
                  </span>
                </label>

                {voiceNoteRequired && (
                  <label className="inline-flex items-center gap-1.5">
                    <span>{isAr ? 'المدة القصوى:' : 'Max Sec:'}</span>
                    <select
                      value={voiceNoteMaxSec}
                      onChange={(e) => setVoiceNoteMaxSec(Number(e.target.value))}
                      className="px-2 py-1 rounded-lg bg-white dark:bg-[#0D1322] border border-emerald-500/30"
                    >
                      <option value={30}>30s</option>
                      <option value={45}>45s</option>
                      <option value={60}>60s</option>
                      <option value={90}>90s</option>
                    </select>
                  </label>
                )}

                <label className="inline-flex items-center gap-2 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={portfolioLinkRequired}
                    onChange={(e) => setPortfolioLinkRequired(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600"
                  />
                  <span>{isAr ? 'إلزام رابط GitHub / بورتفوليو' : 'Require GitHub / Portfolio'}</span>
                </label>
              </div>

              {voiceNoteRequired && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <label className="space-y-1">
                    <span className="font-semibold">
                      {isAr ? 'تعليمات الـ Voice Note (عربي)' : 'Voice Note Prompt (AR)'}
                    </span>
                    <input
                      type="text"
                      value={voiceNotePromptAr}
                      onChange={(e) => setVoiceNotePromptAr(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0D1322] border border-emerald-500/25"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold">
                      {isAr ? 'تعليمات الـ Voice Note (EN)' : 'Voice Note Prompt (EN)'}
                    </span>
                    <input
                      type="text"
                      dir="ltr"
                      value={voiceNotePromptEn}
                      onChange={(e) => setVoiceNotePromptEn(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0D1322] border border-emerald-500/25"
                    />
                  </label>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <label className="space-y-1">
                  <span className="font-semibold">
                    {isAr ? 'سؤال إضافي من الشركة (اختياري)' : 'Custom Company Question'}
                  </span>
                  <input
                    type="text"
                    value={isAr ? customQuestionAr : customQuestionEn}
                    onChange={(e) =>
                      isAr
                        ? setCustomQuestionAr(e.target.value)
                        : setCustomQuestionEn(e.target.value)
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0D1322] border border-emerald-500/25"
                  />
                </label>

                <label className="space-y-1">
                  <span className="font-semibold">
                    {isAr ? 'المؤهلون للتقديم (طالب أم خريج)' : 'Eligible Status'}
                  </span>
                  <select
                    value={targetStatus}
                    onChange={(e) =>
                      setTargetStatus(
                        e.target.value as 'all' | 'students_only' | 'graduates_only'
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0D1322] border border-emerald-500/25"
                  >
                    <option value="all">{isAr ? 'طلاب وخريجون (مصر)' : 'Students & Graduates'}</option>
                    <option value="students_only">{isAr ? 'طلاب الجامعات فقط' : 'Students Only'}</option>
                    <option value="graduates_only">{isAr ? 'الخريجون فقط' : 'Graduates Only'}</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="relative arch-frame inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-[#00E5B0] dark:to-[#10B981] text-white dark:text-[#04110D] shadow-lg"
              >
                <CelebrationBurst active={publishedToast} />
                <Plus className="w-4 h-4" />
                <span>
                  {selectedOppToEditId !== 'new'
                    ? isAr
                      ? 'حفظ تعديلات الشركة وتحديث التطبيق فوراً (بدون App Update)'
                      : 'Save Company Changes Live (Zero App Update)'
                    : isAr
                      ? 'نشر الشركة والمتطلبات فوراً (بدون App Update)'
                      : 'Publish Live Now (Zero App Update)'}
                </span>
              </motion.button>

              {publishedToast && (
                <span className="text-xs font-bold text-emerald-700 dark:text-[#00E5B0] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {selectedOppToEditId !== 'new'
                      ? isAr
                        ? 'تم حفظ تعديلات الشركة وتحديث الموبايل والـ AI فوراً!'
                        : 'Company changes saved live & AI re-ranked silently!'
                      : isAr
                        ? 'تم النشر في الموبايل + حدّث AI الترشيحات تلقائياً!'
                        : 'Published to Phone App + AI re-ranked silently!'}
                  </span>
                </span>
              )}
            </div>
          </form>
        </SpotlightCard>

        {/* Column 2: Applications Queue + AI Company Email Status + English Voice Note Review */}
        <SpotlightCard as="section" className="xl:col-span-5 p-6 space-y-5">
          <div className="space-y-2 pb-3 border-b border-slate-900/[0.07] dark:border-white/[0.08]">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {isAr
                ? '2. الطلبات الواردة، إيميلات AI للشركات، وملف الـ Voice Note'
                : '2. Live Applications, AI Company Emails & Voice Notes'}
            </h2>
            <p className="text-[11px] text-slate-500">
              {isAr
                ? 'يتولى AI مراسلة الشركة بالإيميل وقراءة ردها وتحديث الطالب تلقائياً بدون Update.'
                : 'AI handles company outreach emails, parses HR replies, & adapts recommendations live.'}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-mono">
              <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-[#00E5B0] font-semibold">
                {isAr ? 'Brevo 300/d + Resend 100/d Failover (~400/d $0)' : 'Brevo 300/d + Resend 100/d (~400/d $0)'}
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-slate-900/[0.05] dark:bg-white/[0.06] text-slate-600 dark:text-slate-300">
                {isAr ? 'R2 10GB Ready · Edge Cache 60s' : 'R2 10GB Ready · Edge Cache 60s'}
              </span>
            </div>
          </div>

          <input
            type="text"
            value={adminNote}
            onChange={(e) => setAdminNote(e.target.value)}
            placeholder={
              isAr
                ? 'ملاحظة اختيارية للرد على الطالب (يستوعبها AI)...'
                : 'Optional feedback note for student (read by AI)...'
            }
            className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] border border-slate-900/10 dark:border-white/10"
          />

          <div className="space-y-3 max-h-[540px] overflow-y-auto">
            {applications.map((app) => {
              const opp = opportunities.find((o) => o.id === app.oppId);
              if (!opp) return null;
              return (
                <div
                  key={app.id}
                  className="p-4 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/[0.06] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {opp.companyDisplayName} — {isAr ? opp.titleAr : opp.titleEn}
                    </span>
                    <span dir="ltr" className="font-mono text-[11px] font-bold text-emerald-700 dark:text-[#00E5B0]">
                      {app.trackingCode}
                    </span>
                  </div>

                  {/* Student University + Verified Badge + Practical HR Strip */}
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div>
                        <strong>{studentProfile.fullName}</strong> ·{' '}
                        {studentProfile.academicStatus === 'graduate'
                          ? isAr
                            ? 'خريج'
                            : 'Graduate'
                          : isAr
                            ? 'طالب'
                            : 'Student'}{' '}
                        ({studentProfile.academicOrGradYear})
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          studentProfile.universityVerified === 'verified_edu_email' ||
                          studentProfile.universityVerified === 'verified_id_card'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-[#00E5B0]'
                            : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {studentProfile.universityVerified === 'verified_edu_email'
                          ? isAr
                            ? 'موثّق .edu.eg ✓'
                            : '.edu.eg Verified ✓'
                          : studentProfile.universityVerified === 'verified_id_card'
                            ? isAr
                              ? 'كارنيه موثّق ✓'
                              : 'ID Verified ✓'
                            : isAr
                              ? 'قيد التوثيق'
                              : 'Unverified'}
                      </span>
                    </div>
                    <div className="text-emerald-700 dark:text-[#00E5B0] font-semibold">
                      {isAr ? studentUni.nameAr : studentUni.nameEn}
                    </div>
                    <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                      <span>{isAr ? studentProfile.governorateAr : studentProfile.governorateEn}</span>
                      <span>·</span>
                      <span>{isAr ? studentProfile.availabilityAr : studentProfile.availabilityEn}</span>
                      {studentProfile.gpaOptional && (
                        <>
                          <span>·</span>
                          <span>GPA {studentProfile.gpaOptional}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Submitted Voice Note Preview */}
                  {app.requirementSubmission?.voiceNoteSubmitted ? (
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-[11px] flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-[#00E5B0]">
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>
                          {isAr
                            ? `Voice Note بالإنجليزية (${app.requirementSubmission.voiceNoteDurationSec ?? 42}ث)`
                            : `English Voice Note (${app.requirementSubmission.voiceNoteDurationSec ?? 42}s)`}
                        </span>
                      </span>
                      <span dir="ltr" className="font-mono text-[10px] opacity-80">
                        {app.requirementSubmission.voiceNoteFileName}
                      </span>
                    </div>
                  ) : (
                    opp.agreedRequirements.voiceNoteRequired && (
                      <div className="text-[10px] text-amber-600 dark:text-amber-300">
                        {isAr
                          ? 'بانتظار تسجيل الطالب للـ Voice Note بالإنجليزية...'
                          : 'Awaiting student English Voice Note submission...'}
                      </div>
                    )
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-slate-200 dark:bg-white/10">
                      {app.status}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {onApproveStudentUniversity &&
                        studentProfile.universityVerified !== 'verified_edu_email' &&
                        studentProfile.universityVerified !== 'verified_id_card' && (
                          <button
                            type="button"
                            onClick={onApproveStudentUniversity}
                            className="px-2.5 py-1 rounded-lg bg-violet-600 text-white text-[10px] font-bold"
                          >
                            {isAr ? 'توثيق الكارنيه' : 'Verify ID'}
                          </button>
                        )}
                      {onReportNoShowAndReplace && opp.hasReplacementGuarantee && (
                        <button
                          type="button"
                          onClick={() => onReportNoShowAndReplace(app.id)}
                          className="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[10px] font-bold"
                        >
                          {isAr ? 'استبدال 14 يوم' : '14d Replace'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          onAdminUpdateAppStatus(app.id, 'interview_scheduled', adminNote)
                        }
                        className="px-2.5 py-1 rounded-lg bg-sky-600 text-white text-[10px] font-bold"
                      >
                        {isAr ? 'مقابلة' : 'Interview'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onAdminUpdateAppStatus(app.id, 'accepted', adminNote)
                        }
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold"
                      >
                        {isAr ? 'قبول' : 'Accept'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onAdminUpdateAppStatus(app.id, 'rejected', adminNote)
                        }
                        className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-bold"
                      >
                        {isAr ? 'اعتذار' : 'Decline'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
};
