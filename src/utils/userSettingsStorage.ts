import {
  DEFAULT_ACCOUNT_PROFILE,
  DEFAULT_BRAND_CONFIG,
} from '../data/handoffData';
import type {
  AccountProfile,
  BrandConfig,
  Language,
  TeamSizeOption,
} from '../types/handoff';

export interface MobileSimulatorPreferences {
  phoneLang: Language;
  phoneDark: boolean;
  smoothMotionEnabled: boolean;
  jobAlertsEnabled: boolean;
  statusAlertsEnabled: boolean;
  idMaskReminderEnabled: boolean;
}

export interface UserAppSettings {
  lang: Language;
  dark: boolean;
  teamSize: TeamSizeOption;
  brandConfig: BrandConfig;
  completedChecklists: Record<string, boolean>;
  qaChecked: Record<number, boolean>;
  mobilePrefs: MobileSimulatorPreferences;
}

export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export interface ActiveUserBundle {
  activeUserKey: string;
  accounts: AccountProfile[];
  activeAccount: AccountProfile;
  settings: UserAppSettings;
}

const ACCOUNTS_REGISTRY_KEY = 'handoff_accounts_registry_v1';
const ACTIVE_USER_KEY = 'handoff_active_user_v1';
const USER_PREFS_PREFIX = 'handoff_user_prefs_v1:';

export function normalizeUserKey(email: string): string {
  const cleaned = email.trim().toLowerCase();
  return cleaned || DEFAULT_ACCOUNT_PROFILE.email.toLowerCase();
}

export function createDefaultMobilePrefs(): MobileSimulatorPreferences {
  return {
    phoneLang: 'en',
    phoneDark: false,
    smoothMotionEnabled: true,
    jobAlertsEnabled: true,
    statusAlertsEnabled: true,
    idMaskReminderEnabled: true,
  };
}

export function createDefaultUserSettings(): UserAppSettings {
  return {
    lang: 'en',
    dark: false,
    teamSize: 20,
    brandConfig: { ...DEFAULT_BRAND_CONFIG },
    completedChecklists: {},
    qaChecked: {},
    mobilePrefs: createDefaultMobilePrefs(),
  };
}

function getBrowserStorage(): StorageAdapter | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // ignore storage access errors
  }
  return null;
}

function safeReadJson<T>(
  storage: StorageAdapter | null,
  key: string,
  fallback: T
): T {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson(
  storage: StorageAdapter | null,
  key: string,
  value: unknown
): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota / private mode storage errors
  }
}

