import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  Briefcase,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  Mic,
  Moon,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Unlock,
  User,
  Volume2,
  WifiOff,
  X,
} from 'lucide-react';
import {
  EGYPT_UNIVERSITIES,
  INITIAL_MOBILE_DOCS,
  INITIAL_MOBILE_PROJECTS,
  INITIAL_STUDENT_PROFILE,
  type AiAdaptationLogItem,
  type EgyptianUniversityCategory,
  type MobileSampleApplication,
  type MobileSampleDoc,
  type MobileSampleNotification,
  type MobileSampleOpportunity,
  type MobileSampleProjectCard,
  type StudentRegistrationProfile,
} from '../data/mobilePreviewData';
import type { BrandConfig, Language } from '../types/handoff';
import type { MobileSimulatorPreferences } from '../utils/userSettingsStorage';
import { resolveBrandTokens } from '../utils/promptBuilder';
import {
  ArchDivider,
  ArchEmptyIllustration,
  AuraArchSvg,
  BuiltWithAuraCredit,
  CelebrationBurst,
  CvBrandMark,
} from './CvBrandMark';
import { SpotlightCard } from './SpotlightCard';
import { PostLaunchUpdateGuide } from './PostLaunchUpdateGuide';

interface MobilePreviewSectionProps {
  lang: Language;
  brandConfig: BrandConfig;
  mobilePrefs: MobileSimulatorPreferences;
  onChangeMobilePrefs: React.Dispatch<
    React.SetStateAction<MobileSimulatorPreferences>
  >;
  opportunities: MobileSampleOpportunity[];
  onChangeOpportunities: React.Dispatch<
    React.SetStateAction<MobileSampleOpportunity[]>
  >;
  applications: MobileSampleApplication[];
  onChangeApplications: React.Dispatch<
    React.SetStateAction<MobileSampleApplication[]>
  >;
  notifications: MobileSampleNotification[];
  onChangeNotifications: React.Dispatch<
    React.SetStateAction<MobileSampleNotification[]>
  >;
  studentProfile: StudentRegistrationProfile;
  onChangeStudentProfile: React.Dispatch<
    React.SetStateAction<StudentRegistrationProfile>
  >;
  aiLogs: AiAdaptationLogItem[];
  onAppendAiLog: (
    triggerAr: string,
    triggerEn: string,
    effectAr: string,
    effectEn: string
  ) => void;
  currentAppVersion: string;
  pendingCodeUpdateVersion: string | null;
  onTriggerCodeUpdateRelease: () => void;
  onApplyCodeUpdate: () => void;
  onJumpToAdmin: () => void;
  onResetLiveDemo: () => void;
}

type PhoneTab = 'explore' | 'applied' | 'docs' | 'account';
type PhoneOverlay =
  | 'none'
  | 'auth'
  | 'detail'
  | 'settings'
  | 'notifications'
  | 'company_email_dispatch'
  | 'company_email_reply';
type FeedStateMode = 'normal' | 'loading' | 'empty' | 'error';

type ScenarioId =
  | 'splash'
  | 'auth'
  | 'explore_normal'
  | 'explore_loading'
  | 'explore_empty'
  | 'explore_error'
  | 'detail_locked'
  | 'detail_unlocked'
  | 'notifications'
  | 'portfolio'
  | 'company_email_dispatch'
  | 'company_email_reply'
  | 'docs'
  | 'settings';

function generateSafeTrackingCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'TR-';
  for (let i = 0; i < 6; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}

interface PhoneToggleSwitchProps {
  checked: boolean;
  onToggle: () => void;
  label: string;
  phoneDark: boolean;
}

