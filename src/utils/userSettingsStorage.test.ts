import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createDefaultUserSettings,
  deleteSavedUser,
  loadActiveUserState,
  normalizeUserKey,
  saveUserSettings,
  switchActiveUser,
  upsertAndSwitchUser,
  type StorageAdapter,
} from './userSettingsStorage';

function createMemoryStorage(): StorageAdapter {
  const map = new Map<string, string>();
  return {
    getItem(key: string) {
      return map.has(key) ? (map.get(key) ?? null) : null;
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
    removeItem(key: string) {
      map.delete(key);
    },
  };
}

test('new users default to English (en) and Studio Light mode', () => {
  const storage = createMemoryStorage();
  const state = loadActiveUserState(storage);

  assert.equal(state.settings.lang, 'en');
  assert.equal(state.settings.mobilePrefs.phoneLang, 'en');
  assert.equal(state.settings.dark, false);
  assert.equal(state.settings.mobilePrefs.phoneDark, false);
  assert.equal(state.settings.teamSize, 20);
});

test('settings persist independently per user across account switches', () => {
  const storage = createMemoryStorage();

  // User 1 starts with English default, then switches to Arabic + Dark Mode + Team 12 + Mobile Arabic/Dark
  const initial = loadActiveUserState(storage);
  assert.equal(initial.settings.lang, 'en');

  const user1Key = initial.activeUserKey;
  saveUserSettings(
    user1Key,
    {
      ...initial.settings,
      lang: 'ar',
      dark: true,
      teamSize: 12,
      qaChecked: { 1: true, 26: true },
      mobilePrefs: {
        ...initial.settings.mobilePrefs,
        phoneLang: 'ar',
        phoneDark: true,
        jobAlertsEnabled: false,
      },
    },
    storage
  );

  // Add and switch to User 2 — should start clean in English ('en') without inheriting User 1's Arabic/Dark
  const afterUser2 = upsertAndSwitchUser(
    {
      fullName: 'Sara Mahmoud',
      email: 'sara@cu.edu.eg',
      role: 'Mobile UI Engineer',
      assignedTrack: 'E3',
    },
    storage
  );

  assert.equal(afterUser2.activeUserKey, 'sara@cu.edu.eg');
  assert.equal(afterUser2.accounts.length, 2);
  assert.equal(afterUser2.settings.lang, 'en');
  assert.equal(afterUser2.settings.dark, false);
  assert.equal(afterUser2.settings.teamSize, 20);
  assert.equal(afterUser2.settings.mobilePrefs.phoneLang, 'en');
  assert.equal(afterUser2.settings.mobilePrefs.phoneDark, false);
  assert.equal(afterUser2.settings.mobilePrefs.jobAlertsEnabled, true);
  assert.deepEqual(afterUser2.settings.qaChecked, {});

  // Customize User 2's teamSize & mobilePrefs while keeping English
  saveUserSettings(
    'sara@cu.edu.eg',
    {
      ...afterUser2.settings,
      teamSize: 8,
      mobilePrefs: {
        ...afterUser2.settings.mobilePrefs,
        idMaskReminderEnabled: false,
      },
    },
    storage
  );

  // Switch back to User 1 -> User 1's Arabic, Dark Mode, Team 12, and QA checks are preserved
  const backToUser1 = switchActiveUser(initial.activeAccount.email, storage);
  assert.equal(backToUser1.activeUserKey, user1Key);
  assert.equal(backToUser1.settings.lang, 'ar');
  assert.equal(backToUser1.settings.dark, true);
  assert.equal(backToUser1.settings.teamSize, 12);
  assert.equal(backToUser1.settings.qaChecked[26], true);
  assert.equal(backToUser1.settings.mobilePrefs.phoneLang, 'ar');
  assert.equal(backToUser1.settings.mobilePrefs.phoneDark, true);
  assert.equal(backToUser1.settings.mobilePrefs.jobAlertsEnabled, false);

  // Reloading active user state restores User 1's saved preferences
  const reloaded = loadActiveUserState(storage);
  assert.equal(reloaded.activeUserKey, user1Key);
  assert.equal(reloaded.settings.lang, 'ar');

  // Switch back to User 2 -> User 2 still has English, Light Mode, Team 8, and disabled idMaskReminder
  const backToUser2 = switchActiveUser('SARA@CU.EDU.EG', storage);
  assert.equal(backToUser2.settings.lang, 'en');
  assert.equal(backToUser2.settings.dark, false);
  assert.equal(backToUser2.settings.teamSize, 8);
  assert.equal(backToUser2.settings.mobilePrefs.idMaskReminderEnabled, false);
});

test('deleteSavedUser removes non-last user and cleans up their preference key', () => {
  const storage = createMemoryStorage();
  loadActiveUserState(storage);
  upsertAndSwitchUser(
    {
      fullName: 'Omar Hassan',
      email: 'omar@cv-aura.pages.dev',
      role: 'Backend & RLS Engineer',
      assignedTrack: 'E8',
    },
    storage
  );
  const defaults = createDefaultUserSettings();
  saveUserSettings('omar@cv-aura.pages.dev', { ...defaults, lang: 'ar' }, storage);

  const afterDelete = deleteSavedUser('omar@cv-aura.pages.dev', storage);
  assert.equal(afterDelete.accounts.length, 1);
  assert.equal(normalizeUserKey(afterDelete.activeAccount.email), 'founder@cv-aura.pages.dev');
  assert.equal(storage.getItem('handoff_user_prefs_v1:omar@cv-aura.pages.dev'), null);
});