function hydrateUserSettings(
  raw: Partial<UserAppSettings> | null | undefined
): UserAppSettings {
  const defaults = createDefaultUserSettings();
  if (!raw || typeof raw !== 'object') return defaults;

  const validTeamSizes: TeamSizeOption[] = [20, 14, 12, 10, 8, 5];
  const lang: Language = raw.lang === 'ar' || raw.lang === 'en' ? raw.lang : 'en';
  const dark = typeof raw.dark === 'boolean' ? raw.dark : defaults.dark;
  const teamSize = validTeamSizes.includes(raw.teamSize as TeamSizeOption)
    ? (raw.teamSize as TeamSizeOption)
    : defaults.teamSize;

  const brandConfig: BrandConfig =
    raw.brandConfig && typeof raw.brandConfig === 'object'
      ? { ...DEFAULT_BRAND_CONFIG, ...raw.brandConfig }
      : { ...DEFAULT_BRAND_CONFIG };

  const completedChecklists =
    raw.completedChecklists && typeof raw.completedChecklists === 'object'
      ? { ...raw.completedChecklists }
      : {};

  const qaChecked =
    raw.qaChecked && typeof raw.qaChecked === 'object'
      ? { ...raw.qaChecked }
      : {};

  const rawMobile = raw.mobilePrefs;
  const mobilePrefs: MobileSimulatorPreferences = {
    phoneLang:
      rawMobile?.phoneLang === 'ar' || rawMobile?.phoneLang === 'en'
        ? rawMobile.phoneLang
        : lang,
    phoneDark:
      typeof rawMobile?.phoneDark === 'boolean'
        ? rawMobile.phoneDark
        : defaults.mobilePrefs.phoneDark,
    smoothMotionEnabled:
      typeof rawMobile?.smoothMotionEnabled === 'boolean'
        ? rawMobile.smoothMotionEnabled
        : defaults.mobilePrefs.smoothMotionEnabled,
    jobAlertsEnabled:
      typeof rawMobile?.jobAlertsEnabled === 'boolean'
        ? rawMobile.jobAlertsEnabled
        : defaults.mobilePrefs.jobAlertsEnabled,
    statusAlertsEnabled:
      typeof rawMobile?.statusAlertsEnabled === 'boolean'
        ? rawMobile.statusAlertsEnabled
        : defaults.mobilePrefs.statusAlertsEnabled,
    idMaskReminderEnabled:
      typeof rawMobile?.idMaskReminderEnabled === 'boolean'
        ? rawMobile.idMaskReminderEnabled
        : defaults.mobilePrefs.idMaskReminderEnabled,
  };

  return {
    lang,
    dark,
    teamSize,
    brandConfig,
    completedChecklists,
    qaChecked,
    mobilePrefs,
  };
}

export function loadUserSettings(
  userEmailOrKey: string,
  storage: StorageAdapter | null = getBrowserStorage()
): UserAppSettings {
  const key = normalizeUserKey(userEmailOrKey);
  const raw = safeReadJson<Partial<UserAppSettings> | null>(
    storage,
    `${USER_PREFS_PREFIX}${key}`,
    null
  );
  return hydrateUserSettings(raw);
}

export function saveUserSettings(
  userEmailOrKey: string,
  settings: UserAppSettings,
  storage: StorageAdapter | null = getBrowserStorage()
): void {
  const key = normalizeUserKey(userEmailOrKey);
  safeWriteJson(storage, `${USER_PREFS_PREFIX}${key}`, settings);
}

function readAccountsRegistry(
  storage: StorageAdapter | null
): AccountProfile[] {
  const stored = safeReadJson<AccountProfile[] | null>(
    storage,
    ACCOUNTS_REGISTRY_KEY,
    null
  );
  if (Array.isArray(stored) && stored.length > 0) {
    return stored.map((acc) => ({
      fullName: acc.fullName?.trim() || DEFAULT_ACCOUNT_PROFILE.fullName,
      email: acc.email?.trim() || DEFAULT_ACCOUNT_PROFILE.email,
      role: acc.role?.trim() || DEFAULT_ACCOUNT_PROFILE.role,
      assignedTrack: acc.assignedTrack?.trim() || DEFAULT_ACCOUNT_PROFILE.assignedTrack,
      avatarUrl: acc.avatarUrl,
    }));
  }
  const legacy = safeReadJson<AccountProfile | null>(
    storage,
    'handoff_account_v4',
    null
  );
  return [legacy ?? { ...DEFAULT_ACCOUNT_PROFILE }];
}

export function loadActiveUserState(
  storage: StorageAdapter | null = getBrowserStorage()
): ActiveUserBundle {
  const accounts = readAccountsRegistry(storage);
  const storedActive = storage?.getItem(ACTIVE_USER_KEY)?.trim().toLowerCase();
  const matched =
    (storedActive &&
      accounts.find((a) => normalizeUserKey(a.email) === storedActive)) ||
    accounts[0] ||
    { ...DEFAULT_ACCOUNT_PROFILE };

  const activeUserKey = normalizeUserKey(matched.email);
  safeWriteJson(storage, ACCOUNTS_REGISTRY_KEY, accounts);
  try {
    storage?.setItem(ACTIVE_USER_KEY, activeUserKey);
  } catch {
    // ignore
  }

  const settings = loadUserSettings(activeUserKey, storage);
  return {
    activeUserKey,
    accounts,
    activeAccount: matched,
    settings,
  };
}