const PhoneToggleSwitch: React.FC<PhoneToggleSwitchProps> = ({
  checked,
  onToggle,
  label,
  phoneDark,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={onToggle}
    className={`relative w-11 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
      checked
        ? phoneDark
          ? 'bg-[#00E5B0] justify-end'
          : 'bg-emerald-600 justify-end'
        : phoneDark
          ? 'bg-white/15 justify-start'
          : 'bg-slate-300 justify-start'
    }`}
  >
    <motion.span
      layout
      transition={{ type: 'spring', stiffness: 520, damping: 32 }}
      className={`w-5 h-5 rounded-full shadow-sm block ${
        checked && phoneDark ? 'bg-[#04110D]' : 'bg-white'
      }`}
    />
  </button>
);

export const MobilePreviewSection: React.FC<MobilePreviewSectionProps> = ({
  lang,
  brandConfig,
  mobilePrefs,
  onChangeMobilePrefs,
  opportunities,
  onChangeOpportunities: setOpportunities,
  applications,
  onChangeApplications: setApplications,
  notifications,
  onChangeNotifications: setNotifications,
  studentProfile,
  onChangeStudentProfile: setStudentProfile,
  aiLogs,
  onAppendAiLog,
  currentAppVersion,
  pendingCodeUpdateVersion,
  onTriggerCodeUpdateRelease,
  onApplyCodeUpdate,
  onJumpToAdmin,
  onResetLiveDemo,
}) => {
  const isStudioAr = lang === 'ar';
  const brand = resolveBrandTokens(brandConfig);

  // Per-User Persisted Phone Simulator Preferences (English & Studio Light default)
  const {
    phoneLang,
    phoneDark,
    smoothMotionEnabled,
    jobAlertsEnabled,
    statusAlertsEnabled,
    idMaskReminderEnabled,
  } = mobilePrefs;

  const setPhoneLang = (next: Language | ((prev: Language) => Language)) =>
    onChangeMobilePrefs((prev) => ({
      ...prev,
      phoneLang: typeof next === 'function' ? next(prev.phoneLang) : next,
    }));
  const setPhoneDark = (next: boolean | ((prev: boolean) => boolean)) =>
    onChangeMobilePrefs((prev) => ({
      ...prev,
      phoneDark: typeof next === 'function' ? next(prev.phoneDark) : next,
    }));
  const setSmoothMotionEnabled = (next: boolean | ((prev: boolean) => boolean)) =>
    onChangeMobilePrefs((prev) => ({
      ...prev,
      smoothMotionEnabled:
        typeof next === 'function' ? next(prev.smoothMotionEnabled) : next,
    }));
  const setJobAlertsEnabled = (next: boolean | ((prev: boolean) => boolean)) =>
    onChangeMobilePrefs((prev) => ({
      ...prev,
      jobAlertsEnabled:
        typeof next === 'function' ? next(prev.jobAlertsEnabled) : next,
    }));
  const setStatusAlertsEnabled = (next: boolean | ((prev: boolean) => boolean)) =>
    onChangeMobilePrefs((prev) => ({
      ...prev,
      statusAlertsEnabled:
        typeof next === 'function' ? next(prev.statusAlertsEnabled) : next,
    }));
  const setIdMaskReminderEnabled = (next: boolean | ((prev: boolean) => boolean)) =>
    onChangeMobilePrefs((prev) => ({
      ...prev,
      idMaskReminderEnabled:
        typeof next === 'function' ? next(prev.idMaskReminderEnabled) : next,
    }));

  const [phoneSplash, setPhoneSplash] = useState<boolean>(false);
  const [splashStage, setSplashStage] = useState<'aura' | 'morph'>('aura');

  const [activeScenario, setActiveScenario] = useState<ScenarioId>('explore_normal');
  const [activeTab, setActiveTab] = useState<PhoneTab>('explore');
  const [overlay, setOverlay] = useState<PhoneOverlay>('none');
  const [feedMode, setFeedMode] = useState<FeedStateMode>('normal');
  const [selectedOppId, setSelectedOppId] = useState<string>('opp-1');

  const [legalPreviewOpen, setLegalPreviewOpen] = useState<boolean>(false);

  // Local Simulator Docs / Portfolio State
  const [docs, setDocs] = useState<MobileSampleDoc[]>(INITIAL_MOBILE_DOCS);
  const [projects, setProjects] = useState<MobileSampleProjectCard[]>(
    INITIAL_MOBILE_PROJECTS
  );
  const [docsSubView, setDocsSubView] = useState<'vault' | 'portfolio'>('vault');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [fieldFilter, setFieldFilter] = useState<string>('all');

  // Auth / Consent v1.1 + Egypt University Registration State
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'consent'>('signup');
  const [uniQuery, setUniQuery] = useState<string>('');
  const [uniCategoryFilter, setUniCategoryFilter] = useState<
    'all' | EgyptianUniversityCategory
  >('all');
  const [consentScreenChecked, setConsentScreenChecked] = useState<boolean>(false);
  const [shareConsent, setShareConsent] = useState<boolean>(false);
  const [editingAccountAcademic, setEditingAccountAcademic] = useState<boolean>(true);
  const [accountUniQuery, setAccountUniQuery] = useState<string>('');

  // Apply Bottom Sheet + Post-Apply English Voice Note Requirements State
  const [applySheetOpen, setApplySheetOpen] = useState<boolean>(false);
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>(['doc-1', 'doc-2']);
  const [justSubmittedCode, setJustSubmittedCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isRecordingVoice, setIsRecordingVoice] = useState<boolean>(false);
  const [voiceSecondsRecorded, setVoiceSecondsRecorded] = useState<number>(0);
  const [voiceNoteAttachedName, setVoiceNoteAttachedName] = useState<string | null>(
    null
  );
  const [reqPortfolioInput, setReqPortfolioInput] = useState<string>(
    'https://github.com/sara-cu/flutter-commerce'
  );
  const [reqAnswerInput, setReqAnswerInput] = useState<string>('');
  const [reqSavedBanner, setReqSavedBanner] = useState<boolean>(false);

  // Docs & AI-2 Project Analyzer State
  const [addDocOpen, setAddDocOpen] = useState<boolean>(false);
  const [oneClickEmailDecision, setOneClickEmailDecision] = useState<
    'interview' | 'shortlist' | 'decline' | null
  >(null);
  const [oneClickReplayBlocked, setOneClickReplayBlocked] = useState<boolean>(false);
  const [cvSummaryPreviewOpen, setCvSummaryPreviewOpen] = useState<boolean>(false);
  const [newDocTitle, setNewDocTitle] = useState<string>('');
  const [idMaskAttested, setIdMaskAttested] = useState<boolean>(false);
  const [newProjTitle, setNewProjTitle] = useState<string>('');

  // AI-Managed Company Email & Auto HR Reply Parser State
  const [signedUrlToast, setSignedUrlToast] = useState<string | null>(null);
  const [companyDecision, setCompanyDecision] = useState<'none' | 'accepted' | 'rejected'>('none');
  const [companyEmailReplyDraft, setCompanyEmailReplyDraft] = useState<string>(
    'Hi CV Team, we reviewed Sara’s SQL dashboard and crisp 38s English voice intro. We would like to accept her for the Summer Data Analyst cohort!'
  );

  // Account Deletion Confirmation Modal inside Settings
  const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState<string>('');
  const [deletedBanner, setDeletedBanner] = useState<boolean>(false);

  const isPhoneAr = phoneLang === 'ar';
  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  // Simulated Voice Note Live Timer (up to 60s)
  useEffect(() => {
    if (!isRecordingVoice) return;
    const timer = window.setInterval(() => {
      setVoiceSecondsRecorded((s) => (s >= 60 ? 60 : s + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecordingVoice]);

  // 3.5s NO-SKIP Aura Arch Draw -> Arch Portal Morph into Bright/Dark CV Intro inside Phone
  useEffect(() => {
    if (!phoneSplash) return;
    setSplashStage('aura');
    const tMorph = window.setTimeout(() => setSplashStage('morph'), 1800);
    return () => window.clearTimeout(tMorph);
  }, [phoneSplash]);

  useEffect(() => {
    if (!phoneSplash || splashStage !== 'morph') return;
    const tDone = window.setTimeout(() => setPhoneSplash(false), 1700);
    return () => window.clearTimeout(tDone);
  }, [phoneSplash, splashStage]);

  const handleSelectScenario = (scenario: ScenarioId) => {
    setActiveScenario(scenario);
    setApplySheetOpen(false);
    setJustSubmittedCode(null);
    setSignedUrlToast(null);
    setLegalPreviewOpen(false);
    setDeletedBanner(false);
    setReqSavedBanner(false);

    switch (scenario) {
      case 'splash':
        setOverlay('none');
        setActiveTab('explore');
        setFeedMode('normal');
        setPhoneSplash(true);
        break;
      case 'auth':
        setPhoneSplash(false);
        setOverlay('auth');
        setAuthMode('signup');
        break;
      case 'explore_normal':
        setPhoneSplash(false);
        setOverlay('none');
        setActiveTab('explore');
        setFeedMode('normal');
        setSearchQuery('');
        setFieldFilter('all');
        break;
      case 'explore_loading':
        setPhoneSplash(false);
        setOverlay('none');
        setActiveTab('explore');
        setFeedMode('loading');
        break;
      case 'explore_empty':
        setPhoneSplash(false);
        setOverlay('none');
        setActiveTab('explore');
        setFeedMode('empty');
        break;
      case 'explore_error':
        setPhoneSplash(false);
        setOverlay('none');
        setActiveTab('explore');
        setFeedMode('error');
        break;
      case 'detail_locked':
        setPhoneSplash(false);
        setApplications((prev) => prev.filter((a) => a.oppId !== 'opp-1'));
        setSelectedOppId('opp-1');
        setOverlay('detail');
        break;
      case 'detail_unlocked':
        setPhoneSplash(false);
        setSelectedOppId('opp-3');
        setOverlay('detail');
        break;
      case 'notifications':
        setPhoneSplash(false);
        setOverlay('notifications');
        break;
      case 'portfolio':
        setPhoneSplash(false);
        setOverlay('none');
        setActiveTab('docs');
        setDocsSubView('portfolio');
        break;
      case 'company_email_dispatch':
        setPhoneSplash(false);
        setOverlay('company_email_dispatch');
        break;
      case 'company_email_reply':
        setPhoneSplash(false);
        setOverlay('company_email_reply');
        break;
      case 'docs':
        setPhoneSplash(false);
        setOverlay('none');
        setActiveTab('docs');
        setDocsSubView('vault');
        break;
      case 'settings':
        setPhoneSplash(false);
        setOverlay('settings');
        break;
    }
  };

  const selectedOpp =
    opportunities.find((o) => o.id === selectedOppId) ?? opportunities[0];
  const existingAppForSelected = applications.find(
    (a) => a.oppId === selectedOpp.id && a.status !== 'cancelled'
  );

  const filteredOpps = opportunities
    .filter((opp) => {
      if (fieldFilter !== 'all' && opp.field !== fieldFilter) return false;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        opp.titleAr.toLowerCase().includes(q) ||
        opp.titleEn.toLowerCase().includes(q) ||
        opp.companyDisplayName.toLowerCase().includes(q) ||
        opp.areaAr.toLowerCase().includes(q) ||
        opp.areaEn.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => Number(b.recommended) - Number(a.recommended));

  const handleOpenDetail = (oppId: string) => {
    setSelectedOppId(oppId);
    setJustSubmittedCode(null);
    setOverlay('detail');
  };

  const handleToggleDocShare = (docId: string) => {
    setSelectedDocIds((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
    );
  };

  const handleSubmitApplication = () => {
    if (!shareConsent || existingAppForSelected) return;
    const code = generateSafeTrackingCode();
    const newApp: MobileSampleApplication = {
      id: `app-${Date.now()}`,
      oppId: selectedOpp.id,
      trackingCode: code,
      status: 'submitted',
      sharedDocIds: selectedDocIds,
      appliedAtLabel: isPhoneAr ? 'الآن' : 'Just now',
    };
    setApplications((prev) => [newApp, ...prev]);
    setOpportunities((prev) =>
      prev.map((o) =>
        o.id === selectedOpp.id
          ? { ...o, seatsReserved: Math.min(o.seatsTotal, o.seatsReserved + 1) }
          : o
      )
    );
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        type: 'application_received',
        titleAr: `تم استلام طلبك (${code})`,
        titleEn: `Application Received (${code})`,
        bodyAr: `تم تقديم طلبك إلى ${selectedOpp.companyDisplayName} وحجز المقعد بنجاح.`,
        bodyEn: `Your application to ${selectedOpp.companyDisplayName} is confirmed.`,
        trackingCode: code,
        oppId: selectedOpp.id,
        read: false,
        timeLabelAr: 'الآن',
        timeLabelEn: 'Just now',
      },
      ...prev,
    ]);
    setApplySheetOpen(false);
    setJustSubmittedCode(code);
    setActiveScenario('detail_unlocked');
  };

  const handleCancelApplication = (appId: string, oppId: string) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: 'cancelled' } : a))
    );
    setOpportunities((prev) =>
      prev.map((o) =>
        o.id === oppId ? { ...o, seatsReserved: Math.max(0, o.seatsReserved - 1) } : o
      )
    );
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        type: 'application_received',
        titleAr: 'تم إلغاء الطلب وتحرير المقعد',
        titleEn: 'Application Cancelled · Seat Released',
        bodyAr: 'تم إلغاء طلبك بنجاح وتحرير المقعد وإغلاق تفاصيل الفرع.',
        bodyEn: 'Your application was cancelled, seat released, and private details locked.',
        oppId,
        read: false,
        timeLabelAr: 'الآن',
        timeLabelEn: 'Just now',
      },
      ...prev,
    ]);
    setJustSubmittedCode(null);
  };

  const handleProcessCompanyEmailReply = (forcedDecision?: 'accepted' | 'rejected') => {
    if (companyDecision !== 'none') return;
    const text = companyEmailReplyDraft.trim();
    const inferred: 'accepted' | 'rejected' =
      forcedDecision ??
      (/\b(pass|decline|reject|unfortunately|sorry|full|نعتذر|رفض)\b/i.test(text)
        ? 'rejected'
        : 'accepted');
    setCompanyDecision(inferred);
    setApplications((prev) =>
      prev.map((a) =>
        a.oppId === 'opp-3'
          ? {
              ...a,
              status: inferred,
              aiEmailStatus:
                inferred === 'accepted' ? 'replied_accepted' : 'replied_rejected',
              companyHrReplySnippet: text,
            }
          : a
      )
    );
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        type: inferred,
        titleAr:
          inferred === 'accepted'
            ? 'تهانينا! تم قبولك في Delta Analytics (عبر رد الإيميل)'
            : 'تحديث بخصوص طلبك في Delta Analytics',
        titleEn:
          inferred === 'accepted'
            ? 'Accepted at Delta Analytics!'
            : 'Update from Delta Analytics',
        bodyAr:
          inferred === 'accepted'
            ? 'استلم AI رد الشركة بالإيميل وأكّد قبولك للانضمام إلى التدريب.'
            : 'قرأ AI رد الشركة بالإيميل — استمر في تقوية سيرتك الذاتية والمهارات.',
        bodyEn:
          inferred === 'accepted'
            ? 'AI processed the HR email reply and confirmed your internship acceptance.'
            : 'AI processed the HR reply — keep strengthening your CV for upcoming tracks.',
        companyMessageAr:
          text ||
          (inferred === 'accepted'
            ? 'أهلاً بك في فريقنا!'
            : 'نتمنى لك كل التوفيق في الخطوات القادمة.'),
        companyMessageEn:
          text ||
          (inferred === 'accepted'
            ? 'Welcome to the team!'
            : 'Wishing you the best on your next opportunity.'),
        trackingCode: 'TR-4F7K2Q',
        oppId: 'opp-3',
        read: false,
        timeLabelAr: 'الآن',
        timeLabelEn: 'Just now',
      },
      ...prev,
    ]);
    onAppendAiLog(
      inferred === 'accepted'
        ? 'استيعاب AI لرد الشركة بالإيميل (قبول TR-4F7K2Q)'
        : 'استيعاب AI لرد الشركة بالإيميل (اعتذار TR-4F7K2Q)',
      `AI Email Agent parsed HR reply (${inferred})`,
      'ترجم AI الإيميل لقرار نهائي، أرسل إشعاراً للطالبة، وحدّث التوصيات بدون App Update.',
      'AI parsed email reply, sent Realtime alert & adapted rankings silently.'
    );
  };

  const handleStudentAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setStudentProfile((prev) => ({
          ...prev,
          avatarUrl: reader.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleToggleVoiceRecord = () => {
    if (isRecordingVoice) {
      setIsRecordingVoice(false);
      const dur = Math.max(12, voiceSecondsRecorded || 24);
      setVoiceSecondsRecorded(dur);
      setVoiceNoteAttachedName(`en_intro_${studentProfile.universityId}.m4a`);
    } else {
      setVoiceNoteAttachedName(null);
      setVoiceSecondsRecorded(1);
      setIsRecordingVoice(true);
    }
  };

  const handleSubmitCompanyRequirements = (e: React.FormEvent) => {
    e.preventDefault();
    if (!existingAppForSelected) return;
    if (
      selectedOpp.agreedRequirements.voiceNoteRequired &&
      !voiceNoteAttachedName
    ) {
      return;
    }
    const dur = Math.max(15, voiceSecondsRecorded || 34);
    const fname =
      voiceNoteAttachedName ?? `en_intro_${studentProfile.universityId}.m4a`;
    setApplications((prev) =>
      prev.map((a) =>
        a.id === existingAppForSelected.id
          ? {
              ...a,
              requirementSubmission: {
                voiceNoteSubmitted: selectedOpp.agreedRequirements.voiceNoteRequired,
                voiceNoteDurationSec: dur,
                voiceNoteFileName: fname,
                portfolioUrl: reqPortfolioInput.trim() || undefined,
                customAnswer: reqAnswerInput.trim() || undefined,
                submittedAtLabel: isPhoneAr ? 'الآن' : 'Just now',
              },
            }
          : a
      )
    );
    onAppendAiLog(
      `إرسال Voice Note بالإنجليزية لـ ${selectedOpp.companyDisplayName}`,
      `Submitted English Voice Note to ${selectedOpp.companyDisplayName}`,
      'جهّز AI رابط الـ Voice Note الآمن في إيميل الشركة وحدّث التوافق بدون تحديث.',
      'Attached 10m-signed English voice intro to AI Company Email & adapted silently.'
    );
    setReqSavedBanner(true);
    window.setTimeout(() => setReqSavedBanner(false), 2600);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore clipboard errors
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 1800);
  };

  const handleAddSampleDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocTitle.trim() || !idMaskAttested) return;
    const docTitle = newDocTitle.trim();
    const newDoc: MobileSampleDoc = {
      id: `doc-${Date.now()}`,
      type: 'project',
      titleAr: docTitle,
      titleEn: docTitle,
      meta: 'PDF · 1.2 MB · ID Masked',
    };
    setDocs((prev) => [newDoc, ...prev]);
    // AI runs automatically in the background on every uploaded project/document
    setProjects((prev) => [
      {
        id: `proj-auto-${Date.now()}`,
        titleAr: docTitle,
        titleEn: docTitle,
        summaryAr:
          'قيّمه AI تلقائياً في الخلفية واستخرج مهاراته لبناء البورتفوليو وترشيح الفرص.',
        summaryEn:
          'Silently evaluated by background AI: skills extracted to enrich portfolio & job suggestions.',
        skills: ['Architecture', 'Clean Code', 'Problem Solving'],
        followupQuestionsAr: [
          'كيف صممت هيكل المشروع ليعمل بسرعة ووضوح؟',
        ],
        followupQuestionsEn: [
          'How did you structure this project for maintainability and speed?',
        ],
        visibleToCompanies: true,
      },
      ...prev,
    ]);
    onAppendAiLog(
      `تقييم AI تلقائي لمستند: ${docTitle}`,
      `Auto AI evaluation on upload: ${docTitle}`,
      'حدّث AI البورتفوليو وترتيب الترشيحات في الخلفية بدون أي خيار يدوي.',
      'Background AI evaluated document, enriched portfolio, & updated suggestions silently.'
    );
    setNewDocTitle('');
    setIdMaskAttested(false);
    setAddDocOpen(false);
  };

  const handleAnalyzeProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim()) return;
    const title = newProjTitle.trim();
    setProjects((prev) => [
      {
        id: `proj-${Date.now()}`,
        titleAr: title,
        titleEn: title,
        summaryAr:
          'قيّمه AI تلقائياً في دماغه، استخرج المهارات، وبنى أسئلة الملكية والترشيحات.',
        summaryEn:
          'Silently assessed by AI: extracted verified skills, ownership follow-ups & job fit.',
        skills: ['TypeScript', 'PostgreSQL', 'REST APIs'],
        followupQuestionsAr: [
          'ما أصعب تحدٍ معماري واجهته أثناء بناء هذا المشروع؟',
        ],
        followupQuestionsEn: [
          'What was the hardest architectural trade-off in this build?',
        ],
        visibleToCompanies: true,
      },
      ...prev,
    ]);
    onAppendAiLog(
      `تحليل AI تلقائي لمشروع: ${title}`,
      `Autonomous AI assessment: ${title}`,
      'أضاف AI المهارات في البورتفوليو وكيّف اقتراحات التدريب تلقائياً.',
      'Background AI updated portfolio highlights and opportunity suggestions.'
    );
    setNewProjTitle('');
  };

  const handleResetDemo = () => {
    onResetLiveDemo();
    setDocs(INITIAL_MOBILE_DOCS);
    setProjects(INITIAL_MOBILE_PROJECTS);
    setSearchQuery('');
    setFieldFilter('all');
    setShareConsent(false);
    setConsentScreenChecked(false);
    setCompanyDecision('none');
    setCompanyEmailReplyDraft(
      'Hi CV Team, we reviewed Sara’s SQL dashboard and crisp 38s English voice intro. We would like to accept her for the Summer Data Analyst cohort!'
    );
    setApplySheetOpen(false);
    setJustSubmittedCode(null);
    setSignedUrlToast(null);
    setDeletedBanner(false);
    setDeleteConfirmText('');
    setDeleteModalOpen(false);
    setIsRecordingVoice(false);
    setVoiceSecondsRecorded(0);
    setVoiceNoteAttachedName(null);
    setOverlay('none');
    setActiveTab('explore');
    setDocsSubView('vault');
    setFeedMode('normal');
    setActiveScenario('explore_normal');
  };

  const scenariosList: {
    id: ScenarioId;
    groupAr: string;
    groupEn: string;
    labelAr: string;
    labelEn: string;
  }[] = [
    {
      id: 'splash',
      groupAr: 'الإطلاق والدخول',
      groupEn: 'Launch & Auth',
      labelAr: '01. المقدمة (built with AURA)',
      labelEn: '01. Splash (built with AURA)',
    },
    {
      id: 'auth',
      groupAr: 'الإطلاق والدخول',
      groupEn: 'Launch & Auth',
      labelAr: '02. التسجيل والموافقة v1.1',
      labelEn: '02. Sign Up & Consent v1.1',
    },
    {
      id: 'explore_normal',
      groupAr: 'الفرص و AI-1',
      groupEn: 'Feed & AI-1',
      labelAr: '03. الفرص + شارة مُرشّحة لك',
      labelEn: '03. Feed + Soft Recommended',
    },
    {
      id: 'explore_loading',
      groupAr: 'الفرص و AI-1',
      groupEn: 'Feed & AI-1',
      labelAr: '04. جاري التحميل (Skeleton)',
      labelEn: '04. Loading Shimmer',
    },
    {
      id: 'explore_empty',
      groupAr: 'الفرص و AI-1',
      groupEn: 'Feed & AI-1',
      labelAr: '05. لا توجد نتائج (Empty)',
      labelEn: '05. Empty Search State',
    },
    {
      id: 'explore_error',
      groupAr: 'الفرص و AI-1',
      groupEn: 'Feed & AI-1',
      labelAr: '06. انقطاع الإنترنت (Error)',
      labelEn: '06. Offline Error State',
    },
    {
      id: 'detail_locked',
      groupAr: 'التقديم والإلغاء',
      groupEn: 'Apply & Cancel',
      labelAr: '07. قبل التقديم (الفرع مقفول)',
      labelEn: '07. Locked Before Apply',
    },
    {
      id: 'detail_unlocked',
      groupAr: 'التقديم والإلغاء',
      groupEn: 'Apply & Cancel',
      labelAr: '08. بعد التقديم (مفتوح + إلغاء)',
      labelEn: '08. Unlocked + Cancel Seat',
    },
    {
      id: 'notifications',
      groupAr: 'الإشعارات (NOTIF-1)',
      groupEn: 'Notifications',
      labelAr: '09. الإشعارات وحالة القبول/الرفض',
      labelEn: '09. Notifications & Status Cards',
    },
    {
      id: 'portfolio',
      groupAr: 'المشاريع (AI-2)',
      groupEn: 'AI-2 Portfolio',
      labelAr: '10. محلل المشاريع والبورتفوليو',
      labelEn: '10. Project Analyzer & Portfolio',
    },
    {
      id: 'company_email_dispatch',
      groupAr: 'التواصل بالإيميل (AI-3)',
      groupEn: 'AI Email Agent',
      labelAr: '11. إيميل AI الذكي للشركة (Brevo)',
      labelEn: '11. AI Candidate Email to Company',
    },
    {
      id: 'company_email_reply',
      groupAr: 'التواصل بالإيميل (AI-3)',
      groupEn: 'AI Email Agent',
      labelAr: '12. تحليل رد الشركة بالإيميل (AI)',
      labelEn: '12. AI Auto-Parse HR Email Reply',
    },
    {
      id: 'docs',
      groupAr: 'المستندات والإعدادات',
      groupEn: 'Docs & Settings',
      labelAr: '13. المستندات وتعهد الرقم القومي',
      labelEn: '13. Docs & National ID Mask',
    },
    {
      id: 'settings',
      groupAr: 'المستندات والإعدادات',
      groupEn: 'Docs & Settings',
      labelAr: '14. الإعدادات، التحديث، وحذف الحساب',
      labelEn: '14. Settings, App Updates & Delete',
    },
  ];

  const getPhoneScreenTitle = () => {
    if (overlay === 'auth') return isPhoneAr ? 'تسجيل الدخول' : 'Sign In & Consent';
    if (overlay === 'detail') return isPhoneAr ? 'تفاصيل الفرصة' : 'Opportunity';
    if (overlay === 'settings') return isPhoneAr ? 'الإعدادات' : 'Settings';
    if (overlay === 'notifications') return isPhoneAr ? 'الإشعارات' : 'Notifications';
    if (overlay === 'company_email_dispatch')
      return isPhoneAr ? 'إيميل AI للشركة' : 'AI Company Email';
    if (overlay === 'company_email_reply')
      return isPhoneAr ? 'تحليل رد الشركة' : 'AI Reply Parser';
    if (activeTab === 'explore') return isPhoneAr ? 'الفرص المتاحة' : 'Explore';
    if (activeTab === 'applied') return isPhoneAr ? 'طلباتي' : 'Applied';
    if (activeTab === 'docs')
      return docsSubView === 'portfolio'
        ? isPhoneAr
          ? 'البورتفوليو (AI-2)'
          : 'Portfolio (AI-2)'
        : isPhoneAr
          ? 'المستندات'
          : 'Documents';
    return isPhoneAr ? 'حسابي' : 'Account';
  };

  const ForwardChevron = isPhoneAr ? ChevronLeft : ChevronRight;
  const phoneCardSurface = phoneDark
    ? 'bg-[#0F1422]/90 border border-white/[0.07] shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)]'
    : 'bg-white border border-slate-900/[0.06] shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)]';
  const phoneAccentText = phoneDark ? 'text-[#00E5B0]' : 'text-emerald-700';

  return (
    <div className="space-y-10">
      {/* Studio Split: Controls & All 12 Scenarios + Interactive Mobile Chassis */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_400px] gap-8 items-start">
        {/* Left/Start Column: Studio Controls + All 12 Scenarios */}
        <div className="space-y-6">
          <SpotlightCard as="section" className="p-6 sm:p-8 space-y-5">
            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-[#00E5B0]">
                {isStudioAr
                  ? 'معاينة حية لتصميم تطبيق الموبايل بكل الشاشات والحالات'
                  : 'Interactive Live Mobile Simulator Across 12 Scenarios'}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                {isStudioAr
                  ? 'تجربة تطبيق CV الحقيقية بكل سلاسة وحركة'
                  : 'Experience the Native CV App UI, Motion & Depth'}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed max-w-2xl">
                {isStudioAr
                  ? 'شغّل المقدمة المصممة من الصفر لشعار built with AURA، واختبر تصفح الفرص، رفع صورة البروفايل وتعديل الجامعة، التقديم بالـ Voice Note، وتواصل AI مع الشركات بالإيميل.'
                  : 'Inspect the 3.5s Aura Arch portal intro, profile photo + Egypt university editing, drag-ready Apply sheet with English Voice Note, and AI-managed company email outreach.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSelectScenario('splash')}
                className="arch-frame inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-[#00E5B0] dark:to-[#10B981] text-white dark:text-[#04110D] shadow-lg shadow-emerald-600/20 dark:shadow-[#00E5B0]/20 hover:brightness-105 transition-all whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4" />
                <span>
                  {isStudioAr
                    ? 'تشغيل المقدمة (built with AURA)'
                    : 'Play Intro (built with AURA)'}
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setPhoneDark((d) => !d)}
                className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-100/90 dark:bg-white/[0.06] text-slate-800 dark:text-slate-100 hover:bg-slate-200/80 dark:hover:bg-white/[0.1] transition-colors whitespace-nowrap shrink-0"
              >
                {phoneDark ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-violet-600" />
                )}
                <span>
                  {phoneDark
                    ? isStudioAr
                      ? 'وضع الهاتف: نهاري'
                      : 'Phone: Light'
                    : isStudioAr
                      ? 'وضع الهاتف: ليلي'
                      : 'Phone: Dark'}
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setPhoneLang((l) => (l === 'ar' ? 'en' : 'ar'))}
                className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold rounded-2xl border border-slate-900/10 dark:border-white/10 bg-slate-100/90 dark:bg-white/[0.06] text-slate-800 dark:text-slate-100 hover:bg-slate-200/80 dark:hover:bg-white/[0.1] transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-4 h-4 text-emerald-600 dark:text-[#00E5B0]" />
                <span>
                  {isPhoneAr
                    ? isStudioAr
                      ? 'لغة الهاتف: English'
                      : 'Phone: English'
                    : isStudioAr
                      ? 'لغة الهاتف: العربية'
                      : 'Phone: Arabic'}
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={onJumpToAdmin}
                className="inline-flex items-center gap-2 px-4 py-3 text-xs font-bold rounded-2xl border border-emerald-500/35 bg-emerald-500/10 text-emerald-800 dark:text-[#00E5B0] hover:bg-emerald-500/20 transition-colors whitespace-nowrap shrink-0"
              >
                <Building2 className="w-4 h-4" />
                <span>
                  {isStudioAr
                    ? 'إضافة شركة ومتطلبات (/admin)'
                    : 'Add Company & Rules (/admin)'}
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={onTriggerCodeUpdateRelease}
                className="inline-flex items-center gap-2 px-4 py-3 text-xs font-bold rounded-2xl border border-sky-500/35 bg-sky-500/10 text-sky-800 dark:text-sky-300 hover:bg-sky-500/20 transition-colors whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>
                  {pendingCodeUpdateVersion
                    ? isStudioAr
                      ? `زر Update ظاهر (${pendingCodeUpdateVersion})`
                      : `Update Visible (${pendingCodeUpdateVersion})`
                    : isStudioAr
                      ? 'إظهار زر Update (تحديث كود v1.2)'
                      : 'Show App Update (v1.2)'}
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleResetDemo}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-medium rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isStudioAr ? 'إعادة ضبط' : 'Reset'}</span>
              </motion.button>
            </div>
          </SpotlightCard>

          {/* All 12 Scenarios Interactive Switcher */}
          <SpotlightCard as="section" delay={0.05} className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {isStudioAr
                  ? 'كل السيناريوهات وحالات الشاشات (14 سيناريو حي)'
                  : 'All 14 Mobile, AI & Portal Scenarios'}
              </h2>
              <span className="text-xs font-mono font-bold text-emerald-700 dark:text-[#00E5B0] tabular-nums whitespace-nowrap shrink-0">
                {scenariosList.findIndex((s) => s.id === activeScenario) + 1} /{' '}
                {scenariosList.length}
              </span>
            </div>

            <div className="grid grid-cols-2 xl:grid-cols-3 gap-2.5">
              {scenariosList.map((sc) => {
                const isSelected = activeScenario === sc.id;
                return (
                  <motion.button
                    key={sc.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSelectScenario(sc.id)}
                    className={`relative text-start p-3.5 rounded-2xl border transition-all overflow-hidden ${
                      isSelected
                        ? 'border-emerald-600/40 dark:border-[#00E5B0]/45 text-white dark:text-[#04110D] shadow-md shadow-emerald-600/15 dark:shadow-[#00E5B0]/15'
                        : 'border-slate-900/[0.06] dark:border-white/[0.06] bg-slate-50/90 dark:bg-white/[0.03] text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.07]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="scenario-active-highlight"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-600 dark:from-[#00E5B0] dark:to-[#10B981]"
                      />
                    )}
                    <div className="relative z-10">
                      <div
                        className={`text-[10px] font-semibold ${
                          isSelected
                            ? 'text-emerald-100 dark:text-[#04110D]/75'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {isStudioAr ? sc.groupAr : sc.groupEn}
                      </div>
                      <div className="text-xs font-bold mt-0.5 truncate">
                        {isStudioAr ? sc.labelAr : sc.labelEn}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </SpotlightCard>
        </div>

        {/* Right/End Column: Realistic Interactive Phone Chassis */}
        <div className="flex flex-col items-center">
          <div
            dir={isPhoneAr ? 'rtl' : 'ltr'}
            data-testid="phone-simulator-frame"
            className={`relative w-full max-w-[380px] h-[760px] rounded-[50px] border-[10px] overflow-hidden flex flex-col select-none transition-colors duration-300 ${
              phoneDark
                ? 'border-[#111520] ring-1 ring-white/15 shadow-[0_32px_70px_-18px_rgba(0,0,0,0.65)] bg-[#06070B] text-slate-100'
                : 'border-[#E2E8F0] ring-1 ring-slate-900/10 shadow-[0_28px_60px_-18px_rgba(15,23,42,0.16)] bg-[#F4F7FB] text-slate-900'
            }`}
          >
            {/* Subtle Ambient Drift Glow Inside Phone */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 ${
                phoneDark
                  ? 'bg-[radial-gradient(circle_at_85%_8%,rgba(0,229,176,0.09),transparent_42%),radial-gradient(circle_at_12%_88%,rgba(124,58,237,0.08),transparent_44%)]'
                  : 'bg-[radial-gradient(circle_at_85%_8%,rgba(16,185,129,0.10),transparent_45%),radial-gradient(circle_at_12%_88%,rgba(56,189,248,0.09),transparent_45%)]'
              }`}
            />

            {/* Phone Status Bar + Dynamic Island */}
            <div
              className={`relative z-20 shrink-0 px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-semibold ${
                phoneDark ? 'text-slate-200' : 'text-slate-900'
              }`}
            >
              <span dir="ltr" className="tabular-nums">
                9:41
              </span>
              <div
                aria-hidden="true"
                className="w-24 h-5 rounded-full bg-slate-900 border border-white/10"
              />
              <div dir="ltr" className="flex items-center gap-1.5 text-[10px] tabular-nums">
                <span>5G</span>
                <span className="inline-block w-4 h-2.5 rounded-[3px] border border-current p-[1px]">
                  <span className="block w-full h-full bg-current rounded-[1px]" />
                </span>
              </div>
            </div>

            {/* 3.5s NO-SKIP Intro Overlay Inside Phone (Light #FAFAFA Arch Draw -> Dark CV Portal Reveal) */}
            <AnimatePresence>
              {phoneSplash && (
                <motion.div
                  data-testid="phone-splash-overlay"
                  data-splash-phase={splashStage}
                  data-fallback-video="/assets/aistudio/aura-logo-mark-only-ribbon-light_caf897c8.webm"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute inset-0 z-40 overflow-hidden ${
                    splashStage === 'morph'
                      ? phoneDark
                        ? 'bg-[#06070B]'
                        : 'bg-[#F0FAF7]'
                      : 'bg-[#FAFAFA]'
                  }`}
                >
                  {/* Stage 1: Minimal #FAFAFA Aura Arch Self-Draw + "built with AURA" */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
                    <motion.div
                      aria-hidden="true"
                      initial={{ scale: 0.72, opacity: 0 }}
                      animate={{ scale: [0.78, 1.06, 1], opacity: [0, 0.9, 0.65] }}
                      transition={{ delay: 0.72, duration: 1.2, ease: 'easeOut' }}
                      className="pointer-events-none absolute w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(0,117,235,0.16)_0%,rgba(0,117,235,0.04)_48%,transparent_72%)]"
                    />
                    <div className="relative z-10 flex flex-col items-center">
                      <motion.div
                        initial={{ scale: 0.96 }}
                        animate={{ scale: splashStage === 'morph' ? 1.12 : 1 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <AuraArchSvg className="w-24 h-24" animated />
                      </motion.div>
                      <motion.div
                        dir="ltr"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.05, duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-5 text-[10px] font-medium tracking-[0.28em] uppercase text-[#515154]"
                      >
                        built with{' '}
                        <strong className="font-bold text-[#1D1D1F] tracking-[0.26em]">
                          {brand.companyName}
                        </strong>
                      </motion.div>
                    </div>
                  </div>

                  {/* Stage 2: Expanding Portal Reveal into Luminous Bright CV (or Dark when phoneDark is on) */}
                  {splashStage === 'morph' && (
                    <motion.div
                      initial={{ clipPath: 'circle(4% at 50% 46%)' }}
                      animate={{ clipPath: 'circle(145% at 50% 46%)' }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center ${
                        phoneDark ? 'bg-[#06070B]' : 'bg-[#F0FAF7]'
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 ${
                          phoneDark
                            ? 'bg-[radial-gradient(circle_at_50%_46%,rgba(0,229,176,0.18),rgba(124,58,237,0.1)_40%,transparent_70%)]'
                            : 'bg-[radial-gradient(circle_at_50%_44%,rgba(16,185,129,0.22),rgba(56,189,248,0.14)_38%,rgba(244,247,251,0.92)_74%)]'
                        }`}
                      />
                      <motion.div
                        initial={{ opacity: 0, scale: 0.86, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: 0.14, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-10 flex flex-col items-center gap-4"
                      >
                        <CvBrandMark
                          size={86}
                          forceDark={phoneDark}
                          className="drop-shadow-xl"
                        />
                        <div className="space-y-1">
                          <div
                            dir="ltr"
                            className={`font-display text-4xl font-extrabold tracking-tight ${
                              phoneDark ? 'text-white' : 'text-slate-900'
                            }`}
                          >
                            {brand.appName}
                          </div>
                          <div
                            dir="ltr"
                            className={`text-xs font-semibold tracking-[0.18em] uppercase ${
                              phoneDark ? 'text-[#00E5B0]' : 'text-emerald-700'
                            }`}
                          >
                            {brand.sloganEn}
                          </div>
                          {isPhoneAr && (
                            <div className={`text-xs ${phoneDark ? 'text-slate-400' : 'text-slate-600'}`}>
                              {brand.sloganAr}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Clean Glass Phone Top App Bar */}
            <header
              className={`relative z-10 shrink-0 h-13 px-4 flex items-center justify-between backdrop-blur-xl transition-colors ${
                phoneDark
                  ? 'bg-[#090B12]/80 border-b border-white/[0.06]'
                  : 'bg-white/85 border-b border-slate-900/[0.06]'
              }`}
            >
              {overlay !== 'none' ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setOverlay('none')}
                  aria-label={isPhoneAr ? 'رجوع' : 'Back'}
                  className={`min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-xl transition-colors ${
                    phoneDark
                      ? 'text-slate-200 hover:bg-white/[0.08]'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {isPhoneAr ? (
                    <ArrowRight className="w-5 h-5" />
                  ) : (
                    <ArrowLeft className="w-5 h-5" />
                  )}
                </motion.button>
              ) : (
                <div className="min-w-[42px] flex items-center">
                  <span
                    dir="ltr"
                    className={`font-display text-sm font-extrabold tracking-tight ${phoneAccentText}`}
                  >
                    {brand.appName}
                  </span>
                </div>
              )}

              <span className="font-display text-sm font-bold truncate">
                {getPhoneScreenTitle()}
              </span>

              <div className="min-w-[42px] flex items-center justify-end gap-0.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setOverlay('notifications')}
                  aria-label={isPhoneAr ? 'الإشعارات' : 'Notifications'}
                  className={`relative min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl transition-colors ${
                    overlay === 'notifications'
                      ? phoneAccentText
                      : phoneDark
                        ? 'text-slate-300 hover:bg-white/[0.08]'
                        : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Bell className="w-[17px] h-[17px]" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute top-1.5 end-1.5 min-w-[15px] h-[15px] px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                      {unreadNotifCount}
                    </span>
                  )}
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setOverlay('settings')}
                  aria-label={isPhoneAr ? 'الإعدادات' : 'Settings'}
                  className={`min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl transition-colors ${
                    overlay === 'settings'
                      ? phoneAccentText
                      : phoneDark
                        ? 'text-slate-300 hover:bg-white/[0.08]'
                        : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Settings className="w-[17px] h-[17px]" />
                </motion.button>
              </div>
            </header>

            {/* Visible App Update Button ONLY when Admin Ships Code/Feature Changes */}
            <AnimatePresence>
              {pendingCodeUpdateVersion && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="relative z-10 shrink-0 px-3 pt-2"
                >
                  <div className="px-3.5 py-2.5 rounded-2xl bg-sky-600 text-white flex items-center justify-between gap-2 shadow-md">
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold truncate">
                        {isPhoneAr
                          ? `تحديث جديد للبرنامج (${pendingCodeUpdateVersion})`
                          : `App Feature Update (${pendingCodeUpdateVersion})`}
                      </div>
                      <div className="text-[10px] opacity-85 truncate">
                        {isPhoneAr
                          ? 'تحسينات شكل ومميزات جديدة (الشركات تتحدث بدون هذا الزر)'
                          : 'UI/code release only (companies/decisions auto-sync)'}
                      </div>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={onApplyCodeUpdate}
                      className="px-3 py-1.5 rounded-xl bg-white text-sky-700 text-[11px] font-extrabold shrink-0 shadow-sm"
                    >
                      {isPhoneAr ? 'Update الآن' : 'Update'}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Phone Main Viewport */}
            <div className="relative z-10 flex-1 overflow-y-auto px-4 py-4 space-y-4">
              <AnimatePresence mode="wait">
                {/* OVERLAY: AUTH + EXPLICIT CONSENT */}
                {overlay === 'auth' && (
                  <motion.div
                    key={`auth-${authMode}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <div
                      className={`grid grid-cols-3 gap-1 p-1 rounded-2xl ${
                        phoneDark ? 'bg-white/[0.05]' : 'bg-slate-200/75'
                      }`}
                    >
                      {(
                        [
                          { id: 'signin', ar: 'دخول', en: 'Sign In' },
                          { id: 'signup', ar: 'حساب جديد', en: 'Sign Up' },
                          { id: 'consent', ar: 'الموافقة', en: 'Consent' },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setAuthMode(m.id)}
                          className={`py-2 text-[11px] font-semibold rounded-xl transition-all ${
                            authMode === m.id
                              ? phoneDark
                                ? 'bg-[#00E5B0] text-[#04110D] shadow-sm font-bold'
                                : 'bg-white text-slate-900 shadow-sm font-bold'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {isPhoneAr ? m.ar : m.en}
                        </button>
                      ))}
                    </div>

                    {authMode === 'consent' ? (
                      <div className={`p-5 rounded-3xl space-y-4 ${phoneCardSurface}`}>
                        <div className="flex items-center gap-3">
                          <div
                            className={`arch-frame w-10 h-10 flex items-center justify-center shrink-0 ${
                              phoneDark
                                ? 'bg-[#00E5B0]/15 text-[#00E5B0]'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            <ShieldCheck className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-sm font-bold leading-snug">
                              {isPhoneAr
                                ? 'موافقة مشاركة البيانات'
                                : 'Explicit Data Sharing Consent'}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {isPhoneAr ? 'غير محددة افتراضياً' : 'Unticked by default'}
                            </div>
                          </div>
                        </div>

                        <ul
                          className={`space-y-2 text-[11px] leading-relaxed list-disc list-inside ${
                            phoneDark ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          <li>
                            {isPhoneAr
                              ? 'تُشارك فقط المستندات التي تختارها مع الشركة التي تقدم لها.'
                              : 'Only shared with companies you explicitly apply to.'}
                          </li>
                          <li>
                            {isPhoneAr
                              ? 'النسخ المرسلة لأي شركة لا يمكن استرجاعها منها.'
                              : 'Copies previously sent to a company cannot be recalled.'}
                          </li>
                          <li>
                            {isPhoneAr
                              ? 'يمكنك سحب الموافقة لأي طلبات مستقبلية من الإعدادات.'
                              : 'Withdraw consent for future applications anytime in Settings.'}
                          </li>
                        </ul>

                        <label
                          className={`flex items-start gap-2.5 p-3.5 rounded-2xl text-[11px] cursor-pointer ${
                            phoneDark ? 'bg-white/[0.04]' : 'bg-slate-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={consentScreenChecked}
                            onChange={(e) =>
                              setConsentScreenChecked(e.target.checked)
                            }
                            className="w-4 h-4 mt-0.5 accent-emerald-500 shrink-0"
                          />
                          <span className="leading-relaxed">
                            {isPhoneAr
                              ? 'قرأت وفهمت شروط المشاركة (غير محددة افتراضياً) — إصدار v1.1'
                              : 'I consent to share selected files on apply — v1.1'}
                          </span>
                        </label>

                        <div
                          className={`flex items-start gap-2.5 p-3 rounded-2xl text-[11px] ${
                            phoneDark
                              ? 'bg-[#00E5B0]/10 text-emerald-100'
                              : 'bg-emerald-50 text-emerald-900'
                          }`}
                        >
                          <Sparkles className={`w-4 h-4 mt-0.5 shrink-0 ${phoneAccentText}`} />
                          <span className="leading-relaxed">
                            {isPhoneAr
                              ? 'يعمل الذكاء الاصطناعي تلقائياً في الخلفية لتقييم مشاريعك وترشيح أنسب التدريبات لك (بدون إرسال أي بيانات شخصية حساسة).'
                              : 'AI works automatically in the background to assess your projects & suggest best-fit internships (PII-scrubbed).'}
                          </span>
                        </div>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          disabled={!consentScreenChecked}
                          onClick={() => {
                            setShareConsent(true);
                            setOverlay('none');
                            setActiveTab('explore');
                          }}
                          className={`arch-frame w-full min-h-[48px] text-xs font-bold transition-all ${
                            consentScreenChecked
                              ? phoneDark
                                ? 'bg-[#00E5B0] text-[#04110D] shadow-lg shadow-[#00E5B0]/20'
                                : 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                              : phoneDark
                                ? 'bg-white/[0.06] text-slate-500 cursor-not-allowed'
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          {isPhoneAr
                            ? 'حفظ الموافقة v1.1 والمتابعة'
                            : 'Save Consent v1.1 & Browse'}
                        </motion.button>
                      </div>
                    ) : authMode === 'signup' ? (
                      <div className={`p-4 rounded-3xl space-y-3 ${phoneCardSurface}`}>
                        <div className="flex items-center justify-between gap-2.5">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <label className="relative cursor-pointer group shrink-0">
                              <div className="arch-frame w-12 h-14 overflow-hidden bg-gradient-to-br from-[#00E5B0] to-[#0075EB] text-[#04110D] font-extrabold text-xs flex items-center justify-center shadow-md">
                                {studentProfile.avatarUrl ? (
                                  <img
                                    src={studentProfile.avatarUrl}
                                    alt={studentProfile.fullName}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <Camera className="w-4 h-4" />
                                )}
                              </div>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleStudentAvatarChange}
                                className="sr-only"
                              />
                            </label>
                            <div className="min-w-0">
                              <div className="font-display text-sm font-bold truncate">
                                {isPhoneAr
                                  ? `إنشاء حساب في ${brand.appName}`
                                  : `Create ${brand.appName} Account`}
                              </div>
                              <div className={`text-[10px] font-semibold ${phoneAccentText}`}>
                                {isPhoneAr
                                  ? 'اضغط على القوس لرفع صورتك'
                                  : 'Tap arch to add profile photo'}
                              </div>
                            </div>
                          </div>
                          {studentProfile.avatarUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                setStudentProfile((prev) => ({
                                  ...prev,
                                  avatarUrl: undefined,
                                }))
                              }
                              className="text-[10px] text-rose-500 font-semibold shrink-0"
                            >
                              {isPhoneAr ? 'مسح' : 'Clear'}
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 gap-2 text-xs">
                          <input
                            type="text"
                            value={studentProfile.fullName}
                            onChange={(e) =>
                              setStudentProfile((prev) => ({
                                ...prev,
                                fullName: e.target.value,
                              }))
                            }
                            placeholder={isPhoneAr ? 'الاسم بالكامل' : 'Full Name'}
                            className={`w-full px-3 py-2 rounded-xl ${
                              phoneDark
                                ? 'bg-white/[0.05] text-white border border-white/10'
                                : 'bg-slate-50 text-slate-900 border border-slate-200'
                            }`}
                          />
                          <input
                            type="email"
                            dir="ltr"
                            value={studentProfile.email}
                            onChange={(e) =>
                              setStudentProfile((prev) => ({
                                ...prev,
                                email: e.target.value,
                              }))
                            }
                            placeholder="student@cu.edu.eg"
                            className={`w-full px-3 py-2 rounded-xl ${
                              phoneDark
                                ? 'bg-white/[0.05] text-white border border-white/10'
                                : 'bg-slate-50 text-slate-900 border border-slate-200'
                            }`}
                          />
                        </div>

                        {/* Step 1: Student vs Graduate BEFORE choosing Year */}
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold">
                            <GraduationCap className={`w-3.5 h-3.5 ${phoneAccentText}`} />
                            <span>
                              {isPhoneAr
                                ? '1. حدد وضعك الدراسي أولاً:'
                                : '1. Student or Graduate first:'}
                            </span>
                          </div>
                          <div
                            className={`grid grid-cols-2 gap-1 p-1 rounded-2xl ${
                              phoneDark ? 'bg-white/[0.05]' : 'bg-slate-100'
                            }`}
                          >
                            {(
                              [
                                {
                                  id: 'student',
                                  ar: 'طالب جامعي (حالي)',
                                  en: 'Current Student',
                                  defaultYear: 'الفرقة الثالثة / Year 3',
                                },
                                {
                                  id: 'graduate',
                                  ar: 'خريج (Graduate)',
                                  en: 'Fresh Graduate',
                                  defaultYear: 'دفعة 2025 / Class 2025',
                                },
                              ] as const
                            ).map((st) => {
                              const active = studentProfile.academicStatus === st.id;
                              return (
                                <button
                                  key={st.id}
                                  type="button"
                                  onClick={() =>
                                    setStudentProfile((prev) => ({
                                      ...prev,
                                      academicStatus: st.id,
                                      academicOrGradYear: st.defaultYear,
                                    }))
                                  }
                                  className={`py-2 px-2 text-[11px] font-bold rounded-xl transition-all ${
                                    active
                                      ? phoneDark
                                        ? 'bg-[#00E5B0] text-[#04110D]'
                                        : 'bg-emerald-600 text-white shadow-sm'
                                      : 'text-slate-500'
                                  }`}
                                >
                                  {isPhoneAr ? st.ar : st.en}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Step 2: Study Year or Graduation Year */}
                        <div className="space-y-1">
                          <div className="text-[11px] font-bold">
                            {studentProfile.academicStatus === 'student'
                              ? isPhoneAr
                                ? '2. اختر الفرقة الدراسية:'
                                : '2. Select Academic Year:'
                              : isPhoneAr
                                ? '2. اختر سنة التخرج:'
                                : '2. Select Graduation Year:'}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {(studentProfile.academicStatus === 'student'
                              ? [
                                  'الفرقة الأولى / Year 1',
                                  'الفرقة الثانية / Year 2',
                                  'الفرقة الثالثة / Year 3',
                                  'الفرقة الرابعة / Year 4',
                                  'الفرقة الخامسة / Year 5+',
                                ]
                              : [
                                  'دفعة 2026 / Class 2026',
                                  'دفعة 2025 / Class 2025',
                                  'دفعة 2024 / Class 2024',
                                  'دفعة 2023 / Class 2023',
                                  'دفعة 2022 / Class 2022',
                                ]
                            ).map((yr) => {
                              const active = studentProfile.academicOrGradYear === yr;
                              return (
                                <button
                                  key={yr}
                                  type="button"
                                  onClick={() =>
                                    setStudentProfile((prev) => ({
                                      ...prev,
                                      academicOrGradYear: yr,
                                    }))
                                  }
                                  className={`px-2.5 py-1 rounded-xl text-[10px] font-bold transition-colors ${
                                    active
                                      ? phoneDark
                                        ? 'bg-[#00E5B0]/25 text-[#00E5B0] ring-1 ring-[#00E5B0]'
                                        : 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-500'
                                      : phoneDark
                                        ? 'bg-white/[0.05] text-slate-300'
                                        : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {yr.split(' / ')[isPhoneAr ? 0 : 1]}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Step 3: Searchable List of Egyptian Universities ONLY */}
                        <div className="space-y-2 pt-1">
                          <div className="text-[11px] font-bold">
                            {isPhoneAr
                              ? '3. اختر جامعتك (داخل مصر فقط — حكومي / خاص / أهلي / دولي):'
                              : '3. Select Egyptian University (Egypt Only):'}
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {(
                              [
                                { id: 'all', ar: 'الكل', en: 'All' },
                                { id: 'public', ar: 'حكومية', en: 'Public' },
                                { id: 'private', ar: 'خاصة', en: 'Private' },
                                { id: 'national', ar: 'أهلية', en: 'National' },
                                { id: 'international', ar: 'دولية بمصر', en: 'Intl (EG)' },
                              ] as const
                            ).map((cat) => (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => setUniCategoryFilter(cat.id)}
                                className={`px-2 py-1 rounded-lg text-[10px] font-semibold ${
                                  uniCategoryFilter === cat.id
                                    ? phoneDark
                                      ? 'bg-[#00E5B0] text-[#04110D]'
                                      : 'bg-slate-900 text-white'
                                    : phoneDark
                                      ? 'bg-white/[0.05] text-slate-400'
                                      : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {isPhoneAr ? cat.ar : cat.en}
                              </button>
                            ))}
                          </div>

                          <input
                            type="text"
                            value={uniQuery}
                            onChange={(e) => setUniQuery(e.target.value)}
                            placeholder={
                              isPhoneAr
                                ? 'ابحث باسم جامعتك في مصر (القاهرة، GUC، AUC، حلوان...)'
                                : 'Search Egyptian universities (Cairo, GUC, AUC, TKH...)'
                            }
                            className={`w-full px-3 py-2 text-[11px] rounded-xl ${
                              phoneDark
                                ? 'bg-white/[0.05] text-white border border-white/10'
                                : 'bg-slate-50 text-slate-900 border border-slate-200'
                            }`}
                          />

                          <div
                            className={`max-h-36 overflow-y-auto rounded-2xl border divide-y ${
                              phoneDark
                                ? 'bg-[#080C16] border-white/10 divide-white/[0.06]'
                                : 'bg-slate-50 border-slate-200 divide-slate-200/70'
                            }`}
                          >
                            {EGYPT_UNIVERSITIES.filter((u) => {
                              if (
                                uniCategoryFilter !== 'all' &&
                                u.category !== uniCategoryFilter
                              ) {
                                return false;
                              }
                              const q = uniQuery.trim().toLowerCase();
                              if (!q) return true;
                              return (
                                u.nameAr.toLowerCase().includes(q) ||
                                u.nameEn.toLowerCase().includes(q) ||
                                u.cityAr.toLowerCase().includes(q)
                              );
                            }).map((u) => {
                              const picked = studentProfile.universityId === u.id;
                              return (
                                <button
                                  key={u.id}
                                  type="button"
                                  onClick={() => {
                                    setStudentProfile((prev) => ({
                                      ...prev,
                                      universityId: u.id,
                                    }));
                                    onAppendAiLog(
                                      `اختيار ${u.nameAr} (${studentProfile.academicStatus === 'graduate' ? 'خريج' : 'طالب'})`,
                                      `Selected ${u.nameEn}`,
                                      'ضبط AI ترشيحات التدريبات القريبة والمناسبة للجامعة والدفعة بدون App Update.',
                                      'AI adapted Egypt campus & degree-year ranking automatically.'
                                    );
                                  }}
                                  className={`w-full px-3 py-2 text-start flex items-center justify-between gap-2 text-[11px] transition-colors ${
                                    picked
                                      ? phoneDark
                                        ? 'bg-[#00E5B0]/15 text-[#00E5B0] font-bold'
                                        : 'bg-emerald-50 text-emerald-800 font-bold'
                                      : 'hover:bg-black/5 dark:hover:bg-white/5'
                                  }`}
                                >
                                  <span className="truncate">
                                    {isPhoneAr ? u.nameAr : u.nameEn}
                                  </span>
                                  <span className="text-[9px] text-slate-400 shrink-0">
                                    {isPhoneAr ? u.cityAr : u.cityEn}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setAuthMode('consent')}
                          className={`arch-frame w-full min-h-[46px] text-xs font-bold shadow-lg ${
                            phoneDark
                              ? 'bg-[#00E5B0] text-[#04110D] shadow-[#00E5B0]/20'
                              : 'bg-emerald-600 text-white shadow-emerald-600/20'
                          }`}
                        >
                          {isPhoneAr
                            ? 'حفظ بيانات الجامعة والمتابعة للموافقة v1.1'
                            : 'Save Egypt Profile & Continue to Consent'}
                        </motion.button>
                      </div>
                    ) : (
                      <div className={`p-5 rounded-3xl space-y-3.5 ${phoneCardSurface}`}>
                        <div className="flex flex-col items-center py-2 text-center">
                          <CvBrandMark size={54} className="drop-shadow-lg" />
                          <div className="font-display text-base font-bold mt-3">
                            {isPhoneAr
                              ? `مرحباً بك في ${brand.appName}`
                              : `Welcome back to ${brand.appName}`}
                          </div>
                          <div dir="ltr" className={`text-xs font-semibold ${phoneAccentText}`}>
                            {brand.sloganEn}
                          </div>
                        </div>

                        <input
                          type="email"
                          readOnly
                          value={studentProfile.email}
                          dir="ltr"
                          className={`w-full px-3.5 py-2.5 text-xs rounded-2xl ${
                            phoneDark
                              ? 'bg-white/[0.05] text-slate-200 border border-white/[0.06]'
                              : 'bg-slate-50 text-slate-900 border border-slate-200'
                          }`}
                        />
                        <input
                          type="password"
                          readOnly
                          value="••••••••••"
                          dir="ltr"
                          className={`w-full px-3.5 py-2.5 text-xs rounded-2xl ${
                            phoneDark
                              ? 'bg-white/[0.05] text-slate-200 border border-white/[0.06]'
                              : 'bg-slate-50 text-slate-900 border border-slate-200'
                          }`}
                        />

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setAuthMode('consent')}
                          className={`arch-frame w-full min-h-[48px] text-xs font-bold shadow-lg ${
                            phoneDark
                              ? 'bg-[#00E5B0] text-[#04110D] shadow-[#00E5B0]/20'
                              : 'bg-emerald-600 text-white shadow-emerald-600/20'
                          }`}
                        >
                          {isPhoneAr ? 'دخول بالبريد' : 'Continue with Email'}
                        </motion.button>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setAuthMode('consent')}
                          className={`w-full min-h-[46px] rounded-2xl text-xs font-semibold transition-colors ${
                            phoneDark
                              ? 'bg-white/[0.07] text-slate-100 hover:bg-white/[0.12]'
                              : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                          }`}
                        >
                          {isPhoneAr ? 'المتابعة عبر Google' : 'Continue with Google'}
                        </motion.button>
                      </div>
                    )}

                    <div className="pt-2 flex justify-center">
                      <BuiltWithAuraCredit
                        companyName={brand.companyName}
                        size="footer"
                        forceDark={phoneDark}
                      />
                    </div>
                  </motion.div>
                )}

                {/* NOTIF-1 OVERLAY: REALTIME NOTIFICATIONS */}
                {overlay === 'notifications' && (
                  <motion.div
                    key="phone-notifications"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3 pb-6"
                  >
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[11px] font-semibold text-slate-500">
                        {isPhoneAr
                          ? `${unreadNotifCount} إشعار غير مقروء · Realtime`
                          : `${unreadNotifCount} unread · Live Realtime`}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setNotifications((prev) =>
                            prev.map((n) => ({ ...n, read: true }))
                          )
                        }
                        className={`text-[11px] font-bold ${phoneAccentText}`}
                      >
                        {isPhoneAr ? 'تحديد الكل كمقروء' : 'Mark all read'}
                      </button>
                    </div>

                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          setNotifications((prev) =>
                            prev.map((item) =>
                              item.id === n.id ? { ...item, read: true } : item
                            )
                          );
                          if (n.oppId) handleOpenDetail(n.oppId);
                        }}
                        className={`p-4 rounded-3xl space-y-2 cursor-pointer transition-all ${phoneCardSurface} ${
                          !n.read
                            ? phoneDark
                              ? 'ring-1 ring-[#00E5B0]/35'
                              : 'ring-1 ring-emerald-500/35'
                            : 'opacity-85'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              n.type === 'accepted'
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-[#00E5B0]'
                                : n.type === 'rejected'
                                  ? 'bg-slate-500/15 text-slate-600 dark:text-slate-300'
                                  : n.type === 'interview_scheduled'
                                    ? 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                                    : 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                            }`}
                          >
                            {n.type.replaceAll('_', ' ')}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {isPhoneAr ? n.timeLabelAr : n.timeLabelEn}
                          </span>
                        </div>

                        <div className="text-xs font-bold">
                          {isPhoneAr ? n.titleAr : n.titleEn}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                          {isPhoneAr ? n.bodyAr : n.bodyEn}
                        </p>

                        {(n.companyMessageAr || n.companyMessageEn) && (
                          <div
                            className={`p-2.5 rounded-2xl text-[11px] italic border-s-2 ${
                              phoneDark
                                ? 'bg-white/[0.04] border-[#00E5B0] text-slate-200'
                                : 'bg-slate-50 border-emerald-600 text-slate-700'
                            }`}
                          >
                            “{isPhoneAr ? n.companyMessageAr : n.companyMessageEn}”
                          </div>
                        )}
                      </div>
                    ))}
                  </motion.div>
                )}

                {/* OVERLAY: AI-MANAGED COMPANY EMAIL DISPATCH (NO PORTAL NEEDED) */}
                {overlay === 'company_email_dispatch' && (
                  <motion.div
                    key="company-email-dispatch"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3.5"
                  >
                    <div
                      className={`p-4 rounded-3xl space-y-1.5 border ${
                        phoneDark
                          ? 'bg-[#00E5B0]/10 border-[#00E5B0]/25'
                          : 'bg-emerald-50/90 border-emerald-200'
                      }`}
                    >
                      <div className={`flex items-center gap-1.5 text-xs font-bold ${phoneAccentText}`}>
                        <Mail className="w-4 h-4" />
                        <span>
                          {isPhoneAr
                            ? 'تواصل بالإيميل بإدارة AI — بدون بوابة خارجية'
                            : 'AI-Managed Company Email (Brevo Free)'}
                        </span>
                      </div>
                      <p
                        className={`text-[11px] flex items-center gap-1.5 ${
                          phoneDark ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        <Clock className={`w-3.5 h-3.5 shrink-0 ${phoneAccentText}`} />
                        <span>
                          {isPhoneAr
                            ? 'إيميل منظم للشركة + روابط موقعة 10 دقائق للملفات والـ Voice Note'
                            : 'Structured dossier email · 10-min signed links · zero attachments'}
                        </span>
                      </p>
                    </div>

                    <div className={`p-5 rounded-3xl space-y-4 ${phoneCardSurface}`}>
                      <div className="space-y-1.5 border-b border-slate-200/70 dark:border-white/10 pb-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono text-slate-400" dir="ltr">
                            To: hr@delta-analytics.eg · Ref: TR-4F7K2Q
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-[#00E5B0] text-[9px] font-bold">
                            {studentProfile.universityVerified === 'verified_edu_email'
                              ? isPhoneAr
                                ? 'موثّق .edu.eg ✓'
                                : '.edu.eg Verified ✓'
                              : studentProfile.universityVerified === 'verified_id_card'
                                ? isPhoneAr
                                  ? 'كارنيه موثّق ✓'
                                  : 'ID Verified ✓'
                                : isPhoneAr
                                  ? 'طالب مسجل'
                                  : 'Registered'}
                          </span>
                        </div>
                        <div className="text-xs font-bold">
                          {isPhoneAr
                            ? `مرشحة متميزة: ${studentProfile.fullName} — تدريب Data & BI`
                            : `Candidate Dossier: ${studentProfile.fullName} — Data & BI`}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {(() => {
                            const uni =
                              EGYPT_UNIVERSITIES.find(
                                (u) => u.id === studentProfile.universityId
                              ) ?? EGYPT_UNIVERSITIES[0];
                            return `${isPhoneAr ? uni.nameAr : uni.nameEn} · ${studentProfile.academicOrGradYear.split(' / ')[isPhoneAr ? 0 : 1]}`;
                          })()}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 flex flex-wrap gap-1.5 pt-0.5">
                          <span>{isPhoneAr ? studentProfile.governorateAr : studentProfile.governorateEn}</span>
                          <span>·</span>
                          <span>{isPhoneAr ? studentProfile.availabilityAr : studentProfile.availabilityEn}</span>
                          {studentProfile.gpaOptional && (
                            <>
                              <span>·</span>
                              <span dir="ltr">GPA {studentProfile.gpaOptional}</span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* AI-3 Positive-only advisory reason included inside the email */}
                      <div
                        className={`p-3 rounded-2xl text-[11px] leading-relaxed space-y-1 ${
                          phoneDark
                            ? 'bg-[#00E5B0]/10 text-emerald-100'
                            : 'bg-emerald-50 text-emerald-900'
                        }`}
                      >
                        <div className="inline-flex items-center gap-1 font-bold text-[10px]">
                          <Sparkles className="w-3 h-3" />
                          <span>{isPhoneAr ? 'ملخص AI الإيجابي للشركة:' : 'AI Positive Match Summary:'}</span>
                        </div>
                        <p>
                          {isPhoneAr
                            ? 'توافق قوي في مشاريع Flutter و Supabase RLS ومهارات تحليل SQL العملية.'
                            : 'Strong hands-on project depth in Flutter, Supabase RLS, and operational SQL dashboards.'}
                        </p>
                      </div>

                      {/* 10-Min Signed Printable CV Summary (/cv-summary) */}
                      <button
                        type="button"
                        onClick={() => setCvSummaryPreviewOpen((v) => !v)}
                        className={`w-full p-3 rounded-2xl flex items-center justify-between text-xs border ${
                          phoneDark
                            ? 'bg-violet-500/10 border-violet-400/25 text-violet-200'
                            : 'bg-violet-50 border-violet-200 text-violet-900'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 font-bold">
                          <FileText className="w-4 h-4" />
                          <span>
                            {isPhoneAr
                              ? 'ملخص CV قابل للطباعة (/cv-summary · 10د)'
                              : 'Printable CV Summary (/cv-summary · 10m)'}
                          </span>
                        </span>
                        <span className="text-[10px] font-mono font-bold">
                          {cvSummaryPreviewOpen ? '▲' : '▼'}
                        </span>
                      </button>

                      {cvSummaryPreviewOpen && (
                        <div
                          className={`p-3 rounded-2xl border text-[10px] space-y-1.5 ${
                            phoneDark
                              ? 'bg-[#080D18] border-white/10 text-slate-200'
                              : 'bg-white border-slate-200 text-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span>{studentProfile.fullName} · /cv-summary?token=sig_10m</span>
                            <span className="text-emerald-600 dark:text-[#00E5B0]">PDF / Print</span>
                          </div>
                          <div>
                            {isPhoneAr ? studentProfile.governorateAr : studentProfile.governorateEn} ·{' '}
                            {isPhoneAr ? studentProfile.availabilityAr : studentProfile.availabilityEn} · GPA{' '}
                            {studentProfile.gpaOptional ?? '3.65'}
                          </div>
                          <div className="text-slate-500">
                            {isPhoneAr
                              ? 'المشاريع الموثّقة: تطبيق تجارة إلكترونية Flutter + لوحة تحليل SQL + شارة .edu.eg'
                              : 'Verified Projects: Flutter E-Commerce + SQL BI Ops · Verified University Identity'}
                          </div>
                        </div>
                      )}

                      {/* Submitted English Voice Note (10-min Signed Audio URL inside Email) */}
                      <button
                        type="button"
                        onClick={() =>
                          setSignedUrlToast(
                            isPhoneAr
                              ? 'تشغيل Voice Note تعريفي بالإنجليزية من داخل الإيميل (صالح 10 دقائق)'
                              : 'Playing English Intro Voice Note from email (10-min Signed URL)'
                          )
                        }
                        className={`w-full p-3 rounded-2xl flex items-center justify-between text-xs border ${
                          phoneDark
                            ? 'bg-sky-500/10 border-sky-400/25 text-sky-200'
                            : 'bg-sky-50 border-sky-200 text-sky-900'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 font-bold">
                          <Volume2 className="w-4 h-4" />
                          <span>
                            {isPhoneAr
                              ? 'رابط Voice Note بالإنجليزية (10 دقائق)'
                              : 'English Voice Note Link (10m URL)'}
                          </span>
                        </span>
                        <span dir="ltr" className="text-[10px] font-mono font-bold">
                          ▶ 0:38
                        </span>
                      </button>

                      {/* 3 Single-Use Signed HMAC 1-Click Decision Buttons inside HR Email */}
                      <div className="space-y-2 pt-1">
                        <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                          {isPhoneAr
                            ? 'أزرار القرار بنقرة واحدة من داخل الإيميل (Single-Use HMAC):'
                            : '1-Click Email Decisions (Single-Use Signed HMAC):'}
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {(
                            [
                              {
                                id: 'interview',
                                ar: 'تحديد إنترفيو',
                                en: 'Interview',
                                cls: 'bg-sky-600 text-white',
                              },
                              {
                                id: 'shortlist',
                                ar: 'قبول مبدئي',
                                en: 'Shortlist',
                                cls: 'bg-emerald-600 text-white',
                              },
                              {
                                id: 'decline',
                                ar: 'غير مناسب',
                                en: 'Decline',
                                cls: 'bg-rose-600 text-white',
                              },
                            ] as const
                          ).map((btn) => (
                            <button
                              key={btn.id}
                              type="button"
                              onClick={() => {
                                if (oneClickEmailDecision) {
                                  setOneClickReplayBlocked(true);
                                  return;
                                }
                                setOneClickEmailDecision(btn.id);
                                setOneClickReplayBlocked(false);
                                setSignedUrlToast(
                                  isPhoneAr
                                    ? `تم تسجيل قرار الـ HR بنقرة واحدة (${btn.ar}) وإشعار الطالب فوراً!`
                                    : `HR 1-Click decision (${btn.en}) confirmed & synced live!`
                                );
                                onAppendAiLog(
                                  `قرار HR بنقرة واحدة (${btn.ar}) عبر HMAC`,
                                  `1-Click HR Email Decision (${btn.en})`,
                                  'أُغلق التوكن الأحادي (409 على أي إعادة) وتكيّف AI-1 مع النتيجة.',
                                  'Single-use HMAC token consumed (409 on replay) & AI-1 adapted.'
                                );
                              }}
                              className={`py-2 px-1.5 rounded-xl text-[10px] font-bold transition-opacity ${btn.cls} ${
                                oneClickEmailDecision && oneClickEmailDecision !== btn.id
                                  ? 'opacity-45'
                                  : 'opacity-100'
                              }`}
                            >
                              {isPhoneAr ? btn.ar : btn.en}
                            </button>
                          ))}
                        </div>
                        {oneClickEmailDecision && (
                          <div className="text-[10px] font-semibold text-emerald-700 dark:text-[#00E5B0]">
                            {oneClickReplayBlocked
                              ? isPhoneAr
                                ? '409 Conflict: تم استخدام رابط القرار هذا مسبقاً بنجاح (حماية إعادة التشغيل).'
                                : '409 Conflict: This single-use HMAC decision token was already consumed.'
                              : isPhoneAr
                                ? '✓ تم اعتماد القرار من الإيميل بدون تسجيل دخول وتحديث حالة الطالب.'
                                : '✓ Decision recorded straight from email (no portal login needed).'}
                          </div>
                        )}
                      </div>

                      {/* 10m Signed Document Links inside Email */}
                      <div className="space-y-2">
                        <div className="text-[11px] font-semibold text-slate-500">
                          {isPhoneAr
                            ? 'مرفقات المستندات كروابط آمنة (10 دقائق):'
                            : 'Approved Docs (10-min Signed Links):'}
                        </div>
                        {docs.slice(0, 2).map((doc) => (
                          <motion.button
                            key={doc.id}
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            onClick={() =>
                              setSignedUrlToast(
                                isPhoneAr
                                  ? `تم فتح الرابط الموقّع (10 دقائق) لـ: ${doc.titleAr}`
                                  : `10-min Signed URL opened for: ${doc.titleEn}`
                              )
                            }
                            className={`w-full p-3 rounded-2xl flex items-center justify-between text-xs transition-colors ${
                              phoneDark
                                ? 'bg-white/[0.04] hover:bg-white/[0.08]'
                                : 'bg-slate-50 hover:bg-slate-100'
                            }`}
                          >
                            <span className="truncate font-medium">
                              {isPhoneAr ? doc.titleAr : doc.titleEn}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] font-semibold shrink-0 ${phoneAccentText}`}
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>{isPhoneAr ? 'فتح' : 'Open'}</span>
                            </span>
                          </motion.button>
                        ))}
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleSelectScenario('company_email_reply')}
                        className={`arch-frame w-full min-h-[44px] text-xs font-bold ${
                          phoneDark
                            ? 'bg-[#00E5B0] text-[#04110D]'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {isPhoneAr
                          ? 'محاكاة رد الشركة النصي على هذا الإيميل ←'
                          : 'Simulate Free-Text HR Reply to Email →'}
                      </motion.button>

                      {signedUrlToast && (
                        <div
                          className={`p-3 rounded-2xl text-[11px] flex items-center gap-2 ${
                            phoneDark
                              ? 'bg-[#00E5B0]/15 text-[#00E5B0]'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          <span>{signedUrlToast}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* OVERLAY: AI-PARSED COMPANY EMAIL REPLY */}
                {overlay === 'company_email_reply' && (
                  <motion.div
                    key="company-email-reply"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className={`p-5 rounded-3xl space-y-4 ${phoneCardSurface}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`arch-frame w-10 h-11 flex items-center justify-center shrink-0 ${
                          phoneDark
                            ? 'bg-[#00E5B0]/15 text-[#00E5B0]'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-display text-sm font-bold">
                          {isPhoneAr
                            ? 'استقبال وفهم رد الشركة بالإيميل'
                            : 'AI Inbound HR Email Parser'}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {isPhoneAr
                            ? 'يقرأ AI الرد ويحدّث الطلب والتوصيات تلقائياً'
                            : 'AI reads natural HR email & triggers student updates'}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[11px] font-semibold text-slate-500">
                        {isPhoneAr ? 'نص رد الشركة الوارد بالإيميل:' : 'Incoming Company HR Email Reply:'}
                      </div>
                      <textarea
                        rows={3}
                        dir="ltr"
                        value={companyEmailReplyDraft}
                        onChange={(e) => setCompanyEmailReplyDraft(e.target.value)}
                        className={`w-full p-3 rounded-2xl text-[11px] leading-relaxed ${
                          phoneDark
                            ? 'bg-white/[0.05] text-slate-100 border border-white/10'
                            : 'bg-slate-50 text-slate-900 border border-slate-200'
                        }`}
                      />
                    </div>

                    {companyDecision === 'none' ? (
                      <div className="space-y-2">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => handleProcessCompanyEmailReply()}
                          className={`arch-frame w-full min-h-[46px] text-xs font-bold ${
                            phoneDark
                              ? 'bg-[#00E5B0] text-[#04110D]'
                              : 'bg-emerald-600 text-white'
                          }`}
                        >
                          {isPhoneAr
                            ? 'تحليل الرد بالـ AI وتحديث حالة الطالبة'
                            : 'Run AI Parser & Update Student'}
                        </motion.button>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => handleProcessCompanyEmailReply('accepted')}
                            className="py-2 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-[#00E5B0] text-[11px] font-bold"
                          >
                            {isPhoneAr ? 'محاكاة: قبول' : 'Preset: Accept'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleProcessCompanyEmailReply('rejected')}
                            className="py-2 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-300 text-[11px] font-bold"
                          >
                            {isPhoneAr ? 'محاكاة: اعتذار' : 'Preset: Decline'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`p-3.5 rounded-2xl text-xs font-bold text-center space-y-1 ${
                          companyDecision === 'accepted'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-[#00E5B0]'
                            : 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                        }`}
                      >
                        <div>
                          {isPhoneAr
                            ? `فهم AI القرار (${companyDecision === 'accepted' ? 'مقبول' : 'معتذر عنه'}) وقُفل التنفيذ + أُرسل إشعار فوري`
                            : `AI extracted decision (${companyDecision}) · Realtime notification sent & recommendations adapted`}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* OVERLAY: OPPORTUNITY DETAIL */}
                {overlay === 'detail' && (
                  <motion.div
                    key={`detail-${selectedOpp.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3.5 pb-12"
                  >
                    <div className={`p-5 rounded-3xl space-y-3 ${phoneCardSurface}`}>
                      <div className={`text-xs font-semibold ${phoneAccentText}`}>
                        {selectedOpp.companyDisplayName}
                      </div>
                      <h3 className="font-display text-base font-bold leading-snug">
                        {isPhoneAr ? selectedOpp.titleAr : selectedOpp.titleEn}
                      </h3>
                      <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-1.5">
                        <span>{isPhoneAr ? selectedOpp.areaAr : selectedOpp.areaEn}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {selectedOpp.durationWeeks}{' '}
                          {isPhoneAr ? 'أسابيع' : 'wks'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {selectedOpp.seatsTotal - selectedOpp.seatsReserved}{' '}
                          {isPhoneAr ? 'مقعد متاح' : 'seats left'}
                        </span>
                      </div>

                      <div className="pt-1 text-xs leading-relaxed opacity-90">
                        {isPhoneAr
                          ? selectedOpp.descriptionAr
                          : selectedOpp.descriptionEn}
                      </div>

                      <div
                        className={`pt-3 border-t flex items-center justify-between text-xs ${
                          phoneDark ? 'border-white/[0.07]' : 'border-slate-100'
                        }`}
                      >
                        <span className="text-slate-500">
                          {isPhoneAr ? 'رسوم التدريب:' : 'Program Fee:'}
                        </span>
                        <span
                          className={`font-bold tabular-nums ${
                            selectedOpp.isPaidTraining
                              ? 'text-amber-500'
                              : phoneAccentText
                          }`}
                        >
                          {selectedOpp.isPaidTraining
                            ? isPhoneAr
                              ? `${selectedOpp.trainingFeeEgp} ج.م (للمركز المعتمد)`
                              : `${selectedOpp.trainingFeeEgp} EGP (to provider)`
                            : isPhoneAr
                              ? 'تدريب مجاني ($0)'
                              : 'Free Internship ($0)'}
                        </span>
                      </div>
                    </div>

                    {/* Pre-Apply Company Requirements Preview + Post-Apply English Voice Note Box */}
                    {existingAppForSelected ? (
                      <>
                        <div
                          className={`p-5 rounded-3xl space-y-2.5 border ${
                            phoneDark
                              ? 'bg-[#00E5B0]/10 border-[#00E5B0]/25'
                              : 'bg-emerald-50/90 border-emerald-200'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className={`inline-flex items-center gap-1.5 text-xs font-bold ${phoneAccentText}`}>
                              <Unlock className="w-4 h-4" />
                              <span>
                                {isPhoneAr
                                  ? 'تفاصيل الفرع والمقابلة (تم الفتح)'
                                  : 'Branch & Interview Unlocked'}
                              </span>
                            </div>
                            <span
                              dir="ltr"
                              className={`text-xs font-mono font-bold ${phoneAccentText}`}
                            >
                              {existingAppForSelected.trackingCode}
                            </span>
                          </div>

                          <div className="space-y-1 text-xs">
                            <div className="font-semibold">
                              {isPhoneAr
                                ? selectedOpp.privateDetails.branchAr
                                : selectedOpp.privateDetails.branchEn}
                            </div>
                            <div className="opacity-85 flex items-start gap-1.5">
                              <MapPin className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${phoneAccentText}`} />
                              <span>
                                {isPhoneAr
                                  ? selectedOpp.privateDetails.addressAr
                                  : selectedOpp.privateDetails.addressEn}
                              </span>
                            </div>
                            <div className="text-[11px] opacity-75 pt-1">
                              {isPhoneAr
                                ? selectedOpp.privateDetails.interviewAr
                                : selectedOpp.privateDetails.interviewEn}
                            </div>
                          </div>
                        </div>

                        {/* Interactive Post-Apply Company Agreed Requirements + English Voice Note */}
                        {(selectedOpp.agreedRequirements.voiceNoteRequired ||
                          selectedOpp.agreedRequirements.customQuestionAr) && (
                          <form
                            onSubmit={handleSubmitCompanyRequirements}
                            className={`p-5 rounded-3xl space-y-3 border ${
                              phoneDark
                                ? 'bg-sky-950/25 border-sky-400/25'
                                : 'bg-sky-50/80 border-sky-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                                <Mic className="w-4 h-4" />
                                <span>
                                  {isPhoneAr
                                    ? 'متطلبات الشركة المتفق عليها (بعد التقديم)'
                                    : 'Post-Apply Agreed Company Requirements'}
                                </span>
                              </div>
                              {existingAppForSelected.requirementSubmission?.voiceNoteSubmitted && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-[#00E5B0] text-[10px] font-bold">
                                  {isPhoneAr ? 'تم التسليم ✓' : 'Submitted ✓'}
                                </span>
                              )}
                            </div>

                            {selectedOpp.agreedRequirements.voiceNoteRequired && (
                              <div className="space-y-2">
                                <p className="text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                                  {isPhoneAr
                                    ? selectedOpp.agreedRequirements.voiceNotePromptAr
                                    : selectedOpp.agreedRequirements.voiceNotePromptEn}
                                </p>

                                <div className="flex items-center gap-2">
                                  <motion.button
                                    type="button"
                                    whileTap={{ scale: 0.96 }}
                                    onClick={handleToggleVoiceRecord}
                                    className={`flex-1 py-2.5 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                                      isRecordingVoice
                                        ? 'bg-rose-600 text-white animate-pulse'
                                        : 'bg-sky-600 text-white shadow-sm'
                                    }`}
                                  >
                                    <Mic className="w-4 h-4" />
                                    <span>
                                      {isRecordingVoice
                                        ? isPhoneAr
                                          ? `جاري التسجيل... (${voiceSecondsRecorded}ث) اضغط للإيقاف`
                                          : `Recording... (${voiceSecondsRecorded}s) Tap to Stop`
                                        : voiceNoteAttachedName
                                          ? isPhoneAr
                                            ? `إعادة التسجيل بالإنجليزية (${voiceSecondsRecorded}ث)`
                                            : `Re-record English Voice (${voiceSecondsRecorded}s)`
                                          : isPhoneAr
                                            ? `سجّل Voice Note بالإنجليزية (حتى ${selectedOpp.agreedRequirements.voiceNoteMaxSec}ث)`
                                            : `Record English Voice Note (≤${selectedOpp.agreedRequirements.voiceNoteMaxSec}s)`}
                                    </span>
                                  </motion.button>
                                </div>

                                {(voiceNoteAttachedName ||
                                  existingAppForSelected.requirementSubmission
                                    ?.voiceNoteSubmitted) && (
                                  <div
                                    className={`p-2.5 rounded-2xl flex items-center justify-between text-[11px] ${
                                      phoneDark ? 'bg-white/[0.06]' : 'bg-white'
                                    }`}
                                  >
                                    <span className="inline-flex items-center gap-1.5 font-semibold">
                                      <Volume2 className={`w-3.5 h-3.5 ${phoneAccentText}`} />
                                      <span dir="ltr" className="font-mono text-[10px]">
                                        {voiceNoteAttachedName ??
                                          existingAppForSelected.requirementSubmission
                                            ?.voiceNoteFileName}
                                      </span>
                                    </span>
                                    <span className="text-[10px] font-bold text-emerald-600 dark:text-[#00E5B0]">
                                      {isPhoneAr ? 'صوت جاهز للرفع' : 'Ready'}
                                    </span>
                                  </div>
                                )}
                              </div>
                            )}

                            {selectedOpp.agreedRequirements.portfolioLinkRequired && (
                              <input
                                type="url"
                                dir="ltr"
                                value={reqPortfolioInput}
                                onChange={(e) => setReqPortfolioInput(e.target.value)}
                                placeholder="https://github.com/..."
                                className={`w-full px-3 py-2 text-[11px] rounded-xl ${
                                  phoneDark
                                    ? 'bg-white/[0.05] text-white border border-white/10'
                                    : 'bg-white text-slate-900 border border-slate-200'
                                }`}
                              />
                            )}

                            {(selectedOpp.agreedRequirements.customQuestionAr ||
                              selectedOpp.agreedRequirements.customQuestionEn) && (
                              <div className="space-y-1">
                                <div className="text-[11px] font-semibold">
                                  {isPhoneAr
                                    ? selectedOpp.agreedRequirements.customQuestionAr
                                    : selectedOpp.agreedRequirements.customQuestionEn}
                                </div>
                                <input
                                  type="text"
                                  value={reqAnswerInput}
                                  onChange={(e) => setReqAnswerInput(e.target.value)}
                                  placeholder={
                                    isPhoneAr ? 'إجابتك المختصرة...' : 'Your brief answer...'
                                  }
                                  className={`w-full px-3 py-2 text-[11px] rounded-xl ${
                                    phoneDark
                                      ? 'bg-white/[0.05] text-white border border-white/10'
                                      : 'bg-white text-slate-900 border border-slate-200'
                                  }`}
                                />
                              </div>
                            )}

                            <button
                              type="submit"
                              className={`arch-frame w-full py-2.5 text-xs font-bold ${
                                phoneDark
                                  ? 'bg-[#00E5B0] text-[#04110D]'
                                  : 'bg-emerald-600 text-white'
                              }`}
                            >
                              {isPhoneAr
                                ? 'إرسال متطلبات الشركة الآن'
                                : 'Send Requirements to Company'}
                            </button>

                            {reqSavedBanner && (
                              <div className="text-[11px] font-bold text-center text-emerald-700 dark:text-[#00E5B0]">
                                {isPhoneAr
                                  ? 'تم تسليم الـ Voice Note وتجهيزه في إيميل AI للشركة!'
                                  : 'Voice Note & requirements queued in AI Company Email!'}
                              </div>
                            )}
                          </form>
                        )}
                      </>
                    ) : (
                      <div className="space-y-3">
                        <div
                          className={`p-5 rounded-3xl space-y-1.5 border ${
                            phoneDark
                              ? 'bg-white/[0.03] border-white/[0.06]'
                              : 'bg-slate-200/60 border-slate-300/60'
                          }`}
                        >
                          <div className="inline-flex items-center gap-1.5 text-xs font-bold">
                            <Lock className="w-4 h-4 text-violet-400" />
                            <span>
                              {isPhoneAr
                                ? 'العنوان التفصيلي وموعد المقابلة مقفول'
                                : 'Branch Address & Interview Locked'}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-relaxed">
                            {isPhoneAr
                              ? 'يظهر موقع الفرع وتعليمات المقابلة تلقائياً فور تأكيد التقديم لحماية خصوصية الشركات.'
                              : 'Exact campus location and interview instructions unlock immediately once you submit an application.'}
                          </p>
                        </div>

                        {selectedOpp.agreedRequirements.voiceNoteRequired && (
                          <div
                            className={`p-4 rounded-3xl space-y-1 border ${
                              phoneDark
                                ? 'bg-sky-950/20 border-sky-400/20'
                                : 'bg-sky-50 border-sky-200'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300">
                              <Mic className="w-3.5 h-3.5" />
                              <span>
                                {isPhoneAr
                                  ? `متطلب بعد التقديم: Voice Note بالإنجليزية (${selectedOpp.agreedRequirements.voiceNoteMaxSec}ث)`
                                  : `Post-Apply Step: ${selectedOpp.agreedRequirements.voiceNoteMaxSec}s English Voice Note`}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500">
                              {isPhoneAr
                                ? selectedOpp.agreedRequirements.minYearLabelAr
                                : selectedOpp.agreedRequirements.minYearLabelEn}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {justSubmittedCode && (
                      <div
                        className={`relative p-4 rounded-3xl flex items-center justify-between gap-2 border ${
                          phoneDark
                            ? 'bg-[#00E5B0]/12 border-[#00E5B0]/30'
                            : 'bg-emerald-50 border-emerald-200'
                        }`}
                      >
                        <CelebrationBurst active />
                        <div className="space-y-0.5">
                          <div className={`text-xs font-bold ${phoneAccentText}`}>
                            {isPhoneAr ? 'تم إرسال طلبك بنجاح!' : 'Application Sent!'}
                          </div>
                          <div className="text-xs font-mono font-bold" dir="ltr">
                            {justSubmittedCode}
                          </div>
                        </div>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleCopyCode(justSubmittedCode)}
                          className={`px-3 py-1.5 text-[11px] font-bold rounded-xl ${
                            phoneDark
                              ? 'bg-[#00E5B0] text-[#04110D]'
                              : 'bg-emerald-600 text-white'
                          }`}
                        >
                          {copiedCode === justSubmittedCode
                            ? isPhoneAr
                              ? 'تم النسخ'
                              : 'Copied'
                            : isPhoneAr
                              ? 'نسخ'
                              : 'Copy'}
                        </motion.button>
                      </div>
                    )}

                    {/* Primary Sticky CTA */}
                    <div className="pt-1 space-y-2">
                      {existingAppForSelected ? (
                        <>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.97 }}
                            onClick={() => {
                              setOverlay('none');
                              setActiveTab('applied');
                            }}
                            className={`arch-frame w-full min-h-[50px] text-xs font-bold flex items-center justify-center gap-2 shadow-lg ${
                              phoneDark
                                ? 'bg-[#00E5B0] text-[#04110D] shadow-[#00E5B0]/20'
                                : 'bg-emerald-600 text-white shadow-emerald-600/20'
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>
                              {isPhoneAr
                                ? 'تم التقديم · عرض في طلباتي'
                                : 'Applied · View in My Applications'}
                            </span>
                          </motion.button>

                          {(existingAppForSelected.status === 'submitted' ||
                            existingAppForSelected.status === 'under_review' ||
                            existingAppForSelected.status === 'interview_scheduled') && (
                            <button
                              type="button"
                              onClick={() =>
                                handleCancelApplication(
                                  existingAppForSelected.id,
                                  selectedOpp.id
                                )
                              }
                              className={`w-full py-2.5 rounded-2xl text-[11px] font-semibold transition-colors ${
                                phoneDark
                                  ? 'bg-rose-500/12 text-rose-300 hover:bg-rose-500/20'
                                  : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                              }`}
                            >
                              {isPhoneAr
                                ? 'إلغاء الطلب وتحرير المقعد (Cancel RPC)'
                                : 'Cancel Application & Release Seat'}
                            </button>
                          )}
                        </>
                      ) : (
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setApplySheetOpen(true)}
                          className={`arch-frame w-full min-h-[50px] text-xs font-bold flex items-center justify-center shadow-lg transition-all ${
                            phoneDark
                              ? 'bg-gradient-to-r from-[#00E5B0] to-[#10B981] text-[#04110D] shadow-[#00E5B0]/25'
                              : 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-emerald-600/25'
                          }`}
                        >
                          {isPhoneAr
                            ? 'التقديم الآن واختيار المستندات'
                            : 'Apply & Pick Documents'}
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* OVERLAY: FULL GROUPED SETTINGS SCREEN */}
                {overlay === 'settings' && (
                  <motion.div
                    key="phone-settings"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4 pb-6"
                  >
                    {/* Section 1: Student Profile Quick Row with Arch Avatar */}
                    <button
                      type="button"
                      onClick={() => {
                        setOverlay('none');
                        setActiveTab('account');
                      }}
                      className={`w-full p-4 rounded-3xl flex items-center justify-between gap-3 text-start transition-transform active:scale-[0.98] ${phoneCardSurface}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="arch-frame w-11 h-12 overflow-hidden bg-gradient-to-br from-[#00E5B0] to-[#7C3AED] text-[#04110D] font-extrabold text-xs flex items-center justify-center shrink-0">
                          {studentProfile.avatarUrl ? (
                            <img
                              src={studentProfile.avatarUrl}
                              alt={studentProfile.fullName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            studentProfile.fullName
                              .trim()
                              .split(/\s+/)
                              .slice(0, 2)
                              .map((p) => p[0] ?? '')
                              .join('') || 'CV'
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">
                            {studentProfile.fullName}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {(() => {
                              const uni =
                                EGYPT_UNIVERSITIES.find(
                                  (u) => u.id === studentProfile.universityId
                                ) ?? EGYPT_UNIVERSITIES[0];
                              return isPhoneAr
                                ? `${uni.nameAr} · تعديل الصورة والجامعة`
                                : `${uni.nameEn} · Edit Photo & University`;
                            })()}
                          </div>
                        </div>
                      </div>
                      <ForwardChevron className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>

                    {/* Section 2: Appearance, Language & Motion */}
                    <div className="space-y-1.5">
                      <div className="px-2 text-[11px] font-semibold text-slate-500">
                        {isPhoneAr ? 'المظهر واللغة والحركة' : 'Appearance, Language & Motion'}
                      </div>
                      <div
                        className={`rounded-3xl overflow-hidden divide-y ${phoneCardSurface} ${
                          phoneDark ? 'divide-white/[0.06]' : 'divide-slate-100'
                        }`}
                      >
                        <div className="p-3.5 space-y-2.5">
                          <div className="flex items-center gap-2 text-xs font-semibold">
                            <Globe className={`w-4 h-4 ${phoneAccentText}`} />
                            <span>{isPhoneAr ? 'لغة التطبيق' : 'App Language'}</span>
                          </div>
                          <div
                            className={`grid grid-cols-2 gap-1 p-1 rounded-2xl ${
                              phoneDark ? 'bg-white/[0.04]' : 'bg-slate-100'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setPhoneLang('en')}
                              className={`min-h-[36px] text-xs font-semibold rounded-xl transition-all ${
                                phoneLang === 'en'
                                  ? phoneDark
                                    ? 'bg-[#00E5B0] text-[#04110D] font-bold shadow-sm'
                                    : 'bg-white text-slate-900 shadow-sm'
                                  : 'text-slate-500'
                              }`}
                            >
                              English (LTR)
                            </button>
                            <button
                              type="button"
                              onClick={() => setPhoneLang('ar')}
                              className={`min-h-[36px] text-xs font-semibold rounded-xl transition-all ${
                                phoneLang === 'ar'
                                  ? phoneDark
                                    ? 'bg-[#00E5B0] text-[#04110D] font-bold shadow-sm'
                                    : 'bg-white text-slate-900 shadow-sm'
                                  : 'text-slate-500'
                              }`}
                            >
                              العربية (RTL)
                            </button>
                          </div>
                        </div>

                        <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Moon className="w-4 h-4 text-violet-400 shrink-0" />
                            <div>
                              <div className="text-xs font-semibold">
                                {isPhoneAr ? 'الوضع الليلي' : 'Dark Appearance'}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                {phoneDark
                                  ? isPhoneAr
                                    ? 'مفعل'
                                    : 'Enabled'
                                  : isPhoneAr
                                    ? 'نهاري'
                                    : 'Light'}
                              </div>
                            </div>
                          </div>
                          <PhoneToggleSwitch
                            checked={phoneDark}
                            onToggle={() => setPhoneDark((d) => !d)}
                            label={isPhoneAr ? 'تبديل الوضع الليلي' : 'Toggle dark mode'}
                            phoneDark={phoneDark}
                          />
                        </div>

                        <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Sparkles className={`w-4 h-4 shrink-0 ${phoneAccentText}`} />
                            <div>
                              <div className="text-xs font-semibold">
                                {isPhoneAr ? 'حركات سلسة 60fps' : 'Fluid 60fps Motion'}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                {smoothMotionEnabled
                                  ? isPhoneAr
                                    ? 'أنيميشن كامل'
                                    : 'Full transitions'
                                  : isPhoneAr
                                    ? 'حركة مخففة'
                                    : 'Reduced'}
                              </div>
                            </div>
                          </div>
                          <PhoneToggleSwitch
                            checked={smoothMotionEnabled}
                            onToggle={() => setSmoothMotionEnabled((v) => !v)}
                            label={isPhoneAr ? 'حركات سلسة' : 'Toggle fluid motion'}
                            phoneDark={phoneDark}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Section 3: Notifications */}
                    <div className="space-y-1.5">
                      <div className="px-2 text-[11px] font-semibold text-slate-500">
                        {isPhoneAr ? 'الإشعارات والتنبيهات' : 'Notifications'}
                      </div>
                      <div
                        className={`rounded-3xl overflow-hidden divide-y ${phoneCardSurface} ${
                          phoneDark ? 'divide-white/[0.06]' : 'divide-slate-100'
                        }`}
                      >
                        <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Bell className="w-4 h-4 text-amber-500 shrink-0" />
                            <div className="text-xs font-semibold truncate">
                              {isPhoneAr ? 'تنبيهات الفرص الجديدة' : 'New Internship Alerts'}
                            </div>
                          </div>
                          <PhoneToggleSwitch
                            checked={jobAlertsEnabled}
                            onToggle={() => setJobAlertsEnabled((v) => !v)}
                            label={isPhoneAr ? 'تنبيهات الفرص' : 'New internship alerts'}
                            phoneDark={phoneDark}
                          />
                        </div>

                        <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${phoneAccentText}`} />
                            <div className="text-xs font-semibold truncate">
                              {isPhoneAr ? 'تحديثات حالة الطلبات' : 'Application Status Updates'}
                            </div>
                          </div>
                          <PhoneToggleSwitch
                            checked={statusAlertsEnabled}
                            onToggle={() => setStatusAlertsEnabled((v) => !v)}
                            label={isPhoneAr ? 'تحديثات حالة الطلب' : 'Status updates'}
                            phoneDark={phoneDark}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Section 4: Privacy & Consent */}
                    <div className="space-y-1.5">
                      <div className="px-2 text-[11px] font-semibold text-slate-500">
                        {isPhoneAr ? 'الخصوصية والأمان' : 'Privacy & Security'}
                      </div>
                      <div
                        className={`rounded-3xl overflow-hidden divide-y ${phoneCardSurface} ${
                          phoneDark ? 'divide-white/[0.06]' : 'divide-slate-100'
                        }`}
                      >
                        <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <ShieldCheck className={`w-4 h-4 shrink-0 ${phoneAccentText}`} />
                            <div>
                              <div className="text-xs font-semibold">
                                {isPhoneAr ? 'موافقة مشاركة البيانات' : 'Data Share Consent'}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                {isPhoneAr ? 'الإصدار v1.1' : 'Version v1.1'}
                              </div>
                            </div>
                          </div>
                          <PhoneToggleSwitch
                            checked={shareConsent}
                            onToggle={() => setShareConsent((v) => !v)}
                            label={isPhoneAr ? 'موافقة المشاركة' : 'Toggle share consent'}
                            phoneDark={phoneDark}
                          />
                        </div>

                        <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Sparkles className={`w-4 h-4 shrink-0 ${phoneAccentText}`} />
                            <div>
                              <div className="text-xs font-semibold">
                                {isPhoneAr
                                  ? 'ذكاء الترشيحات وتقييم المشاريع'
                                  : 'Autonomous AI Matching & Projects'}
                              </div>
                              <div className="text-[10px] text-slate-500">
                                {isPhoneAr
                                  ? 'يعمل تلقائياً في الخلفية بدون أرقام أو PII'
                                  : 'Always-on in background · PII-scrubbed'}
                              </div>
                            </div>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                              phoneDark
                                ? 'bg-[#00E5B0]/15 text-[#00E5B0]'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {isPhoneAr ? 'تلقائي' : 'Auto'}
                          </span>
                        </div>

                        <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Shield className="w-4 h-4 text-amber-500 shrink-0" />
                            <div className="text-xs font-semibold truncate">
                              {isPhoneAr ? 'تذكير إخفاء الرقم القومي' : 'ID Masking Reminder'}
                            </div>
                          </div>
                          <PhoneToggleSwitch
                            checked={idMaskReminderEnabled}
                            onToggle={() => setIdMaskReminderEnabled((v) => !v)}
                            label={isPhoneAr ? 'تذكير إخفاء الرقم القومي' : 'ID mask reminder'}
                            phoneDark={phoneDark}
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => setLegalPreviewOpen((v) => !v)}
                          className="w-full px-4 py-3.5 flex items-center justify-between text-xs font-semibold text-start"
                        >
                          <span>
                            {isPhoneAr ? 'سياسة الخصوصية والشروط' : 'Privacy Policy & Terms'}
                          </span>
                          <ForwardChevron className="w-4 h-4 text-slate-400" />
                        </button>
                        {legalPreviewOpen && (
                          <div
                            className={`px-4 py-3 text-[11px] leading-relaxed ${
                              phoneDark
                                ? 'bg-white/[0.03] text-slate-300'
                                : 'bg-slate-50 text-slate-600'
                            }`}
                          >
                            {isPhoneAr
                              ? 'لا يتم سحب أي درجات من خارج ملفاتك، ولا تُشارك مستنداتك عند التصفح، وتصل روابط الملفات في إيميل الشركة بصلاحية 10 دقائق فقط.'
                              : 'Only student-uploaded files are ever stored. Nothing is shared on browse, and emailed document links expire in 10 minutes.'}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Section 5: App Code Updates (Only UI/Features) vs Auto Data Sync */}
                    <div
                      className={`rounded-3xl overflow-hidden divide-y ${phoneCardSurface} ${
                        phoneDark ? 'divide-white/[0.06]' : 'divide-slate-100'
                      }`}
                    >
                      <div className="px-4 py-3.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-bold">
                            {isPhoneAr
                              ? `إصدار التطبيق: ${currentAppVersion}`
                              : `App Release: ${currentAppVersion}`}
                          </div>
                          {pendingCodeUpdateVersion ? (
                            <button
                              type="button"
                              onClick={onApplyCodeUpdate}
                              className="px-3 py-1 rounded-xl bg-sky-600 text-white text-[11px] font-bold"
                            >
                              {isPhoneAr
                                ? `Update إلى ${pendingCodeUpdateVersion}`
                                : `Update to ${pendingCodeUpdateVersion}`}
                            </button>
                          ) : (
                            <span className={`text-[10px] font-bold ${phoneAccentText}`}>
                              {isPhoneAr ? 'أحدث إصدار ✓' : 'Up to date ✓'}
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed">
                          {isPhoneAr
                            ? 'تُحدّث الشركات والفرص وردود القبول وذكاء AI تلقائياً في الخلفية بدون Update؛ يظهر زر Update فقط عند تغيير شكل أو مميزات التطبيق.'
                            : 'Companies, decisions & AI rankings evolve silently in the background. The Update button appears only when new app UI features ship.'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setDeleteModalOpen(true)}
                        className={`w-full min-h-[48px] px-4 flex items-center justify-between text-xs font-semibold transition-colors ${
                          phoneDark
                            ? 'text-rose-400 hover:bg-rose-950/20'
                            : 'text-rose-600 hover:bg-rose-50/60'
                        }`}
                      >
                        <span>{isPhoneAr ? 'حذف الحساب نهائياً' : 'Delete Account'}</span>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {deletedBanner && (
                      <div
                        className={`p-3.5 rounded-2xl text-[11px] ${
                          phoneDark
                            ? 'bg-amber-950/40 text-amber-200'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {isPhoneAr
                          ? 'محاكاة: تم مسح بيانات الطالب وتجهيل الطلبات السابقة مع إبقاء البيانات المحاسبية.'
                          : 'Simulated: Student auth/docs wiped; accounting record anonymized.'}
                      </div>
                    )}

                    {/* Bottom Anchor: Quiet Built With AURA Credit */}
                    <div className="pt-3 pb-1 flex flex-col items-center gap-1">
                      <BuiltWithAuraCredit
                        companyName={brand.companyName}
                        size="footer"
                        forceDark={phoneDark}
                      />
                      <span className="text-[10px] text-slate-400 tabular-nums">
                        {brand.appName} {currentAppVersion}
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* TAB 1: EXPLORE FEED (NORMAL / LOADING / EMPTY / ERROR) */}
                {overlay === 'none' && activeTab === 'explore' && (
                  <motion.div
                    key={`tab-explore-${feedMode}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3.5 pb-4"
                  >
                    {/* Sleek Search Input */}
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          if (feedMode !== 'normal') setFeedMode('normal');
                        }}
                        placeholder={
                          isPhoneAr
                            ? 'ابحث عن تدريب أو شركة أو مدينة...'
                            : 'Search internship, company, city...'
                        }
                        className={`w-full min-h-[44px] ps-10 pe-3.5 text-xs rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                          phoneDark
                            ? 'bg-[#0F1422] border border-white/[0.08] text-slate-100 placeholder:text-slate-500'
                            : 'bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400'
                        }`}
                      />
                    </div>

                    {/* Sliding Segmented Filter Tabs */}
                    <div
                      className={`flex items-center gap-1 p-1 rounded-2xl ${
                        phoneDark
                          ? 'bg-[#0F1422] border border-white/[0.06]'
                          : 'bg-slate-200/75'
                      }`}
                    >
                      {(
                        [
                          { id: 'all', labelAr: 'الكل', labelEn: 'All' },
                          { id: 'software', labelAr: 'برمجة', labelEn: 'Software' },
                          { id: 'design', labelAr: 'تصميم', labelEn: 'Design' },
                          { id: 'data', labelAr: 'بيانات', labelEn: 'Data' },
                        ] as const
                      ).map((cat) => {
                        const active =
                          fieldFilter === cat.id && feedMode === 'normal';
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              setFieldFilter(cat.id);
                              setFeedMode('normal');
                            }}
                            className={`relative flex-1 py-2 text-[11px] font-semibold rounded-xl transition-colors whitespace-nowrap ${
                              active
                                ? phoneDark
                                  ? 'text-[#04110D] font-bold'
                                  : 'text-white font-bold'
                                : phoneDark
                                  ? 'text-slate-400 hover:text-slate-200'
                                  : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="phone-filter-pill"
                                transition={{
                                  type: 'spring',
                                  stiffness: 450,
                                  damping: 32,
                                }}
                                className={`absolute inset-0 rounded-xl shadow-sm ${
                                  phoneDark ? 'bg-[#00E5B0]' : 'bg-emerald-600'
                                }`}
                              />
                            )}
                            <span className="relative z-10">
                              {isPhoneAr ? cat.labelAr : cat.labelEn}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {feedMode === 'loading' ? (
                      <div className="space-y-3" aria-label="Loading shimmer cards">
                        {[1, 2, 3].map((n) => (
                          <div
                            key={n}
                            className={`p-4 rounded-3xl flex items-center gap-3.5 animate-pulse ${phoneCardSurface}`}
                          >
                            <div
                              className={`arch-frame w-11 h-12 shrink-0 ${
                                phoneDark ? 'bg-white/[0.08]' : 'bg-slate-200'
                              }`}
                            />
                            <div className="flex-1 space-y-2">
                              <div
                                className={`h-3 w-24 rounded-full ${
                                  phoneDark ? 'bg-white/[0.08]' : 'bg-slate-200'
                                }`}
                              />
                              <div
                                className={`h-4 w-4/5 rounded-full ${
                                  phoneDark ? 'bg-white/[0.1]' : 'bg-slate-200'
                                }`}
                              />
                              <div
                                className={`h-2.5 w-1/2 rounded-full ${
                                  phoneDark ? 'bg-white/[0.06]' : 'bg-slate-200'
                                }`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : feedMode === 'error' ? (
                      <div
                        className={`p-6 rounded-3xl text-center space-y-3 my-4 ${phoneCardSurface}`}
                      >
                        <div
                          className={`arch-frame w-14 h-16 mx-auto flex items-center justify-center ${
                            phoneDark
                              ? 'bg-rose-950/50 text-rose-400'
                              : 'bg-rose-50 text-rose-600'
                          }`}
                        >
                          <WifiOff className="w-6 h-6" />
                        </div>
                        <div className="font-display text-sm font-bold">
                          {isPhoneAr
                            ? 'يبدو أن الاتصال مقطوع حالياً'
                            : 'Connection Lost for a Moment'}
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed">
                          {isPhoneAr
                            ? 'تأكد من اتصالك بالإنترنت وأعد المحاولة بكل هدوء (بدون رسائل أخطاء تقنية).'
                            : 'Check your connection and retry cleanly (zero technical stack traces).'}
                        </p>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => handleSelectScenario('explore_normal')}
                          className={`arch-frame inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold shadow-md ${
                            phoneDark
                              ? 'bg-[#00E5B0] text-[#04110D]'
                              : 'bg-emerald-600 text-white'
                          }`}
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>{isPhoneAr ? 'إعادة المحاولة' : 'Try Again'}</span>
                        </motion.button>
                      </div>
                    ) : feedMode === 'empty' || filteredOpps.length === 0 ? (
                      <div
                        className={`p-6 rounded-3xl text-center space-y-3 my-4 ${phoneCardSurface}`}
                      >
                        <div className="flex justify-center text-slate-400 dark:text-slate-500">
                          <ArchEmptyIllustration className="w-20 h-20" />
                        </div>
                        <div className="font-display text-sm font-bold">
                          {isPhoneAr
                            ? 'لا توجد فرص تطابق بحثك الآن'
                            : 'Nothing Matches Those Filters'}
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed">
                          {isPhoneAr
                            ? 'جرّب تغيير المجال أو مسح كلمات البحث لاستكشاف فرص جديدة.'
                            : 'Clear a filter or try another track to discover fresh seats.'}
                        </p>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => handleSelectScenario('explore_normal')}
                          className={`arch-frame px-5 py-2.5 text-xs font-bold ${
                            phoneDark
                              ? 'bg-[#00E5B0] text-[#04110D]'
                              : 'bg-emerald-600 text-white'
                          }`}
                        >
                          {isPhoneAr ? 'عرض كل الفرص' : 'Show All Opportunities'}
                        </motion.button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {filteredOpps.map((opp, idx) => {
                          const applied = applications.some(
                            (a) => a.oppId === opp.id && a.status !== 'cancelled'
                          );
                          const seatsLeft = opp.seatsTotal - opp.seatsReserved;
                          const fillPct = Math.round(
                            (opp.seatsReserved / opp.seatsTotal) * 100
                          );
                          const isFeatured = idx === 0 && fieldFilter === 'all' && !searchQuery;

                          if (isFeatured) {
                            return (
                              <motion.button
                                key={opp.id}
                                type="button"
                                whileTap={{ scale: 0.985 }}
                                onClick={() => handleOpenDetail(opp.id)}
                                className="relative overflow-hidden w-full text-start p-5 rounded-3xl border border-[#00E5B0]/30 bg-gradient-to-br from-[#0A111D] via-[#0D1A29] to-[#1A1335] text-white shadow-xl shadow-black/30 space-y-3 transition-shadow"
                              >
                                <div className="flex items-center justify-between gap-2 text-[11px]">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="font-semibold text-[#00E5B0] truncate">
                                      {opp.companyDisplayName}
                                    </span>
                                    <span className="px-1.5 py-0.5 rounded-full bg-white/10 text-slate-200 text-[9px] font-bold shrink-0">
                                      {opp.opportunityKind === 'paid_academy' || opp.isPaidTraining
                                        ? isPhoneAr
                                          ? 'أكاديمية مدفوعة'
                                          : 'Paid Academy'
                                        : opp.opportunityKind === 'entry_job'
                                          ? isPhoneAr
                                            ? 'وظيفة خريج'
                                            : 'Entry Job'
                                          : isPhoneAr
                                            ? 'تدريب شركة'
                                            : 'Company'}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    {opp.recommended && (
                                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#00E5B0]/20 text-[#00E5B0] text-[10px] font-bold">
                                        <Sparkles className="w-2.5 h-2.5" />
                                        <span>
                                          {isPhoneAr ? 'مُرشّحة لك' : 'Recommended for you'}
                                        </span>
                                      </span>
                                    )}
                                    <span className="font-semibold text-violet-300">
                                      {opp.isPaidTraining
                                        ? `${opp.trainingFeeEgp} EGP`
                                        : isPhoneAr
                                          ? 'مجاني'
                                          : 'Free'}
                                    </span>
                                  </div>
                                </div>

                                <div className="font-display text-sm font-bold leading-snug">
                                  {isPhoneAr ? opp.titleAr : opp.titleEn}
                                </div>

                                <div className="text-[11px] text-slate-300 flex items-center gap-1.5">
                                  <span>{isPhoneAr ? opp.areaAr : opp.areaEn}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">
                                    {opp.durationWeeks}{' '}
                                    {isPhoneAr ? 'أسابيع' : 'wks'}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">
                                    {seatsLeft}{' '}
                                    {isPhoneAr ? 'مقعد متاح' : 'seats left'}
                                  </span>
                                </div>

                                <div className="space-y-1 pt-0.5">
                                  <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                                    <div
                                      className="h-full bg-[#00E5B0] rounded-full"
                                      style={{ width: `${fillPct}%` }}
                                    />
                                  </div>
                                </div>

                                <div className="pt-1 flex items-center justify-between text-xs font-semibold text-[#00E5B0]">
                                  <span>
                                    {applied
                                      ? isPhoneAr
                                        ? 'تم التقديم · عرض التفاصيل ✓'
                                        : 'Applied · View Details ✓'
                                      : isPhoneAr
                                        ? 'التفاصيل والتقديم'
                                        : 'Inspect & Apply'}
                                  </span>
                                  <ForwardChevron className="w-4 h-4" />
                                </div>
                              </motion.button>
                            );
                          }

                          return (
                            <motion.button
                              key={opp.id}
                              type="button"
                              whileTap={{ scale: 0.985 }}
                              onClick={() => handleOpenDetail(opp.id)}
                              className={`w-full text-start p-4 rounded-3xl space-y-2.5 transition-all ${phoneCardSurface} ${
                                phoneDark ? 'hover:bg-white/[0.06]' : 'hover:shadow-md'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 text-[11px]">
                                <span className={`font-semibold truncate ${phoneAccentText}`}>
                                  {opp.companyDisplayName}
                                </span>
                                <div className="flex items-center gap-1 shrink-0">
                                  <span
                                    className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                                      opp.opportunityKind === 'paid_academy' || opp.isPaidTraining
                                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                        : opp.opportunityKind === 'entry_job'
                                          ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                                          : 'bg-emerald-500/15 text-emerald-700 dark:text-[#00E5B0]'
                                    }`}
                                  >
                                    {opp.opportunityKind === 'paid_academy' || opp.isPaidTraining
                                      ? isPhoneAr
                                        ? 'أكاديمية مدفوعة'
                                        : 'Paid Academy'
                                      : opp.opportunityKind === 'entry_job'
                                        ? isPhoneAr
                                          ? 'وظيفة خريج'
                                          : 'Entry Job'
                                        : isPhoneAr
                                          ? 'تدريب شركة'
                                          : 'Company'}
                                  </span>
                                  {opp.recommended && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-[#00E5B0] text-[10px] font-bold">
                                      <Sparkles className="w-2.5 h-2.5" />
                                      <span>
                                        {isPhoneAr ? 'مُرشّحة' : 'Match'}
                                      </span>
                                    </span>
                                  )}
                                  <span
                                    className={`font-semibold tabular-nums ${
                                      opp.isPaidTraining
                                        ? 'text-amber-500'
                                        : phoneAccentText
                                    }`}
                                  >
                                    {opp.isPaidTraining
                                      ? `${opp.trainingFeeEgp} EGP`
                                      : isPhoneAr
                                        ? 'مجاني'
                                        : 'Free'}
                                  </span>
                                </div>
                              </div>

                              <div className="font-display text-xs font-bold leading-snug">
                                {isPhoneAr ? opp.titleAr : opp.titleEn}
                              </div>

                              <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-1.5">
                                <span>{isPhoneAr ? opp.areaAr : opp.areaEn}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">
                                  {seatsLeft} {isPhoneAr ? 'مقعد' : 'seats'}
                                </span>
                                {applied && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className={`font-semibold ${phoneAccentText}`}>
                                      {isPhoneAr ? 'تم التقديم ✓' : 'Applied ✓'}
                                    </span>
                                  </>
                                )}
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* TAB 2: MY APPLICATIONS (WITH STATUS + CANCEL RPC) */}
                {overlay === 'none' && activeTab === 'applied' && (
                  <motion.div
                    key="tab-applied"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3 pb-4"
                  >
                    {applications.map((app) => {
                      const opp = opportunities.find((o) => o.id === app.oppId);
                      if (!opp) return null;
                      const isCancelled = app.status === 'cancelled';
                      const canCancel =
                        app.status === 'submitted' ||
                        app.status === 'under_review' ||
                        app.status === 'interview_scheduled';
                      const statusLabel =
                        app.status === 'accepted'
                          ? isPhoneAr
                            ? 'مقبول ✓'
                            : 'Accepted ✓'
                          : app.status === 'rejected'
                            ? isPhoneAr
                              ? 'معتذر عنه'
                              : 'Declined'
                            : app.status === 'cancelled'
                              ? isPhoneAr
                                ? 'ملغي (تحرّر المقعد)'
                                : 'Cancelled'
                              : app.status === 'interview_scheduled'
                                ? isPhoneAr
                                  ? 'مقابلة مجدولة'
                                  : 'Interview'
                                : app.status === 'under_review'
                                  ? isPhoneAr
                                    ? 'قيد المراجعة'
                                    : 'In Review'
                                  : isPhoneAr
                                    ? 'وصل للشركة'
                                    : 'Submitted';

                      return (
                        <div
                          key={app.id}
                          className={`p-4 rounded-3xl space-y-3 ${phoneCardSurface} ${
                            isCancelled ? 'opacity-65' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className={`font-semibold truncate ${phoneAccentText}`}>
                              {opp.companyDisplayName}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                                app.status === 'accepted'
                                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-[#00E5B0]'
                                  : app.status === 'cancelled' || app.status === 'rejected'
                                    ? 'bg-slate-500/15 text-slate-500'
                                    : 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                              }`}
                            >
                              {statusLabel}
                            </span>
                          </div>

                          <div className="font-display text-xs font-bold">
                            {isPhoneAr ? opp.titleAr : opp.titleEn}
                          </div>

                          <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                            <span>
                              {app.sharedDocIds.length}{' '}
                              {isPhoneAr ? 'مستندات مشاركة' : 'docs shared'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{app.appliedAtLabel}</span>
                          </div>

                          <div
                            className={`pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 ${
                              phoneDark ? 'border-white/[0.07]' : 'border-slate-100'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => handleCopyCode(app.trackingCode)}
                              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold"
                            >
                              <span dir="ltr">{app.trackingCode}</span>
                              {copiedCode === app.trackingCode ? (
                                <Check className={`w-3.5 h-3.5 ${phoneAccentText}`} />
                              ) : (
                                <Copy className="w-3.5 h-3.5 text-slate-400" />
                              )}
                            </button>

                            <div className="flex items-center gap-2">
                              {canCancel && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCancelApplication(app.id, opp.id)
                                  }
                                  className="text-[11px] font-semibold text-rose-500 hover:underline"
                                >
                                  {isPhoneAr ? 'إلغاء الطلب' : 'Cancel'}
                                </button>
                              )}
                              {!isCancelled ? (
                                <button
                                  type="button"
                                  onClick={() => handleOpenDetail(opp.id)}
                                  className={`text-[11px] font-semibold ${phoneAccentText}`}
                                >
                                  {isPhoneAr
                                    ? 'عرض العنوان المفتوح'
                                    : 'View Unlocked Branch'}
                                </button>
                              ) : (
                                <span className="text-[10px] text-slate-400">
                                  {isPhoneAr
                                    ? 'الفرع مقفول مجدداً'
                                    : 'Branch locked'}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                )}

                {/* TAB 3: DOCUMENTS VAULT + AI-2 PORTFOLIO BUILDER */}
                {overlay === 'none' && activeTab === 'docs' && (
                  <motion.div
                    key={`tab-docs-${docsSubView}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3 pb-4"
                  >
                    {/* Segmented Sub-view Switch: Docs Vault vs AI-2 Portfolio */}
                    <div
                      className={`grid grid-cols-2 gap-1 p-1 rounded-2xl ${
                        phoneDark
                          ? 'bg-[#0F1422] border border-white/[0.06]'
                          : 'bg-slate-200/75'
                      }`}
                    >
                      {(
                        [
                          {
                            id: 'vault',
                            ar: 'خزنة المستندات',
                            en: 'Docs Vault',
                          },
                          {
                            id: 'portfolio',
                            ar: 'البورتفوليو (AI-2)',
                            en: 'Portfolio (AI-2)',
                          },
                        ] as const
                      ).map((sub) => {
                        const active = docsSubView === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => setDocsSubView(sub.id)}
                            className={`relative py-2 text-[11px] font-semibold rounded-xl transition-colors ${
                              active
                                ? phoneDark
                                  ? 'text-[#04110D] font-bold'
                                  : 'text-white font-bold'
                                : 'text-slate-500'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="phone-docs-subview"
                                transition={{
                                  type: 'spring',
                                  stiffness: 450,
                                  damping: 32,
                                }}
                                className={`absolute inset-0 rounded-xl ${
                                  phoneDark ? 'bg-[#00E5B0]' : 'bg-emerald-600'
                                }`}
                              />
                            )}
                            <span className="relative z-10">
                              {isPhoneAr ? sub.ar : sub.en}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {docsSubView === 'vault' ? (
                      <>
                        {/* Mandatory National ID Privacy Warning */}
                        <div
                          className={`p-4 rounded-3xl flex items-start gap-2.5 border ${
                            phoneDark
                              ? 'bg-amber-950/30 border-amber-500/20 text-amber-200'
                              : 'bg-amber-50 border-amber-200 text-amber-900'
                          }`}
                        >
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                          <p className="text-[11px] leading-relaxed">
                            {isPhoneAr
                              ? 'تنبيه خصوصية: قم بتغطية الرقم القومي داخل بيان الدرجات قبل رفعه. التطبيق لا يجمع أبداً الرقم القومي أو عنوان السكن.'
                              : 'Privacy Notice: Mask your National ID number before uploading transcripts. We never collect national IDs or home addresses.'}
                          </p>
                        </div>

                        {docs.map((doc) => (
                          <div
                            key={doc.id}
                            className={`p-4 rounded-3xl flex items-center justify-between gap-3 ${phoneCardSurface}`}
                          >
                            <div className="space-y-0.5 min-w-0">
                              <div className="text-xs font-semibold truncate">
                                {isPhoneAr ? doc.titleAr : doc.titleEn}
                              </div>
                              <div dir="ltr" className="text-[10px] font-mono text-slate-500">
                                {doc.meta}
                              </div>
                            </div>
                            <div
                              className={`arch-frame w-9 h-10 flex items-center justify-center shrink-0 ${
                                phoneDark
                                  ? 'bg-[#00E5B0]/15 text-[#00E5B0]'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              <FileText className="w-4 h-4" />
                            </div>
                          </div>
                        ))}

                        {addDocOpen ? (
                          <form
                            onSubmit={handleAddSampleDoc}
                            className={`p-4 rounded-3xl space-y-3 ${phoneCardSurface}`}
                          >
                            <input
                              type="text"
                              required
                              value={newDocTitle}
                              onChange={(e) => setNewDocTitle(e.target.value)}
                              placeholder={
                                isPhoneAr
                                  ? 'اسم المشروع أو الشهادة...'
                                  : 'Project or certificate title...'
                              }
                              className={`w-full px-3.5 py-2.5 text-xs rounded-2xl ${
                                phoneDark
                                  ? 'bg-white/[0.05] text-white border border-white/[0.08]'
                                  : 'bg-slate-50 text-slate-900 border border-slate-200'
                              }`}
                            />
                            <label
                              className={`flex items-start gap-2 p-2.5 rounded-2xl text-[11px] cursor-pointer ${
                                phoneDark ? 'bg-white/[0.04]' : 'bg-slate-50'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={idMaskAttested}
                                onChange={(e) => setIdMaskAttested(e.target.checked)}
                                className="w-4 h-4 mt-0.5 accent-emerald-500 shrink-0"
                              />
                              <span>
                                {isPhoneAr
                                  ? 'أؤكد تغطية الرقم القومي وأي بيانات حساسة قبل الرفع'
                                  : 'I confirm my National ID number is covered before upload'}
                              </span>
                            </label>
                            <div className="flex gap-2">
                              <button
                                type="submit"
                                disabled={!idMaskAttested || !newDocTitle.trim()}
                                className={`arch-frame flex-1 py-2.5 text-xs font-bold disabled:opacity-40 ${
                                  phoneDark
                                    ? 'bg-[#00E5B0] text-[#04110D]'
                                    : 'bg-emerald-600 text-white'
                                }`}
                              >
                                {isPhoneAr ? 'إضافة' : 'Add'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setAddDocOpen(false)}
                                className={`px-4 py-2.5 text-xs font-semibold rounded-2xl ${
                                  phoneDark
                                    ? 'bg-white/[0.07] text-slate-300'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {isPhoneAr ? 'إلغاء' : 'Cancel'}
                              </button>
                            </div>
                          </form>
                        ) : (
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setAddDocOpen(true)}
                            className={`arch-frame w-full min-h-[48px] text-xs font-bold flex items-center justify-center gap-1.5 ${
                              phoneDark
                                ? 'bg-[#00E5B0]/15 text-[#00E5B0] hover:bg-[#00E5B0]/25'
                                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80'
                            }`}
                          >
                            <Plus className="w-4 h-4" />
                            <span>
                              {isPhoneAr
                                ? 'رفع مستند أو إضافة رابط مشروع'
                                : 'Upload PDF or Add Project Link'}
                            </span>
                          </motion.button>
                        )}
                      </>
                    ) : (
                      /* SUB-VIEW: AUTONOMOUS AI-2 PORTFOLIO BUILDER */
                      <div className="space-y-3">
                        <div
                          className={`p-3.5 rounded-2xl flex items-start gap-2.5 text-[11px] ${
                            phoneDark
                              ? 'bg-[#00E5B0]/10 text-emerald-100 border border-[#00E5B0]/20'
                              : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                          }`}
                        >
                          <Sparkles className={`w-4 h-4 mt-0.5 shrink-0 ${phoneAccentText}`} />
                          <span className="leading-relaxed">
                            {isPhoneAr
                              ? 'يعمل الذكاء الاصطناعي تلقائياً في الخلفية: يقيّم كل مشروع أو مستند ترفعه، يحدّث البورتفوليو، ويقترح لك الفرص المناسبة.'
                              : 'Always-on background AI automatically evaluates every project you add, enriches your portfolio, & generates job suggestions.'}
                          </span>
                        </div>

                        <form
                          onSubmit={handleAnalyzeProject}
                          className={`p-4 rounded-3xl space-y-2.5 ${phoneCardSurface}`}
                        >
                          <div className="flex items-center gap-1.5 text-xs font-bold">
                            <Sparkles className={`w-4 h-4 ${phoneAccentText}`} />
                            <span>
                              {isPhoneAr
                                ? 'إضافة مشروع (يُقيّمه AI تلقائياً في الخلفية)'
                                : 'Add Project (Auto-Assessed by Background AI)'}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              required
                              value={newProjTitle}
                              onChange={(e) => setNewProjTitle(e.target.value)}
                              placeholder={
                                isPhoneAr
                                  ? 'اسم المشروع أو رابط GitHub...'
                                  : 'Project name or repo URL...'
                              }
                              className={`flex-1 px-3 py-2 text-xs rounded-xl ${
                                phoneDark
                                  ? 'bg-white/[0.05] text-white border border-white/10'
                                  : 'bg-slate-50 text-slate-900 border border-slate-200'
                              }`}
                            />
                            <button
                              type="submit"
                              className={`px-3.5 py-2 rounded-xl text-[11px] font-bold ${
                                phoneDark
                                  ? 'bg-[#00E5B0] text-[#04110D]'
                                  : 'bg-emerald-600 text-white'
                              }`}
                            >
                              {isPhoneAr ? 'إضافة' : 'Add'}
                            </button>
                          </div>
                        </form>

                        {projects.map((proj) => (
                          <div
                            key={proj.id}
                            className={`p-4 rounded-3xl space-y-2.5 ${phoneCardSurface}`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="font-display text-xs font-bold">
                                {isPhoneAr ? proj.titleAr : proj.titleEn}
                              </div>
                              <PhoneToggleSwitch
                                checked={proj.visibleToCompanies}
                                onToggle={() =>
                                  setProjects((prev) =>
                                    prev.map((p) =>
                                      p.id === proj.id
                                        ? {
                                            ...p,
                                            visibleToCompanies: !p.visibleToCompanies,
                                          }
                                        : p
                                    )
                                  )
                                }
                                label={
                                  isPhoneAr ? 'إظهار للشركات' : 'Visible to companies'
                                }
                                phoneDark={phoneDark}
                              />
                            </div>

                            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                              {isPhoneAr ? proj.summaryAr : proj.summaryEn}
                            </p>

                            <div className="flex flex-wrap gap-1.5">
                              {proj.skills.map((sk) => (
                                <span
                                  key={sk}
                                  className="px-2 py-0.5 rounded-lg text-[10px] font-mono bg-sky-500/15 text-sky-700 dark:text-sky-300"
                                >
                                  {sk}
                                </span>
                              ))}
                            </div>

                            <div
                              className={`p-2.5 rounded-2xl text-[10px] space-y-1 ${
                                phoneDark ? 'bg-white/[0.04]' : 'bg-slate-50'
                              }`}
                            >
                              <div className={`font-bold ${phoneAccentText}`}>
                                {isPhoneAr
                                  ? 'سؤال جاهز للمقابلة:'
                                  : 'Interview Follow-up Prep:'}
                              </div>
                              <div>
                                {(isPhoneAr
                                  ? proj.followupQuestionsAr
                                  : proj.followupQuestionsEn)[0]}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* TAB 4: ACCOUNT (PROFILE PHOTO + EDIT UNIVERSITY & ACADEMIC YEAR) */}
                {overlay === 'none' && activeTab === 'account' && (
                  <motion.div
                    key="tab-account"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3.5 pb-4"
                  >
                    <div className={`p-4 rounded-3xl space-y-3 ${phoneCardSurface}`}>
                      <div className="flex items-center gap-3.5">
                        <label className="relative cursor-pointer shrink-0 group">
                          <div className="arch-frame w-14 h-16 overflow-hidden bg-gradient-to-br from-[#00E5B0] to-[#7C3AED] text-[#04110D] font-extrabold text-base flex items-center justify-center shadow-md">
                            {studentProfile.avatarUrl ? (
                              <img
                                src={studentProfile.avatarUrl}
                                alt={studentProfile.fullName}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              studentProfile.fullName
                                .trim()
                                .split(/\s+/)
                                .slice(0, 2)
                                .map((p) => p[0] ?? '')
                                .join('') || 'CV'
                            )}
                          </div>
                          <span className="absolute -bottom-1 -end-1 w-6 h-6 rounded-full bg-slate-900 dark:bg-[#00E5B0] text-white dark:text-[#04110D] flex items-center justify-center shadow">
                            <Camera className="w-3 h-3" />
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleStudentAvatarChange}
                            className="sr-only"
                          />
                        </label>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-display text-sm font-bold truncate">
                              {studentProfile.fullName}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                                studentProfile.universityVerified === 'verified_edu_email' ||
                                studentProfile.universityVerified === 'verified_id_card'
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-[#00E5B0]'
                                  : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              {studentProfile.universityVerified === 'verified_edu_email'
                                ? isPhoneAr
                                  ? 'موثّق .edu.eg ✓'
                                  : '.edu.eg Verified ✓'
                                : studentProfile.universityVerified === 'verified_id_card'
                                  ? isPhoneAr
                                    ? 'كارنيه موثّق ✓'
                                    : 'ID Verified ✓'
                                  : isPhoneAr
                                    ? 'بانتظار التوثيق'
                                    : 'Unverified'}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 truncate mt-0.5">
                            {(() => {
                              const uni =
                                EGYPT_UNIVERSITIES.find(
                                  (u) => u.id === studentProfile.universityId
                                ) ?? EGYPT_UNIVERSITIES[0];
                              const statusTxt =
                                studentProfile.academicStatus === 'graduate'
                                  ? isPhoneAr
                                    ? 'خريج'
                                    : 'Graduate'
                                  : isPhoneAr
                                    ? 'طالب'
                                    : 'Student';
                              return `${isPhoneAr ? uni.nameAr : uni.nameEn} · ${statusTxt} · ${studentProfile.academicOrGradYear.split(' / ')[isPhoneAr ? 0 : 1]}`;
                            })()}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate mt-0.5">
                            {isPhoneAr ? studentProfile.governorateAr : studentProfile.governorateEn} ·{' '}
                            {isPhoneAr ? studentProfile.availabilityAr : studentProfile.availabilityEn}
                            {studentProfile.gpaOptional ? ` · GPA ${studentProfile.gpaOptional}` : ''}
                          </div>
                          <div className="mt-1.5 flex flex-wrap items-center gap-2">
                            <label className={`text-[10px] font-bold cursor-pointer ${phoneAccentText}`}>
                              <span>{isPhoneAr ? 'تغيير صورة البروفايل' : 'Change Photo'}</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleStudentAvatarChange}
                                className="sr-only"
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() => {
                                setStudentProfile((prev) => ({
                                  ...prev,
                                  universityVerified:
                                    prev.universityVerified === 'verified_edu_email'
                                      ? 'verified_id_card'
                                      : 'verified_edu_email',
                                }));
                                onAppendAiLog(
                                  'تحديث شارة توثيق الجامعة (.edu.eg)',
                                  'Toggled University Verification Tier',
                                  'حدّث AI-3 شارة الثقة المجانية لإيميل الـ HR.',
                                  'AI-3 updated free trust badge for company HR emails.'
                                );
                              }}
                              className="text-[10px] font-semibold text-sky-600 dark:text-sky-400"
                            >
                              {isPhoneAr ? 'تبديل توثيق .edu.eg / كارنيه' : 'Toggle .edu.eg / ID'}
                            </button>
                            {studentProfile.avatarUrl && (
                              <button
                                type="button"
                                onClick={() =>
                                  setStudentProfile((prev) => ({
                                    ...prev,
                                    avatarUrl: undefined,
                                  }))
                                }
                                className="text-[10px] font-semibold text-rose-500"
                              >
                                {isPhoneAr ? 'إزالة' : 'Remove'}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Editable University, Student/Graduate & Academic Year Card */}
                    <div className={`p-4 rounded-3xl space-y-3 ${phoneCardSurface}`}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <GraduationCap className={`w-4 h-4 ${phoneAccentText}`} />
                          <span>
                            {isPhoneAr
                              ? 'تعديل الجامعة والسنة الدراسية'
                              : 'Edit University & Study Year'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEditingAccountAcademic((v) => !v)}
                          className={`text-[11px] font-bold ${phoneAccentText}`}
                        >
                          {editingAccountAcademic
                            ? isPhoneAr
                              ? 'تم ✓'
                              : 'Done ✓'
                            : isPhoneAr
                              ? 'تعديل'
                              : 'Edit'}
                        </button>
                      </div>

                      {editingAccountAcademic && (
                        <div className="space-y-2.5 pt-1">
                          <div
                            className={`grid grid-cols-2 gap-1 p-1 rounded-2xl ${
                              phoneDark ? 'bg-white/[0.05]' : 'bg-slate-100'
                            }`}
                          >
                            {(
                              [
                                {
                                  id: 'student',
                                  ar: 'طالب جامعي',
                                  en: 'Student',
                                  defaultYear: 'الفرقة الثالثة / Year 3',
                                },
                                {
                                  id: 'graduate',
                                  ar: 'خريج',
                                  en: 'Graduate',
                                  defaultYear: 'دفعة 2025 / Class 2025',
                                },
                              ] as const
                            ).map((st) => {
                              const active = studentProfile.academicStatus === st.id;
                              return (
                                <button
                                  key={st.id}
                                  type="button"
                                  onClick={() => {
                                    setStudentProfile((prev) => ({
                                      ...prev,
                                      academicStatus: st.id,
                                      academicOrGradYear: st.defaultYear,
                                    }));
                                    onAppendAiLog(
                                      `تعديل الوضع الأكاديمي (${st.ar})`,
                                      `Updated academic status (${st.en})`,
                                      'أعاد AI ترتيب الفرص المناسبة تلقائياً بدون App Update.',
                                      'AI re-ranked opportunities automatically.'
                                    );
                                  }}
                                  className={`py-1.5 rounded-xl text-[11px] font-bold transition-all ${
                                    active
                                      ? phoneDark
                                        ? 'bg-[#00E5B0] text-[#04110D]'
                                        : 'bg-emerald-600 text-white'
                                      : 'text-slate-500'
                                  }`}
                                >
                                  {isPhoneAr ? st.ar : st.en}
                                </button>
                              );
                            })}
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {(studentProfile.academicStatus === 'student'
                              ? [
                                  'الفرقة الأولى / Year 1',
                                  'الفرقة الثانية / Year 2',
                                  'الفرقة الثالثة / Year 3',
                                  'الفرقة الرابعة / Year 4',
                                  'الفرقة الخامسة / Year 5+',
                                ]
                              : [
                                  'دفعة 2026 / Class 2026',
                                  'دفعة 2025 / Class 2025',
                                  'دفعة 2024 / Class 2024',
                                  'دفعة 2023 / Class 2023',
                                ]
                            ).map((yr) => {
                              const active = studentProfile.academicOrGradYear === yr;
                              return (
                                <button
                                  key={yr}
                                  type="button"
                                  onClick={() => {
                                    setStudentProfile((prev) => ({
                                      ...prev,
                                      academicOrGradYear: yr,
                                    }));
                                    onAppendAiLog(
                                      `تحديث السنة (${yr.split(' / ')[0]})`,
                                      `Updated year (${yr.split(' / ')[1]})`,
                                      'ضبط AI الترشيحات للسنة الدراسية الجديدة تلقائياً.',
                                      'AI adapted study-year recommendations silently.'
                                    );
                                  }}
                                  className={`px-2 py-1 rounded-xl text-[10px] font-bold ${
                                    active
                                      ? phoneDark
                                        ? 'bg-[#00E5B0]/25 text-[#00E5B0] ring-1 ring-[#00E5B0]'
                                        : 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-500'
                                      : phoneDark
                                        ? 'bg-white/[0.05] text-slate-300'
                                        : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {yr.split(' / ')[isPhoneAr ? 0 : 1]}
                                </button>
                              );
                            })}
                          </div>

                          <input
                            type="text"
                            value={accountUniQuery}
                            onChange={(e) => setAccountUniQuery(e.target.value)}
                            placeholder={
                              isPhoneAr
                                ? 'ابحث لتغيير جامعتك في مصر...'
                                : 'Search to change Egyptian university...'
                            }
                            className={`w-full px-3 py-1.5 text-[11px] rounded-xl ${
                              phoneDark
                                ? 'bg-white/[0.05] text-white border border-white/10'
                                : 'bg-slate-50 text-slate-900 border border-slate-200'
                            }`}
                          />

                          <div
                            className={`max-h-28 overflow-y-auto rounded-2xl border divide-y ${
                              phoneDark
                                ? 'bg-[#080C16] border-white/10 divide-white/[0.06]'
                                : 'bg-slate-50 border-slate-200 divide-slate-200/70'
                            }`}
                          >
                            {EGYPT_UNIVERSITIES.filter((u) => {
                              const q = accountUniQuery.trim().toLowerCase();
                              if (!q) return true;
                              return (
                                u.nameAr.toLowerCase().includes(q) ||
                                u.nameEn.toLowerCase().includes(q) ||
                                u.cityAr.toLowerCase().includes(q)
                              );
                            }).map((u) => {
                              const picked = studentProfile.universityId === u.id;
                              return (
                                <button
                                  key={u.id}
                                  type="button"
                                  onClick={() => {
                                    setStudentProfile((prev) => ({
                                      ...prev,
                                      universityId: u.id,
                                    }));
                                    onAppendAiLog(
                                      `تغيير الجامعة إلى ${u.nameAr}`,
                                      `Changed university to ${u.nameEn}`,
                                      'أعاد AI حساب أقرب الفرص للجامعة الجديدة تلقائياً.',
                                      'AI updated proximity & university match signals silently.'
                                    );
                                  }}
                                  className={`w-full px-3 py-1.5 text-start flex items-center justify-between gap-2 text-[11px] ${
                                    picked
                                      ? phoneDark
                                        ? 'bg-[#00E5B0]/15 text-[#00E5B0] font-bold'
                                        : 'bg-emerald-50 text-emerald-800 font-bold'
                                      : 'hover:bg-black/5 dark:hover:bg-white/5'
                                  }`}
                                >
                                  <span className="truncate">
                                    {isPhoneAr ? u.nameAr : u.nameEn}
                                  </span>
                                  <span className="text-[9px] text-slate-400 shrink-0">
                                    {isPhoneAr ? u.cityAr : u.cityEn}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className={`p-4 rounded-3xl space-y-2 ${phoneCardSurface}`}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <ShieldCheck className={`w-4 h-4 ${phoneAccentText}`} />
                          <span>
                            {isPhoneAr ? 'حالة موافقة المشاركة:' : 'Sharing Consent:'}
                          </span>
                        </span>
                        <span
                          className={`text-[11px] font-semibold ${
                            shareConsent ? phoneAccentText : 'text-amber-500'
                          }`}
                        >
                          {shareConsent
                            ? isPhoneAr
                              ? 'مفعلة بإرادتك'
                              : 'Active'
                            : isPhoneAr
                              ? 'غير مفعلة بعد'
                              : 'Not set'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        {isPhoneAr
                          ? 'لا يُشارك أي ملف عند التصفح؛ تتحكم في كل طلب تقديم بشكل منفصل.'
                          : 'Nothing is shared while browsing; you pick exact documents per application.'}
                      </p>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setOverlay('settings')}
                      className={`w-full min-h-[50px] px-4 rounded-3xl flex items-center justify-between text-xs font-semibold ${phoneCardSurface}`}
                    >
                      <span>
                        {isPhoneAr
                          ? 'الإعدادات الشاملة، اللغة، والمظهر'
                          : 'Full Settings, Language & Theme'}
                      </span>
                      <ForwardChevron className="w-4 h-4 text-slate-400" />
                    </motion.button>

                    <div className="pt-4 flex flex-col items-center gap-1">
                      <BuiltWithAuraCredit
                        companyName={brand.companyName}
                        size="footer"
                        forceDark={phoneDark}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Slide-Up Drag-To-Dismiss Apply Bottom Sheet Inside Phone */}
            <AnimatePresence>
              {applySheetOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-30 bg-black/60 backdrop-blur-[3px] flex items-end"
                >
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                    drag="y"
                    dragConstraints={{ top: 0, bottom: 180 }}
                    dragElastic={{ top: 0.04, bottom: 0.35 }}
                    onDragEnd={(_, info) => {
                      if (info.offset.y > 70 || info.velocity.y > 350) {
                        setApplySheetOpen(false);
                      }
                    }}
                    className={`w-full rounded-t-[28px] border-t border-white/10 p-5 space-y-3.5 max-h-[84%] overflow-y-auto ${
                      phoneDark
                        ? 'bg-[#0F1422] text-slate-100'
                        : 'bg-white text-slate-900'
                    }`}
                  >
                    <div
                      className={`w-10 h-1.5 rounded-full mx-auto ${
                        phoneDark ? 'bg-white/20' : 'bg-slate-300'
                      }`}
                    />

                    <div className="flex items-center justify-between">
                      <h4 className="font-display text-sm font-bold">
                        {isPhoneAr
                          ? 'اختر المستندات المرسلة للشركة'
                          : 'Choose Documents to Share'}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setApplySheetOpen(false)}
                        aria-label={isPhoneAr ? 'إغلاق نافذة التقديم' : 'Close apply sheet'}
                        className="p-1.5 rounded-xl text-slate-400 hover:text-slate-200"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      {docs.map((doc) => {
                        const checked = selectedDocIds.includes(doc.id);
                        return (
                          <label
                            key={doc.id}
                            className={`flex items-center gap-2.5 p-3 rounded-2xl cursor-pointer text-xs transition-colors ${
                              checked
                                ? phoneDark
                                  ? 'bg-[#00E5B0]/15 text-[#00E5B0] ring-1 ring-[#00E5B0]/40'
                                  : 'bg-emerald-50 text-emerald-950 ring-1 ring-emerald-600/30'
                                : phoneDark
                                  ? 'bg-white/[0.04]'
                                  : 'bg-slate-50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => handleToggleDocShare(doc.id)}
                              className="w-4 h-4 accent-emerald-500"
                            />
                            <span className="truncate font-medium">
                              {isPhoneAr ? doc.titleAr : doc.titleEn}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    {/* Unticked-by-default explicit consent checkbox */}
                    <label
                      className={`flex items-start gap-2.5 p-3.5 rounded-2xl text-[11px] cursor-pointer ${
                        phoneDark ? 'bg-white/[0.03]' : 'bg-slate-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={shareConsent}
                        onChange={(e) => setShareConsent(e.target.checked)}
                        className="w-4 h-4 mt-0.5 accent-emerald-500 shrink-0"
                      />
                      <span className="leading-relaxed">
                        {isPhoneAr
                          ? 'أوافق صراحةً على مشاركة بيانات ملفي والمستندات المحددة فقط مع هذه الشركة (النسخ المرسلة للشركة لا يمكن استرجاعها، ويمكن سحب الموافقة مستقبلاً).'
                          : 'I explicitly consent to share my profile and selected documents only with this company (sent copies cannot be recalled; consent may be withdrawn later).'}
                      </span>
                    </label>

                    <motion.button
                      type="button"
                      whileTap={shareConsent ? { scale: 0.97 } : undefined}
                      disabled={!shareConsent}
                      onClick={handleSubmitApplication}
                      className={`arch-frame w-full min-h-[50px] text-xs font-bold transition-all ${
                        shareConsent
                          ? phoneDark
                            ? 'bg-[#00E5B0] text-[#04110D] shadow-lg shadow-[#00E5B0]/25'
                            : 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25'
                          : phoneDark
                            ? 'bg-white/[0.06] text-slate-500 cursor-not-allowed'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {isPhoneAr
                        ? `تأكيد الإرسال (${selectedDocIds.length} مستند)`
                        : `Confirm & Send (${selectedDocIds.length} docs)`}
                    </motion.button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Delete Account Safety Modal Inside Phone */}
            <AnimatePresence>
              {deleteModalOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-40 bg-black/65 backdrop-blur-[3px] flex items-center justify-center p-5"
                >
                  <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.94, opacity: 0 }}
                    className={`w-full rounded-3xl p-5 space-y-3.5 shadow-2xl border border-white/10 ${
                      phoneDark
                        ? 'bg-[#0F1422] text-slate-100'
                        : 'bg-white text-slate-900'
                    }`}
                  >
                    <div className="font-display text-sm font-bold text-rose-500">
                      {isPhoneAr ? 'تأكيد حذف الحساب' : 'Confirm Account Deletion'}
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {isPhoneAr
                        ? 'سيتم مسح ملفك وبيانات الدخول ومستنداتك نهائياً. اكتب DELETE للتأكيد:'
                        : 'Your profile, auth, and files will be permanently erased. Type DELETE to confirm:'}
                    </p>
                    <input
                      type="text"
                      dir="ltr"
                      value={deleteConfirmText}
                      onChange={(e) => setDeleteConfirmText(e.target.value)}
                      placeholder="DELETE"
                      className={`w-full px-3.5 py-2.5 text-xs font-mono rounded-2xl ${
                        phoneDark
                          ? 'bg-white/[0.05] text-white'
                          : 'bg-slate-50 text-slate-900'
                      }`}
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={deleteConfirmText.trim().toUpperCase() !== 'DELETE'}
                        onClick={() => {
                          setDeletedBanner(true);
                          setDeleteModalOpen(false);
                          setDeleteConfirmText('');
                        }}
                        className="flex-1 py-2.5 text-xs font-semibold rounded-2xl bg-rose-600 disabled:opacity-40 text-white"
                      >
                        {isPhoneAr ? 'حذف نهائي' : 'Delete Forever'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteModalOpen(false)}
                        className={`px-4 py-2.5 text-xs font-semibold rounded-2xl ${
                          phoneDark
                            ? 'bg-white/[0.07] text-slate-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {isPhoneAr ? 'إلغاء' : 'Cancel'}
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating Native Bottom Tab Dock Inside Phone (4 Tabs, >= 48px Targets, Arch Active Indicator) */}
            <div className="relative z-10 shrink-0 px-3 pb-2.5 pt-1">
              <nav
                aria-label={isPhoneAr ? 'شريط تنقل تطبيق الموبايل' : 'Mobile App Bottom Bar'}
                className={`h-[56px] rounded-[22px] border grid grid-cols-4 items-center px-1.5 backdrop-blur-xl shadow-lg ${
                  phoneDark
                    ? 'bg-[#0F1422]/90 border-white/[0.09] shadow-black/40'
                    : 'bg-white/95 border-slate-900/[0.08] shadow-slate-900/10'
                }`}
              >
                {(
                  [
                    {
                      id: 'explore',
                      labelAr: 'الفرص',
                      labelEn: 'Explore',
                      Icon: Compass,
                    },
                    {
                      id: 'applied',
                      labelAr: 'طلباتي',
                      labelEn: 'Applied',
                      Icon: Briefcase,
                    },
                    {
                      id: 'docs',
                      labelAr: 'المستندات',
                      labelEn: 'Docs',
                      Icon: FileText,
                    },
                    {
                      id: 'account',
                      labelAr: 'الحساب',
                      labelEn: 'Account',
                      Icon: User,
                    },
                  ] as const
                ).map(({ id, labelAr, labelEn, Icon }) => {
                  const active = overlay === 'none' && activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setOverlay('none');
                        setActiveTab(id);
                      }}
                      className={`relative min-h-[46px] rounded-[16px] flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors ${
                        active
                          ? phoneAccentText
                          : phoneDark
                            ? 'text-slate-400 hover:text-slate-200'
                            : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="phone-bottom-indicator"
                          transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                          className={`arch-frame absolute inset-0.5 -z-10 ${
                            phoneDark ? 'bg-[#00E5B0]/14' : 'bg-emerald-600/10'
                          }`}
                        />
                      )}
                      <Icon className="w-[18px] h-[18px]" />
                      <span>{isPhoneAr ? labelAr : labelEn}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      </div>

      <ArchDivider />

      {/* Post-Launch Update & Maintenance Playbook */}
      <PostLaunchUpdateGuide lang={lang} brandConfig={brandConfig} />
    </div>
  );
};
