import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  Building2,
  Check,
  Compass,
  Download,
  FileDown,
  Layers,
  Palette,
  Settings,
  Smartphone,
  Sparkles,
  Terminal,
  User,
} from 'lucide-react';
import {
  AccountDrawer,
  SettingsDrawer,
} from './components/AccountSettingsDrawers';
import { AdminCompanyBuilder } from './components/AdminCompanyBuilder';
import { AppIconSection } from './components/AppIconSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { AuraSplashOverlay } from './components/AuraSplashOverlay';
import { BrandMergeSection } from './components/BrandMergeSection';
import {
  BuiltWithAuraCredit,
  CelebrationBurst,
  CvBrandMark,
} from './components/CvBrandMark';
import { MobilePreviewSection } from './components/MobilePreviewSection';
import { OverviewSection } from './components/OverviewSection';
import { PromptsSection } from './components/PromptsSection';
import {
  DEFAULT_BRAND_CONFIG,
} from './data/handoffData';
import {
  INITIAL_AI_ADAPTATION_LOGS,
  INITIAL_MOBILE_APPLICATIONS,
  INITIAL_MOBILE_NOTIFICATIONS,
  INITIAL_MOBILE_OPPORTUNITIES,
  INITIAL_STUDENT_PROFILE,
  type AiAdaptationLogItem,
  type MobileSampleApplication,
  type MobileSampleNotification,
  type MobileSampleOpportunity,
  type StudentRegistrationProfile,
} from './data/mobilePreviewData';
import type {
  AccountProfile,
  BrandConfig,
  Language,
  TeamSizeOption,
} from './types/handoff';
import {
  generateFullHandoffMarkdown,
  resolveBrandTokens,
} from './utils/promptBuilder';
import {
  createDefaultUserSettings,
  deleteSavedUser,
  loadActiveUserState,
  normalizeUserKey,
  saveUserSettings,
  switchActiveUser,
  upsertAndSwitchUser,
  type MobileSimulatorPreferences,
  type UserAppSettings,
} from './utils/userSettingsStorage';

type ActiveTab =
  | 'overview'
  | 'mobile'
  | 'admin'
  | 'prompts'
  | 'architecture'
  | 'brand'
  | 'icon';