export function upsertAndSwitchUser(
  profile: AccountProfile,
  storage: StorageAdapter | null = getBrowserStorage(),
  options?: { inheritSettingsFrom?: UserAppSettings }
): ActiveUserBundle {
  const cleanEmail = profile.email.trim() || DEFAULT_ACCOUNT_PROFILE.email;
  const targetKey = normalizeUserKey(cleanEmail);
  const cleanProfile: AccountProfile = {
    fullName: profile.fullName.trim() || DEFAULT_ACCOUNT_PROFILE.fullName,
    email: cleanEmail,
    role: profile.role.trim() || DEFAULT_ACCOUNT_PROFILE.role,
    assignedTrack: profile.assignedTrack.trim() || DEFAULT_ACCOUNT_PROFILE.assignedTrack,
    avatarUrl: profile.avatarUrl,
  };

  const accounts = readAccountsRegistry(storage);
  const existingIdx = accounts.findIndex(
    (a) => normalizeUserKey(a.email) === targetKey
  );

  const nextAccounts = [...accounts];
  const isNewUser = existingIdx === -1;
  if (isNewUser) {
    nextAccounts.push(cleanProfile);
  } else {
    nextAccounts[existingIdx] = cleanProfile;
  }

  safeWriteJson(storage, ACCOUNTS_REGISTRY_KEY, nextAccounts);
  try {
    storage?.setItem(ACTIVE_USER_KEY, targetKey);
  } catch {
    // ignore
  }

  const existingRaw = storage?.getItem(`${USER_PREFS_PREFIX}${targetKey}`);
  const settings = existingRaw
    ? loadUserSettings(targetKey, storage)
    : options?.inheritSettingsFrom
      ? hydrateUserSettings(options.inheritSettingsFrom)
      : createDefaultUserSettings();

  saveUserSettings(targetKey, settings, storage);

  return {
    activeUserKey: targetKey,
    accounts: nextAccounts,
    activeAccount: cleanProfile,
    settings,
  };
}

export function switchActiveUser(
  email: string,
  storage: StorageAdapter | null = getBrowserStorage()
): ActiveUserBundle {
  const targetKey = normalizeUserKey(email);
  const accounts = readAccountsRegistry(storage);
  const found = accounts.find((a) => normalizeUserKey(a.email) === targetKey);
  if (!found) {
    return loadActiveUserState(storage);
  }
  try {
    storage?.setItem(ACTIVE_USER_KEY, targetKey);
  } catch {
    // ignore
  }
  const settings = loadUserSettings(targetKey, storage);
  return {
    activeUserKey: targetKey,
    accounts,
    activeAccount: found,
    settings,
  };
}

export function deleteSavedUser(
  email: string,
  storage: StorageAdapter | null = getBrowserStorage()
): ActiveUserBundle {
  const targetKey = normalizeUserKey(email);
  const accounts = readAccountsRegistry(storage);
  if (accounts.length <= 1) {
    return loadActiveUserState(storage);
  }
  const remaining = accounts.filter((a) => normalizeUserKey(a.email) !== targetKey);
  if (remaining.length === 0) {
    return loadActiveUserState(storage);
  }
  safeWriteJson(storage, ACCOUNTS_REGISTRY_KEY, remaining);
  try {
    storage?.removeItem?.(`${USER_PREFS_PREFIX}${targetKey}`);
  } catch {
    // ignore
  }
  const currentActive = storage?.getItem(ACTIVE_USER_KEY)?.trim().toLowerCase();
  const nextActive =
    currentActive && currentActive !== targetKey
      ? currentActive
      : normalizeUserKey(remaining[0].email);
  return switchActiveUser(nextActive, storage);
}
