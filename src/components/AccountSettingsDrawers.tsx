import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Camera,
  Check,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Trash2,
  User,
  Users,
  X,
} from 'lucide-react';
import type {
  AccountProfile,
  Language,
  TeamSizeOption,
} from '../types/handoff';
import { BuiltWithAuraCredit, CelebrationBurst } from './CvBrandMark';

interface AccountDrawerProps {
  open: boolean;
  lang: Language;
  account: AccountProfile;
  savedAccounts: AccountProfile[];
  onChangeAccount: (
    next: AccountProfile,
    options?: { isNewUser?: boolean }
  ) => void;
  onSwitchAccount: (email: string) => void;
  onRemoveAccount: (email: string) => void;
  onClose: () => void;
}

export const AccountDrawer: React.FC<AccountDrawerProps> = ({
  open,
  lang,
  account,
  savedAccounts,
  onChangeAccount,
  onSwitchAccount,
  onRemoveAccount,
  onClose,
}) => {
  const isAr = lang === 'ar';
  const [savedNotice, setSavedNotice] = React.useState(false);
  const [creatingNew, setCreatingNew] = React.useState(false);
  const [draft, setDraft] = React.useState<AccountProfile>(account);

  React.useEffect(() => {
    if (!creatingNew) {
      setDraft(account);
    }
  }, [account, creatingNew, open]);

  const initials =
    draft.fullName
      .trim()
      .split(/\s+/)
      .filter((part) => /^[A-Za-z\u0600-\u06FF0-9]/.test(part))
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'AU';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onChangeAccount(draft, { isNewUser: creatingNew });
    setCreatingNew(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1900);
  };

  const handleStartNewUser = () => {
    setCreatingNew(true);
    setDraft({
      fullName: '',
      email: '',
      role: 'Mobile UI Engineer',
      assignedTrack: 'E3',
    });
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const updated = { ...draft, avatarUrl: reader.result };
        setDraft(updated);
        if (!creatingNew) {
          onChangeAccount(updated);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-40 flex items-end md:items-stretch justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'إدارة الحساب' : 'Account Profile'}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 260 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 450) {
                onClose();
              }
            }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            className="relative z-10 w-full md:max-w-md max-h-[88vh] md:max-h-full md:h-full overflow-y-auto rounded-t-[32px] md:rounded-none md:rounded-s-[28px] bg-white/95 dark:bg-[#0D111C]/95 backdrop-blur-2xl border-t md:border-t-0 md:border-s border-slate-200 dark:border-white/[0.1] shadow-2xl p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-6">
              {/* Mobile drag-to-dismiss indicator */}
              <div
                aria-hidden="true"
                className="md:hidden w-11 h-1.5 rounded-full bg-slate-300 dark:bg-white/20 mx-auto -mt-2"
              />

              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-4">
                <div className="flex items-center gap-3.5">
                  {/* Arch-masked avatar */}
                  <div className="w-12 h-14 arch-frame overflow-hidden bg-gradient-to-br from-[#00E5B0] to-emerald-600 text-[#05080F] font-extrabold text-sm flex items-center justify-center shrink-0 shadow-lg shadow-[#00E5B0]/20">
                    {draft.avatarUrl ? (
                      <img
                        src={draft.avatarUrl}
                        alt={draft.fullName || 'User'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      initials
                    )}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {creatingNew
                        ? isAr
                          ? 'إضافة مستخدم جديد'
                          : 'Add New User Profile'
                        : isAr
                          ? 'الحساب الشخصي'
                          : 'Account & Role'}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {isAr
                        ? 'الإعدادات واللغة والمظهر تُحفظ لكل مستخدم بشكل مستقل'
                        : 'Language, theme & settings save per user'}
                    </p>
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={onClose}
                  aria-label={isAr ? 'إغلاق نافذة الحساب' : 'Close account panel'}
                  className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Saved Users Switcher */}
              <div className="space-y-2 p-3 rounded-2xl bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08]">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                    <Users className="w-3.5 h-3.5 text-emerald-600 dark:text-[#00E5B0]" />
                    <span>
                      {isAr
                        ? `المستخدمون المحفوظون (${savedAccounts.length})`
                        : `Saved Users (${savedAccounts.length})`}
                    </span>
                  </div>
                  {creatingNew ? (
                    <button
                      type="button"
                      onClick={() => {
                        setCreatingNew(false);
                        setDraft(account);
                      }}
                      className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    >
                      {isAr ? 'إلغاء' : 'Cancel'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleStartNewUser}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-600/12 dark:bg-[#00E5B0]/15 text-emerald-700 dark:text-[#00E5B0] hover:bg-emerald-600/20"
                    >
                      <Plus className="w-3 h-3" />
                      <span>{isAr ? 'مستخدم جديد' : 'Add User'}</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {savedAccounts.map((user) => {
                    const isCurrent =
                      !creatingNew &&
                      user.email.trim().toLowerCase() ===
                        account.email.trim().toLowerCase();
                    return (
                      <div
                        key={user.email}
                        className={`inline-flex items-center gap-1 rounded-xl border text-[11px] transition-all ${
                          isCurrent
                            ? 'bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] border-transparent font-bold shadow-sm'
                            : 'bg-white dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/[0.1] hover:border-emerald-500/40'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setCreatingNew(false);
                            onSwitchAccount(user.email);
                          }}
                          className="px-2.5 py-1.5 text-start truncate max-w-[180px]"
                        >
                          {user.fullName}
                        </button>
                        {savedAccounts.length > 1 && !isCurrent && (
                          <button
                            type="button"
                            onClick={() => onRemoveAccount(user.email)}
                            aria-label={`Remove ${user.email}`}
                            className="pe-2 py-1.5 text-slate-400 hover:text-rose-500"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08]">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-[#00E5B0] cursor-pointer">
                  <Camera className="w-4 h-4" />
                  <span>{isAr ? 'رفع صورة البروفايل' : 'Upload Profile Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarFileChange}
                    className="sr-only"
                  />
                </label>
                {draft.avatarUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      const updated = { ...draft, avatarUrl: undefined };
                      setDraft(updated);
                      if (!creatingNew) onChangeAccount(updated);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إزالة' : 'Remove'}</span>
                  </button>
                )}
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="acc-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {isAr ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    id="acc-name"
                    type="text"
                    required
                    placeholder={isAr ? 'مثال: سارة محمود' : 'e.g. Sara Mahmoud'}
                    value={draft.fullName}
                    onChange={(e) =>
                      setDraft({ ...draft, fullName: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="acc-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                  </label>
                  <input
                    id="acc-email"
                    type="email"
                    dir="ltr"
                    required
                    placeholder="name@cv-aura.pages.dev"
                    value={draft.email}
                    onChange={(e) =>
                      setDraft({ ...draft, email: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="acc-role"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {isAr ? 'الدور في الفريق' : 'Team Role'}
                    </label>
                    <select
                      id="acc-role"
                      value={draft.role}
                      onChange={(e) =>
                        setDraft({ ...draft, role: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
                    >
                      <option value="Chief Architect & Integrator">
                        {isAr ? 'المؤسس وقائد التكامل' : 'Chief Architect & Integrator'}
                      </option>
                      <option value="Mobile UI Engineer">
                        {isAr ? 'مطور واجهات الموبايل' : 'Mobile UI Engineer'}
                      </option>
                      <option value="Backend & RLS Engineer">
                        {isAr ? 'مهندس الباك إند والأمان' : 'Backend & RLS Engineer'}
                      </option>
                      <option value="Web & Admin Engineer">
                        {isAr ? 'مطور الويب ولوحة التحكم' : 'Web & Admin Engineer'}
                      </option>
                      <option value="Brand & QA Lead">
                        {isAr ? 'مسؤول الجودة والتصميم' : 'Brand & QA Lead'}
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="acc-track"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {isAr ? 'المسار المخصص' : 'Assigned Track'}
                    </label>
                    <select
                      id="acc-track"
                      value={draft.assignedTrack}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          assignedTrack: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#00E5B0]"
                    >
                      {[
                        'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9', 'E10',
                        'E11', 'E12', 'E13', 'E14', 'E15', 'E16', 'E17', 'E18', 'E19', 'E20',
                      ].map((code) => (
                        <option key={code} value={code}>
                          {code}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="relative w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold rounded-2xl bg-emerald-600 dark:bg-[#00E5B0] hover:opacity-95 text-white dark:text-[#06070B] shadow-lg shadow-emerald-600/20 dark:shadow-[#00E5B0]/20 transition-all"
                >
                  <CelebrationBurst active={savedNotice} />
                  {savedNotice ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>{isAr ? 'تم الحفظ لهذا المستخدم' : 'Saved for this user'}</span>
                    </>
                  ) : (
                    <>
                      <User className="w-4 h-4" />
                      <span>
                        {creatingNew
                          ? isAr
                            ? 'إنشاء الحساب والتبديل إليه (افتراضي EN)'
                            : 'Create & Switch User (English Default)'
                          : isAr
                            ? 'حفظ بيانات الحساب'
                            : 'Save Account Profile'}
                      </span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="truncate">
                {isAr
                  ? `محفوظ لـ ${account.email}`
                  : `Saved per user · ${account.email}`}
              </span>
              <BuiltWithAuraCredit size="footer" />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

interface SettingsDrawerProps {
  open: boolean;
  lang: Language;
  dark: boolean;
  teamSize: TeamSizeOption;
  activeAccount: AccountProfile;
  onChangeLang: (lang: Language) => void;
  onToggleDark: () => void;
  onChangeTeamSize: (size: TeamSizeOption) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({
  open,
  lang,
  dark,
  teamSize,
  activeAccount,
  onChangeLang,
  onToggleDark,
  onChangeTeamSize,
  onResetProgress,
  onClose,
}) => {
  const isAr = lang === 'ar';

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-40 flex items-end md:items-stretch justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'إعدادات البرنامج' : 'App Settings'}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 260 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 450) {
                onClose();
              }
            }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            className="relative z-10 w-full md:max-w-md max-h-[88vh] md:max-h-full md:h-full overflow-y-auto rounded-t-[32px] md:rounded-none md:rounded-s-[28px] bg-white/95 dark:bg-[#0D111C]/95 backdrop-blur-2xl border-t md:border-t-0 md:border-s border-slate-200 dark:border-white/[0.1] shadow-2xl p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-6">
              <div
                aria-hidden="true"
                className="md:hidden w-11 h-1.5 rounded-full bg-slate-300 dark:bg-white/20 mx-auto -mt-2"
              />

              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-4">
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {isAr ? 'الإعدادات والتفضيلات' : 'Preferences'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {isAr
                      ? `محفوظة للمستخدم: ${activeAccount.email}`
                      : `Saved for ${activeAccount.email}`}
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={onClose}
                  aria-label={isAr ? 'إغلاق الإعدادات' : 'Close settings panel'}
                  className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Language */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span>{isAr ? 'لغة الواجهة (Language)' : 'Display Language'}</span>
                  <span className="text-[10px] font-medium text-emerald-700 dark:text-[#00E5B0]">
                    {isAr ? 'الافتراضي: الإنجليزية' : 'Default: English'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-white/[0.05] rounded-2xl">
                  {(['en', 'ar'] as const).map((code) => {
                    const active = lang === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onChangeLang(code)}
                        className={`relative py-2.5 text-xs font-semibold rounded-xl transition-colors ${
                          active
                            ? 'text-slate-900 dark:text-[#06070B]'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="drawer-lang-pill"
                            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                            className="absolute inset-0 bg-white dark:bg-[#00E5B0] rounded-xl shadow-sm"
                          />
                        )}
                        <span className="relative z-10">
                          {code === 'en' ? 'English (LTR)' : 'العربية (RTL)'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Theme */}
              <div className="flex items-center justify-between py-4 border-y border-slate-200/80 dark:border-white/[0.08]">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {isAr ? 'المظهر (فاتح / داكن)' : 'Appearance'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {dark
                      ? isAr
                        ? 'الوضع الليلي العميق مفعل'
                        : 'Deep obsidian dark active'
                      : isAr
                        ? 'الوضع النهاري النظيف مفعل'
                        : 'Crisp studio light active'}
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={onToggleDark}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-white/[0.08] text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-white/[0.14] transition-colors"
                >
                  {dark ? (
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-emerald-600" />
                  )}
                  <span>
                    {dark ? (isAr ? 'نهاري' : 'Light') : isAr ? 'ليلي' : 'Dark'}
                  </span>
                </motion.button>
              </div>

              {/* Team Size */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isAr ? 'عدد أعضاء الفريق' : 'Parallel Team Headcount'}
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {([20, 14, 12, 10, 8, 5] as TeamSizeOption[]).map((size) => {
                    const active = teamSize === size;
                    return (
                      <motion.button
                        key={size}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onChangeTeamSize(size)}
                        className={`py-2.5 text-xs font-bold rounded-xl transition-all tabular-nums ${
                          active
                            ? 'bg-emerald-600 dark:bg-[#00E5B0] text-white dark:text-[#06070B] shadow-md shadow-emerald-600/20 dark:shadow-[#00E5B0]/20'
                            : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/[0.1]'
                        }`}
                      >
                        {size}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Reset action */}
              <div className="pt-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={onResetProgress}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium rounded-xl bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/[0.1] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>
                    {isAr
                      ? 'تصفير علامات التحقق (Checklists & QA)'
                      : 'Reset Checklist & QA Progress'}
                  </span>
                </motion.button>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex justify-center">
              <BuiltWithAuraCredit size="footer" />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