export default function App() {
  const [initialBundle] = useState(() => loadActiveUserState());
  const [savedAccounts, setSavedAccounts] = useState<AccountProfile[]>(
    initialBundle.accounts
  );
  const [account, setAccount] = useState<AccountProfile>(
    initialBundle.activeAccount
  );
  const [lang, setLang] = useState<Language>(initialBundle.settings.lang);
  const [dark, setDark] = useState<boolean>(initialBundle.settings.dark);
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [teamSize, setTeamSize] = useState<TeamSizeOption>(
    initialBundle.settings.teamSize
  );
  const [brandConfig, setBrandConfig] = useState<BrandConfig>(
    initialBundle.settings.brandConfig
  );
  const [completedChecklists, setCompletedChecklists] = useState<
    Record<string, boolean>
  >(initialBundle.settings.completedChecklists);
  const [qaChecked, setQaChecked] = useState<Record<number, boolean>>(
    initialBundle.settings.qaChecked
  );
  const [mobilePrefs, setMobilePrefs] = useState<MobileSimulatorPreferences>(
    initialBundle.settings.mobilePrefs
  );
  const [exportedBanner, setExportedBanner] = useState<boolean>(false);
  const [accountOpen, setAccountOpen] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);

  // Shared Live State Between Owner Admin Console (/admin) and Mobile App Simulator
  const [simOpportunities, setSimOpportunities] = useState<MobileSampleOpportunity[]>(
    INITIAL_MOBILE_OPPORTUNITIES
  );
  const [simApplications, setSimApplications] = useState<MobileSampleApplication[]>(
    INITIAL_MOBILE_APPLICATIONS
  );
  const [simNotifications, setSimNotifications] = useState<MobileSampleNotification[]>(
    INITIAL_MOBILE_NOTIFICATIONS
  );
  const [simStudentProfile, setSimStudentProfile] = useState<StudentRegistrationProfile>(
    INITIAL_STUDENT_PROFILE
  );
  const [simAiLogs, setSimAiLogs] = useState<AiAdaptationLogItem[]>(
    INITIAL_AI_ADAPTATION_LOGS
  );
  const [currentAppVersion, setCurrentAppVersion] = useState<string>('v1.1.0');
  const [pendingCodeUpdateVersion, setPendingCodeUpdateVersion] = useState<string | null>(
    null
  );

  const [showSplash, setShowSplash] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return false;
      const seen = window.sessionStorage.getItem('aura_splash_seen');
      return !seen;
    } catch {
      return false;
    }
  });

  const isAr = lang === 'ar';
  const resolvedBrand = resolveBrandTokens(brandConfig);

  const appendAiLog = useCallback(
    (triggerAr: string, triggerEn: string, effectAr: string, effectEn: string) => {
      setSimAiLogs((prev) => [
        {
          id: `adapt-${Date.now()}`,
          triggerAr,
          triggerEn,
          effectAr,
          effectEn,
          timestampLabel: isAr ? 'الآن · تلقائي' : 'Just now · Auto',
        },
        ...prev.slice(0, 9),
      ]);
    },
    [isAr]
  );

  const handleAdminPublishOpportunity = useCallback(
    (newOpp: MobileSampleOpportunity) => {
      setSimOpportunities((prev) => [newOpp, ...prev]);
      setSimNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          type: 'new_recommended_opportunity',
          titleAr: `فرصة جديدة من ${newOpp.companyDisplayName}`,
          titleEn: `New Opportunity at ${newOpp.companyDisplayName}`,
          bodyAr: `${newOpp.titleAr} — أضيفت مباشرة بدون الحاجة لتحديث التطبيق.`,
          bodyEn: `${newOpp.titleEn} — pushed live with zero App Update required.`,
          oppId: newOpp.id,
          read: false,
          timeLabelAr: 'الآن',
          timeLabelEn: 'Just now',
        },
        ...prev,
      ]);
      appendAiLog(
        `أضاف الأدمن شركة ${newOpp.companyDisplayName}`,
        `Admin added ${newOpp.companyDisplayName}`,
        'قيّم AI ملاءمتها لجامعتك وحالتك تلقائياً دون إظهار زر Update.',
        'AI silently matched it to your Egypt university & status with zero Update popup.'
      );
    },
    [appendAiLog]
  );

  const handleAdminUpdateOpportunity = useCallback(
    (updatedOpp: MobileSampleOpportunity) => {
      setSimOpportunities((prev) =>
        prev.map((o) => (o.id === updatedOpp.id ? updatedOpp : o))
      );
      appendAiLog(
        `عدّل الأدمن مطالب شركة ${updatedOpp.companyDisplayName}`,
        `Admin updated ${updatedOpp.companyDisplayName}`,
        'حدّث AI التوافقات والمتطلبات فورياً في التطبيق بدون أي زر Update.',
        'AI silently re-evaluated company requirements & match fit with zero Update popup.'
      );
    },
    [appendAiLog]
  );

  const handleAdminUpdateAppStatus = useCallback(
    (
      appId: string,
      status: 'under_review' | 'interview_scheduled' | 'accepted' | 'rejected',
      note: string
    ) => {
      const targetApp = simApplications.find((a) => a.id === appId);
      if (!targetApp) return;
      const opp = simOpportunities.find((o) => o.id === targetApp.oppId);
      setSimApplications((prev) =>
        prev.map((a) => (a.id === appId ? { ...a, status } : a))
      );
      const companyTitle = opp?.companyDisplayName ?? 'Company';
      setSimNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          type:
            status === 'accepted'
              ? 'accepted'
              : status === 'rejected'
                ? 'rejected'
                : status === 'interview_scheduled'
                  ? 'interview_scheduled'
                  : 'under_review',
          titleAr:
            status === 'accepted'
              ? `تهانينا! تم قبولك في ${companyTitle}`
              : status === 'rejected'
                ? `تحديث بخصوص طلبك في ${companyTitle}`
                : `تحديث حالة طلبك في ${companyTitle}`,
          titleEn:
            status === 'accepted'
              ? `Accepted at ${companyTitle}!`
              : status === 'rejected'
                ? `Update from ${companyTitle}`
                : `Status Updated · ${companyTitle}`,
          bodyAr:
            status === 'accepted'
              ? 'تمت الموافقة على طلبك — وحدثت البيانات وAI فوراً بدون Update للتطبيق.'
              : 'وصل رد الشركة وتكيّف الذكاء الاصطناعي مع النتيجة تلقائياً.',
          bodyEn:
            status === 'accepted'
              ? 'Application approved — data & AI adapted live without an App Update.'
              : 'Company decision synced live; AI adapted recommendations automatically.',
          companyMessageAr: note.trim() || undefined,
          companyMessageEn: note.trim() || undefined,
          trackingCode: targetApp.trackingCode,
          oppId: targetApp.oppId,
          read: false,
          timeLabelAr: 'الآن',
          timeLabelEn: 'Just now',
        },
        ...prev,
      ]);
      appendAiLog(
        `رد الأدمن/الشركة (${status}) على ${targetApp.trackingCode}`,
        `Outcome (${status}) on ${targetApp.trackingCode}`,
        'استوعب AI الرد وحدّث أوزان fit_scores للفرص القادمة تلقائياً.',
        'AI absorbed decision feedback and updated future fit ranking automatically.'
      );
    },
    [appendAiLog, simApplications, simOpportunities]
  );

  const handleApproveStudentUniversity = useCallback(() => {
    setSimStudentProfile((prev) => ({
      ...prev,
      universityVerified: 'verified_id_card',
    }));
    appendAiLog(
      'اعتمد الأدمن كارنيه الجامعة ($0)',
      'Admin approved university ID ($0)',
      'حصل الطالب على شارة موثّق + أولوية مطابقة في AI-3 للشركات.',
      'Student earned Verified University badge & priority AI-3 HR shortlist boost.'
    );
  }, [appendAiLog]);

  const handleReportNoShowAndReplace = useCallback(
    (appId: string) => {
      const targetApp = simApplications.find((a) => a.id === appId);
      if (!targetApp) return;
      const opp = simOpportunities.find((o) => o.id === targetApp.oppId);
      const companyTitle = opp?.companyDisplayName ?? 'Company';
      setSimNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          type: 'under_review',
          titleAr: `ضمان الاستبدال المجاني (14 يوم) · ${companyTitle}`,
          titleEn: `14-Day Free Replacement Activated · ${companyTitle}`,
          bodyAr: 'تم استبدال المقعد فوراً وتحديث أولوية المرشحين للـ HR بدون أي تكلفة إضافية.',
          bodyEn: 'Replacement candidate queued & seat restored cleanly at $0 extra fee.',
          trackingCode: targetApp.trackingCode,
          oppId: targetApp.oppId,
          read: false,
          timeLabelAr: 'الآن',
          timeLabelEn: 'Just now',
        },
        ...prev,
      ]);
      appendAiLog(
        `تفعيل ضمان 14 يوم لـ ${companyTitle} (${targetApp.trackingCode})`,
        `14-Day Guarantee triggered for ${companyTitle}`,
        'حفظ AI التزام الحضور وأرسل بديلين موثقين للـ HR مجاناً.',
        'AI logged attendance accountability & queued 2 verified replacement matches.'
      );
    },
    [appendAiLog, simApplications, simOpportunities]
  );

  const handleApplyCodeUpdate = useCallback(() => {
    if (!pendingCodeUpdateVersion) return;
    setCurrentAppVersion(pendingCodeUpdateVersion);
    setPendingCodeUpdateVersion(null);
  }, [pendingCodeUpdateVersion]);

  const handleResetLiveSimulator = useCallback(() => {
    setSimOpportunities(INITIAL_MOBILE_OPPORTUNITIES);
    setSimApplications(INITIAL_MOBILE_APPLICATIONS);
    setSimNotifications(INITIAL_MOBILE_NOTIFICATIONS);
    setSimStudentProfile(INITIAL_STUDENT_PROFILE);
    setSimAiLogs(INITIAL_AI_ADAPTATION_LOGS);
    setCurrentAppVersion('v1.1.0');
    setPendingCodeUpdateVersion(null);
  }, []);

  const handleCloseSplash = useCallback(() => {
    setShowSplash(false);
    try {
      window.sessionStorage.setItem('aura_splash_seen', '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  const activeUserKey = normalizeUserKey(account.email);

  const applySettingsBundle = useCallback((settings: UserAppSettings) => {
    setLang(settings.lang);
    setDark(settings.dark);
    setTeamSize(settings.teamSize);
    setBrandConfig(settings.brandConfig);
    setCompletedChecklists(settings.completedChecklists);
    setQaChecked(settings.qaChecked);
    setMobilePrefs(settings.mobilePrefs);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  useEffect(() => {
    saveUserSettings(activeUserKey, {
      lang,
      dark,
      teamSize,
      brandConfig,
      completedChecklists,
      qaChecked,
      mobilePrefs,
    });
  }, [
    activeUserKey,
    lang,
    dark,
    teamSize,
    brandConfig,
    completedChecklists,
    qaChecked,
    mobilePrefs,
  ]);

  const handleSaveAccount = useCallback(
    (nextAccount: AccountProfile, isAddingNewUser?: boolean) => {
      const targetKey = normalizeUserKey(nextAccount.email);
      const switchingProfile = targetKey !== activeUserKey;
      const bundle = upsertAndSwitchUser(
        nextAccount,
        undefined,
        switchingProfile || isAddingNewUser
          ? undefined
          : {
              inheritSettingsFrom: {
                lang,
                dark,
                teamSize,
                brandConfig,
                completedChecklists,
                qaChecked,
                mobilePrefs,
              },
            }
      );
      setSavedAccounts(bundle.accounts);
      setAccount(bundle.activeAccount);
      applySettingsBundle(bundle.settings);
    },
    [
      activeUserKey,
      applySettingsBundle,
      brandConfig,
      completedChecklists,
      dark,
      lang,
      mobilePrefs,
      qaChecked,
      teamSize,
    ]
  );

  const handleSwitchUser = useCallback(
    (email: string) => {
      // Flush current user's settings before switching
      saveUserSettings(activeUserKey, {
        lang,
        dark,
        teamSize,
        brandConfig,
        completedChecklists,
        qaChecked,
        mobilePrefs,
      });
      const bundle = switchActiveUser(email);
      setSavedAccounts(bundle.accounts);
      setAccount(bundle.activeAccount);
      applySettingsBundle(bundle.settings);
    },
    [
      activeUserKey,
      applySettingsBundle,
      brandConfig,
      completedChecklists,
      dark,
      lang,
      mobilePrefs,
      qaChecked,
      teamSize,
    ]
  );

  const handleRemoveUser = useCallback(
    (email: string) => {
      const bundle = deleteSavedUser(email);
      setSavedAccounts(bundle.accounts);
      setAccount(bundle.activeAccount);
      applySettingsBundle(bundle.settings);
    },
    [applySettingsBundle]
  );

  const handleToggleChecklistItem = (key: string) => {
    setCompletedChecklists((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleQa = (id: number) => {
    setQaChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleResetProgress = () => {
    const defaults = createDefaultUserSettings();
    setCompletedChecklists(defaults.completedChecklists);
    setQaChecked(defaults.qaChecked);
  };

  const handleExportMarkdown = () => {
    const md = generateFullHandoffMarkdown(brandConfig, teamSize);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cv-aura-zero-cost-handoff-v4.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setExportedBanner(true);
    setTimeout(() => setExportedBanner(false), 2600);
  };

  const navItems: {
    id: ActiveTab;
    labelAr: string;
    labelEn: string;
    shortAr: string;
    shortEn: string;
    Icon: typeof Compass;
  }[] = [
    {
      id: 'overview',
      labelAr: 'الفريق والتكلفة',
      labelEn: 'Team & Cost',
      shortAr: 'الفريق',
      shortEn: 'Team',
      Icon: Compass,
    },
    {
      id: 'mobile',
      labelAr: 'شكل الموبايل',
      labelEn: 'Phone App',
      shortAr: 'الموبايل',
      shortEn: 'App',
      Icon: Smartphone,
    },
    {
      id: 'admin',
      labelAr: 'لوحة الأدمن (/admin)',
      labelEn: 'Admin Console',
      shortAr: 'الأدمن',
      shortEn: 'Admin',
      Icon: Building2,
    },
    {
      id: 'prompts',
      labelAr: 'برومبتات AI',
      labelEn: 'AI Prompts',
      shortAr: 'البرومبت',
      shortEn: 'Prompts',
      Icon: Terminal,
    },
    {
      id: 'architecture',
      labelAr: 'البنية والأمان',
      labelEn: 'Architecture',
      shortAr: 'الأمان',
      shortEn: 'Safety',
      Icon: Layers,
    },
    {
      id: 'brand',
      labelAr: 'الهوية والتصميم',
      labelEn: 'Brand & Design',
      shortAr: 'الهوية',
      shortEn: 'Brand',
      Icon: Palette,
    },
    {
      id: 'icon',
      labelAr: 'أيقونة التطبيق',
      labelEn: 'App Icon',
      shortAr: 'الأيقونة',
      shortEn: 'Icon',
      Icon: Sparkles,
    },
  ];

  const accountInitials =
    account.fullName
      .trim()
      .split(/\s+/)
      .filter((part) => /^[A-Za-z\u0600-\u06FF0-9]/.test(part))
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'AU';

  const currentNav = navItems.find((n) => n.id === activeTab) ?? navItems[0];

  return (
    <MotionConfig reducedMotion="user">
      <AuraSplashOverlay
        visible={showSplash}
        lang={lang}
        dark={dark}
        appName={resolvedBrand.appName}
        companyName={resolvedBrand.companyName}
        sloganEn={resolvedBrand.sloganEn}
        sloganAr={resolvedBrand.sloganAr}
        onComplete={handleCloseSplash}
      />

      <AccountDrawer
        open={accountOpen}
        lang={lang}
        account={account}
        savedAccounts={savedAccounts}
        onChangeAccount={(next, opts) => handleSaveAccount(next, opts?.isNewUser)}
        onSwitchAccount={handleSwitchUser}
        onRemoveAccount={handleRemoveUser}
        onClose={() => setAccountOpen(false)}
      />

      <SettingsDrawer
        open={settingsOpen}
        lang={lang}
        dark={dark}
        teamSize={teamSize}
        activeAccount={account}
        onChangeLang={setLang}
        onToggleDark={() => setDark((d) => !d)}
        onChangeTeamSize={setTeamSize}
        onResetProgress={handleResetProgress}
        onClose={() => setSettingsOpen(false)}
      />

      <div className="relative min-h-screen bg-[#F4F7FB] dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row transition-colors duration-300 overflow-x-clip">
        {/* Ambient Atmosphere: Bright daylight mint/sky (or dark mint/iris) soft radial glows + subtle Aura Arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        >
          <div className="animate-ambient-drift absolute -top-40 start-[-12%] w-[640px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.13)_0%,rgba(16,185,129,0.03)_44%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(0,229,176,0.14)_0%,rgba(0,229,176,0.04)_42%,transparent_72%)]" />
          <div className="animate-ambient-drift-reverse absolute bottom-[-16%] end-[-10%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,rgba(139,92,246,0.04)_44%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(124,58,237,0.14)_0%,rgba(124,58,237,0.04)_42%,transparent_72%)]" />

          {/* Subtle huge geometric Aura Arch silhouette */}
          <svg
            viewBox="0 0 600 700"
            fill="none"
            className="absolute top-12 end-[6%] w-[460px] xl:w-[560px] h-auto text-slate-900/[0.025] dark:text-white/[0.03]"
          >
            <path
              d="M90 660C90 360 185 80 300 80C415 80 510 360 510 660"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path
              d="M150 660C150 400 218 160 300 160C382 160 450 400 450 660"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="8 10"
            />
          </svg>

          {/* Subtle noise/grain layer */}
          <div className="cv-noise-layer absolute inset-0 opacity-[0.025] dark:opacity-[0.035]" />
        </div>

        {/* DESKTOP REFINED SIDEBAR COMMAND RAIL */}
        <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:w-64 xl:w-72 lg:sticky lg:top-0 lg:h-screen shrink-0 z-20 border-e border-slate-900/[0.07] dark:border-white/[0.07] bg-white/75 dark:bg-[#090B12]/78 backdrop-blur-2xl p-5">
          <div className="space-y-7">
            {/* Brand Lockup — clean CV Arch icon + expressive Bricolage wordmark */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('overview');
              }}
              className="flex items-center gap-3.5 group"
            >
              <CvBrandMark
                size={40}
                className="shrink-0 shadow-lg shadow-emerald-500/15 dark:shadow-[#00E5B0]/15 group-hover:scale-105 transition-transform"
              />
              <div className="min-w-0">
                <div
                  dir="ltr"
                  className="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none"
                >
                  {resolvedBrand.appName}
                </div>
                <div
                  dir="ltr"
                  className="text-[11px] font-medium text-emerald-700 dark:text-[#00E5B0] truncate mt-1"
                >
                  {resolvedBrand.sloganEn}
                </div>
              </div>
            </a>

            {/* Primary Navigation Links with Sliding Arch Indicator */}
            <nav
              aria-label={isAr ? 'التنقل الرئيسي' : 'Primary Navigation'}
              className="space-y-1.5"
            >
              {navItems.map((item) => {
                const active = activeTab === item.id;
                const Icon = item.Icon;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab(item.id)}
                    className={`relative w-full min-h-[46px] px-3.5 py-2.5 flex items-center gap-3 text-sm font-semibold rounded-2xl transition-colors whitespace-nowrap ${
                      active
                        ? 'text-slate-900 dark:text-[#06070B]'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.04]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="desktop-rail-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 arch-frame bg-gradient-to-r from-[#00E5B0] to-[#14B8A6] shadow-md shadow-[#00E5B0]/20"
                      />
                    )}
                    <Icon className="relative z-10 w-4 h-4 shrink-0" />
                    <span className="relative z-10 truncate">
                      {isAr ? item.labelAr : item.labelEn}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            {/* Quick Summary Strip */}
            <div className="p-3.5 rounded-2xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.06] space-y-2.5 text-xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                <span>{isAr ? 'الفريق النشط' : 'Active Team'}</span>
                <strong className="text-slate-900 dark:text-white tabular-nums">
                  {teamSize}
                </strong>
              </div>
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                <span>{isAr ? 'تكلفة البناء' : 'Build Cost'}</span>
                <strong
                  dir="ltr"
                  className="text-emerald-700 dark:text-[#00E5B0] tabular-nums"
                >
                  $0.00
                </strong>
              </div>
            </div>
          </div>

          {/* Rail Bottom Controls */}
          <div className="space-y-3 pt-4 border-t border-slate-900/[0.07] dark:border-white/[0.07]">
            {/* Account + Settings row */}
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setAccountOpen(true)}
                className="min-h-[44px] px-3 flex items-center gap-2.5 rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] hover:bg-slate-900/[0.08] dark:hover:bg-white/[0.09] text-start transition-colors min-w-0"
              >
                <span className="w-7 h-7 arch-frame overflow-hidden bg-gradient-to-br from-[#00E5B0] to-emerald-600 text-[#05080F] text-[10px] font-extrabold inline-flex items-center justify-center shrink-0">
                  {account.avatarUrl ? (
                    <img
                      src={account.avatarUrl}
                      alt={account.fullName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    accountInitials
                  )}
                </span>
                <span className="text-xs font-semibold truncate">
                  {isAr ? 'الحساب' : 'Account'}
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setSettingsOpen(true)}
                aria-label={isAr ? 'الإعدادات' : 'Settings'}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] hover:bg-slate-900/[0.08] dark:hover:bg-white/[0.09] text-slate-700 dark:text-slate-200 transition-colors"
              >
                <Settings className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Language segmented switch */}
            <div
              role="group"
              aria-label={isAr ? 'تبديل اللغة' : 'Language switch'}
              className="grid grid-cols-2 gap-1 p-1 bg-slate-900/[0.05] dark:bg-white/[0.05] rounded-xl"
            >
              {(['en', 'ar'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`relative py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      active
                        ? 'text-slate-900 dark:text-white'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="rail-lang-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute inset-0 bg-white dark:bg-white/[0.12] rounded-lg shadow-xs"
                      />
                    )}
                    <span className="relative z-10">
                      {code === 'en' ? 'English' : 'العربية'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Actions: Download PDF & Export Markdown */}
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <a
                href="/student_platform_handoff_v4.pdf"
                download="student_platform_handoff_v4.pdf"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white dark:from-[#00E5B0] dark:to-[#10B981] dark:text-[#06070B] shadow-md shadow-emerald-600/15 hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isAr ? 'PDF (v4.0)' : 'PDF v4.0'}</span>
              </a>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={handleExportMarkdown}
                aria-label={isAr ? 'تصدير .md' : 'Export Markdown'}
                className="relative min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center rounded-xl border border-slate-900/[0.09] dark:border-white/[0.1] hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.06] text-xs font-semibold transition-colors"
              >
                <CelebrationBurst active={exportedBanner} />
                {exportedBanner ? (
                  <Check className="w-4 h-4 text-emerald-600 dark:text-[#00E5B0]" />
                ) : (
                  <FileDown className="w-4 h-4" />
                )}
              </motion.button>
            </div>

            <div className="pt-1 flex justify-center">
              <BuiltWithAuraCredit
                companyName={resolvedBrand.companyName}
                size="footer"
              />
            </div>
          </div>
        </aside>

        {/* MAIN WORKSPACE COLUMN */}
        <div className="relative z-10 flex-1 flex flex-col min-w-0">
          {/* Compact Mobile App Top Bar (<= 52px so total mobile sticky chrome <= 15%) */}
          <header className="lg:hidden sticky top-0 z-30 h-13 px-4 flex items-center justify-between gap-3 bg-white/80 dark:bg-[#090B12]/80 backdrop-blur-xl border-b border-slate-900/[0.06] dark:border-white/[0.07]">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('overview');
              }}
              aria-label={resolvedBrand.appName}
              className="inline-flex items-center shrink-0"
            >
              <CvBrandMark size={30} />
            </a>

            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 truncate">
              {isAr ? currentNav.labelAr : currentNav.labelEn}
            </span>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setAccountOpen(true)}
                aria-label={isAr ? 'الحساب' : 'Account'}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08]"
              >
                <User className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label={isAr ? 'الإعدادات' : 'Settings'}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08]"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Celebratory Export Toast */}
          <AnimatePresence>
            {exportedBanner && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] text-xs font-bold shadow-xl flex items-center gap-2"
              >
                <Check className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? 'تم تنزيل الوثيقة الكاملة بنجاح'
                    : 'Full handoff downloaded'}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Interactive Viewport */}
          <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-5 sm:pt-8 pb-24 lg:pb-12">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'overview' && (
                <OverviewSection
                  lang={lang}
                  teamSize={teamSize}
                  onChangeTeamSize={setTeamSize}
                  onJumpToPrompts={() => setActiveTab('prompts')}
                />
              )}

              {activeTab === 'mobile' && (
                <MobilePreviewSection
                  lang={lang}
                  brandConfig={brandConfig}
                  mobilePrefs={mobilePrefs}
                  onChangeMobilePrefs={setMobilePrefs}
                  opportunities={simOpportunities}
                  onChangeOpportunities={setSimOpportunities}
                  applications={simApplications}
                  onChangeApplications={setSimApplications}
                  notifications={simNotifications}
                  onChangeNotifications={setSimNotifications}
                  studentProfile={simStudentProfile}
                  onChangeStudentProfile={setSimStudentProfile}
                  aiLogs={simAiLogs}
                  onAppendAiLog={appendAiLog}
                  currentAppVersion={currentAppVersion}
                  pendingCodeUpdateVersion={pendingCodeUpdateVersion}
                  onTriggerCodeUpdateRelease={() =>
                    setPendingCodeUpdateVersion('v1.2.0')
                  }
                  onApplyCodeUpdate={handleApplyCodeUpdate}
                  onJumpToAdmin={() => setActiveTab('admin')}
                  onResetLiveDemo={handleResetLiveSimulator}
                />
              )}

              {activeTab === 'admin' && (
                <AdminCompanyBuilder
                  lang={lang}
                  opportunities={simOpportunities}
                  applications={simApplications}
                  studentProfile={simStudentProfile}
                  aiLogs={simAiLogs}
                  currentAppVersion={currentAppVersion}
                  pendingCodeUpdateVersion={pendingCodeUpdateVersion}
                  onPublishOpportunity={handleAdminPublishOpportunity}
                  onUpdateOpportunity={handleAdminUpdateOpportunity}
                  onAdminUpdateAppStatus={handleAdminUpdateAppStatus}
                  onApproveStudentUniversity={handleApproveStudentUniversity}
                  onReportNoShowAndReplace={handleReportNoShowAndReplace}
                  onTriggerCodeUpdateRelease={() =>
                    setPendingCodeUpdateVersion('v1.2.0')
                  }
                  onClearCodeUpdateRelease={() =>
                    setPendingCodeUpdateVersion(null)
                  }
                  onJumpToMobilePreview={() => setActiveTab('mobile')}
                />
              )}

              {activeTab === 'prompts' && (
                <PromptsSection
                  lang={lang}
                  brandConfig={brandConfig}
                  completedChecklists={completedChecklists}
                  onToggleChecklistItem={handleToggleChecklistItem}
                />
              )}

              {activeTab === 'architecture' && (
                <ArchitectureSection
                  lang={lang}
                  qaChecked={qaChecked}
                  onToggleQa={handleToggleQa}
                />
              )}

              {activeTab === 'brand' && (
                <BrandMergeSection
                  lang={lang}
                  brandConfig={brandConfig}
                  onChangeBrandConfig={setBrandConfig}
                  onReplaySplash={() => setShowSplash(true)}
                />
              )}

              {activeTab === 'icon' && (
                <AppIconSection lang={lang} brandConfig={brandConfig} />
              )}
            </motion.div>

            {/* Quiet Mobile Footer Credit above floating dock */}
            <div className="lg:hidden pt-8 pb-2 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
              <a
                href="/student_platform_handoff_v4.pdf"
                download="student_platform_handoff_v4.pdf"
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-[#00E5B0]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isAr ? 'تحميل PDF v4.0' : 'Download PDF'}</span>
              </a>
              <BuiltWithAuraCredit
                companyName={resolvedBrand.companyName}
                size="footer"
              />
            </div>
          </main>

          {/* MOBILE FLOATING BOTTOM TAB BAR (Native App Feel, sliding arch pill indicator) */}
          <nav
            aria-label={isAr ? 'تنقل الموبايل' : 'Mobile Navigation'}
            className="lg:hidden fixed bottom-2.5 inset-x-2 z-30 h-[58px] px-1 rounded-[24px] bg-white/88 dark:bg-[#0D111C]/88 backdrop-blur-2xl border border-slate-900/[0.08] dark:border-white/[0.1] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.45)] grid grid-cols-7 items-center"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              const Icon = item.Icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-[18px] transition-colors ${
                    active
                      ? 'text-slate-900 dark:text-[#06070B]'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mobile-bottom-arch-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-x-0.5 inset-y-1 arch-frame bg-gradient-to-b from-[#00E5B0] to-[#14B8A6] shadow-md shadow-[#00E5B0]/25"
                    />
                  )}
                  <Icon className="relative z-10 w-[17px] h-[17px]" />
                  <span className="relative z-10 text-[9.5px] sm:text-[10px] font-bold leading-none whitespace-nowrap">
                    {isAr ? item.shortAr : item.shortEn}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </MotionConfig>
  );
}
