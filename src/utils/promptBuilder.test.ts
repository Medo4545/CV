import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BRAND_CONFIG,
  HANDOFF_TRACKS,
  DATA_MODEL_SPECS,
  QA_CHECKS,
  getTeamAllocations,
} from '../data/handoffData';
import {
  buildSharedBrandJson,
  filterTracks,
  generateFullHandoffMarkdown,
  renderTrackPrompt,
  resolveBrandTokens,
} from './promptBuilder';
import {
  buildSmartQrEntryUrl,
  detectDevicePlatform,
  resolveSmartQrTarget,
} from './smartQrRouter';
import {
  APP_ICON_EXPORT_PRESETS,
  buildAppIconSvg,
} from './appIconExporter';
import {
  EGYPT_UNIVERSITIES,
  INITIAL_MOBILE_OPPORTUNITIES,
  INITIAL_AI_ADAPTATION_LOGS,
} from '../data/mobilePreviewData';

test('DEFAULT_BRAND_CONFIG sets CV by AURA defaults and resolveBrandTokens handles blank overrides', () => {
  assert.equal(DEFAULT_BRAND_CONFIG.appName, 'CV');
  assert.equal(DEFAULT_BRAND_CONFIG.companyName, 'AURA');
  assert.equal(DEFAULT_BRAND_CONFIG.sloganEn, 'strengthen your cv');
  assert.equal(DEFAULT_BRAND_CONFIG.primaryColor, '#0066FF');

  const blankResolved = resolveBrandTokens({
    ...DEFAULT_BRAND_CONFIG,
    appName: '',
    companyName: '',
    sloganEn: '',
    sloganAr: '',
    primaryColor: '',
  });
  assert.equal(blankResolved.appName, '[APP_NAME_TBD]');
  assert.equal(blankResolved.companyName, '[COMPANY_NAME_TBD]');
  assert.equal(blankResolved.sloganEn, '[SLOGAN_EN_TBD]');
  assert.equal(blankResolved.sloganAr, '[SLOGAN_AR_TBD]');
  assert.equal(blankResolved.primaryColor, '#0066FF');
});

test('20 autonomous Antigravity engineer tracks (E1-E20) exist with disjoint ownedPaths', () => {
  assert.equal(HANDOFF_TRACKS.length, 20);
  assert.deepEqual(
    HANDOFF_TRACKS.map((t) => t.code),
    [
      'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9', 'E10',
      'E11', 'E12', 'E13', 'E14', 'E15', 'E16', 'E17', 'E18', 'E19', 'E20',
    ]
  );

  const ownerByPath = new Map<string, string>();
  for (const track of HANDOFF_TRACKS) {
    assert.ok(track.ownedPaths.length > 0, `${track.code} must own at least 1 path`);
    for (const p of track.ownedPaths) {
      const normalized = p.trim();
      const existingOwner = ownerByPath.get(normalized);
      assert.equal(
        existingOwner,
        undefined,
        `Path collision on "${normalized}" between ${existingOwner} and ${track.code}`
      );
      ownerByPath.set(normalized, track.code);
    }
  }
});

test('DATA_MODEL_SPECS defines 15 Supabase tables and QA_CHECKS defines 26 security/HR/Scale/Play scenarios', () => {
  assert.equal(DATA_MODEL_SPECS.length, 15);
  assert.equal(QA_CHECKS.length, 26);
  assert.ok(QA_CHECKS.some((q) => q.id === 25));
  assert.ok(QA_CHECKS.some((q) => q.id === 26));
});

test('renderTrackPrompt injects custom brand name, slogan, and colors into prompts', () => {
  const customBrand = {
    ...DEFAULT_BRAND_CONFIG,
    appName: 'Masar',
    companyName: 'Masar Tech LLC',
    sloganEn: 'Your First Career Step',
    sloganAr: 'خطوتك الأولى لسوق العمل',
    primaryColor: '#1D4ED8',
  };
  const e1 = HANDOFF_TRACKS[0];
  const prompt = renderTrackPrompt(e1, customBrand);
  assert.ok(prompt.includes('Masar'));
  assert.ok(prompt.includes('Masar Tech LLC'));
  assert.ok(prompt.includes('Your First Career Step'));
  assert.ok(prompt.includes('#1D4ED8'));
  assert.equal(prompt.includes('{{APP_NAME}}'), false);
});

test('filterTracks filters accurately by tool, phase, and search query', () => {
  const allTracks = filterTracks(HANDOFF_TRACKS, 'Google Antigravity', 'all', '');
  assert.equal(allTracks.length, 20);

  const phase3Tracks = filterTracks(HANDOFF_TRACKS, 'all', 'Phase 3', '');
  assert.equal(phase3Tracks.length, 3);
  assert.deepEqual(
    phase3Tracks.map((t) => t.code),
    ['E18', 'E19', 'E20']
  );

  const applyMatches = filterTracks(HANDOFF_TRACKS, 'all', 'all', 'apply-to-opportunity');
  assert.ok(applyMatches.some((t) => t.code === 'E10'));
});

test('getTeamAllocations scales cleanly across Merge Table sizes (20, 14, 12, 10, 8, 5)', () => {
  assert.equal(getTeamAllocations(20).length, 20);
  assert.equal(getTeamAllocations(14).length, 14);
  assert.equal(getTeamAllocations(12).length, 12);
  assert.equal(getTeamAllocations(10).length, 10);
  assert.equal(getTeamAllocations(8).length, 8);
  assert.equal(getTeamAllocations(5).length, 5);
});

test('generateFullHandoffMarkdown and buildSharedBrandJson include zero-cost stack, 15 tables, 26 QA & E1-E20', () => {
  const jsonStr = buildSharedBrandJson({
    ...DEFAULT_BRAND_CONFIG,
    appName: 'Forsa',
  });
  const parsed = JSON.parse(jsonStr);
  assert.equal(parsed.appName, 'Forsa');

  const md = generateFullHandoffMarkdown(
    { ...DEFAULT_BRAND_CONFIG, appName: 'Forsa' },
    20
  );
  assert.ok(md.includes('Supabase Free Tier'));
  assert.ok(md.includes('Cloudflare R2'));
  assert.ok(md.includes('NVIDIA NIM'));
  assert.ok(md.includes('Resend'));
  assert.ok(md.includes('Forsa'));
  assert.ok(md.includes('E18:'));
  assert.ok(md.includes('E19:'));
  assert.ok(md.includes('E20:'));
  assert.ok(md.includes('15-Table'));
  assert.ok(md.includes('26-Point'));
});

test('every engineer prompt enforces Phase A, Phase B, Phase C, E1 guardrail, and brand rules', () => {
  for (const track of HANDOFF_TRACKS) {
    const prompt = renderTrackPrompt(track, DEFAULT_BRAND_CONFIG);
    assert.ok(prompt.includes('PHASE A'), `${track.code} missing PHASE A`);
    assert.ok(prompt.includes('PHASE B'), `${track.code} missing PHASE B`);
    assert.ok(prompt.includes('PHASE C'), `${track.code} missing PHASE C`);
    assert.ok(prompt.includes('E1'), `${track.code} missing E1 contract guardrail`);
    assert.ok(prompt.includes('built with AURA'), `${track.code} missing built with AURA`);
    assert.equal(prompt.includes('from AURA'), false, `${track.code} still has legacy from AURA`);
  }
});

test('Egypt-only catalog, HR upgrades (.edu.eg, 1-Click Email, /cv-summary, 14d Guarantee, SPF/DKIM), Security & QR rules are wired', () => {
  assert.ok(EGYPT_UNIVERSITIES.length >= 25);
  const categories = new Set(EGYPT_UNIVERSITIES.map((u) => u.category));
  assert.ok(categories.has('public'));
  assert.ok(categories.has('private'));
  assert.ok(categories.has('national'));
  assert.ok(categories.has('international'));
  assert.ok(EGYPT_UNIVERSITIES.some((u) => u.nameEn.includes('Cairo University')));
  assert.ok(EGYPT_UNIVERSITIES.some((u) => u.nameEn.includes('AUC')));

  assert.ok(INITIAL_MOBILE_OPPORTUNITIES.some((o) => o.agreedRequirements.voiceNoteRequired));
  assert.ok(INITIAL_MOBILE_OPPORTUNITIES.some((o) => o.hasReplacementGuarantee));
  assert.ok(INITIAL_AI_ADAPTATION_LOGS.length >= 1);

  const byCode = (code: string) => {
    const t = HANDOFF_TRACKS.find((item) => item.code === code);
    assert.ok(t, `Missing track ${code}`);
    return renderTrackPrompt(t, DEFAULT_BRAND_CONFIG);
  };

  const e3Prompt = byCode('E3');
  assert.ok(e3Prompt.includes('Egypt-Only University Picker'));
  assert.ok(e3Prompt.includes('.edu.eg'));
  assert.ok(e3Prompt.includes('Governorate'));

  const e4Prompt = byCode('E4');
  assert.ok(e4Prompt.includes('NO Replay Intro'));
  assert.ok(e4Prompt.includes('DELETE'));

  const e6Prompt = byCode('E6');
  assert.ok(e6Prompt.includes('English Voice Note'));
  assert.ok(e6Prompt.includes('RECORD_AUDIO'));
  assert.ok(e6Prompt.includes('Company Internships'));

  assert.ok(byCode('E3').includes('WebP (<= 150KB'));
  assert.ok(byCode('E5').includes('WebP (<= 300KB'));
  assert.ok(byCode('E6').includes('48kbps'));

  const e8Prompt = byCode('E8');
  assert.ok(e8Prompt.includes('seats_total >= seats_taken'));
  assert.ok(e8Prompt.includes('has_replacement_guarantee'));
  assert.ok(e8Prompt.includes('storage_provider'));

  const e9Prompt = byCode('E9');
  assert.ok(e9Prompt.includes('Magic Bytes'));
  assert.ok(e9Prompt.includes('EXIF/GPS'));
  assert.ok(e9Prompt.includes('.edu.eg'));
  assert.ok(e9Prompt.includes('Cloudflare R2 Free (10GB'));

  const e10Prompt = byCode('E10');
  assert.ok(e10Prompt.includes('stale-while-revalidate'));

  const e11Prompt = byCode('E11');
  assert.ok(e11Prompt.includes('dispatch-company-email'));
  assert.ok(e11Prompt.includes('SPF/DKIM'));
  assert.ok(e11Prompt.includes('company-email-action'));
  assert.ok(e11Prompt.includes('weekly_value_report'));
  assert.ok(e11Prompt.includes('Resend Free'));
  assert.ok(e11Prompt.includes('10 applications in 24h'));

  const e12Prompt = byCode('E12');
  assert.ok(e12Prompt.includes('ingest-company-reply'));
  assert.ok(e12Prompt.includes('company-email-action'));
  assert.ok(e12Prompt.includes('aal2'));
  assert.ok(e12Prompt.includes('409'));

  const e13Prompt = byCode('E13');
  assert.ok(e13Prompt.includes('GROQ_API_KEY'));
  assert.ok(e13Prompt.includes('GEMINI_API_KEY'));

  const e15Track = HANDOFF_TRACKS.find((t) => t.code === 'E15')!;
  assert.equal(
    e15Track.ownedPaths.some((p) => p.includes('/c/')),
    false,
    'E15 must not own /c/[token] company portal paths'
  );
  assert.ok(byCode('E15').includes('Smart QR'));
  assert.ok(byCode('E15').includes('s-maxage=60'));
  assert.ok(byCode('E16').includes('/cv-summary'));
  assert.ok(byCode('E16').includes('Canvas WebP'));
  assert.ok(byCode('E17').includes('2FA'));
  assert.ok(byCode('E17').includes('14-Day Free Replacement'));
  assert.ok(byCode('E17').includes('Resend Failover'));
  assert.ok(byCode('E18').includes('pgTAP'));
  assert.ok(byCode('E18').includes('Q26'));
  assert.ok(byCode('E19').includes('/cv-summary'));
  assert.ok(byCode('E19').includes('Q1–Q26'));
  assert.ok(byCode('E20').includes('GOOGLE_PLAY_LAUNCH_GUIDE'));
  assert.ok(byCode('E20').includes('26 QA scenarios'));

  assert.ok(
    DATA_MODEL_SPECS.some((t) => t.collection.includes('company_emails')),
    'DATA_MODEL_SPECS must use company_emails'
  );
  assert.equal(
    DATA_MODEL_SPECS.some((t) => t.collection.includes('company_links')),
    false,
    'DATA_MODEL_SPECS must not include legacy company_links'
  );
  assert.ok(
    QA_CHECKS.every((q) => !q.testEn.includes('/c/{token}') && !q.expectedEn.includes('/c/{token}')),
    'QA_CHECKS must use AI company email workflow instead of /c/{token}'
  );
});

test('smartQrRouter builds /go URL and routes Android -> Play Store, iOS -> PWA app, Desktop -> landing', () => {
  assert.equal(buildSmartQrEntryUrl('https://cv-aura.pages.dev/'), 'https://cv-aura.pages.dev/go');

  assert.equal(
    detectDevicePlatform('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36'),
    'android'
  );
  assert.equal(
    detectDevicePlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)'),
    'ios'
  );
  assert.equal(
    detectDevicePlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'),
    'desktop'
  );

  const androidTarget = resolveSmartQrTarget({
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8)',
    domain: 'cv-aura.pages.dev',
    playStorePackageId: 'com.aura.cv',
  });
  assert.equal(androidTarget.platform, 'android');
  assert.equal(
    androidTarget.primaryUrl,
    'https://play.google.com/store/apps/details?id=com.aura.cv'
  );
  assert.equal(androidTarget.storeIntentUrl, 'market://details?id=com.aura.cv');

  const iosTarget = resolveSmartQrTarget({
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)',
    domain: 'cv-aura.pages.dev',
    playStorePackageId: 'com.aura.cv',
  });
  assert.equal(iosTarget.platform, 'ios');
  assert.equal(iosTarget.primaryUrl, 'https://cv-aura.pages.dev/app?source=qr_ios');

  const desktopTarget = resolveSmartQrTarget({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    domain: 'cv-aura.pages.dev',
  });
  assert.equal(desktopTarget.platform, 'desktop');
  assert.equal(desktopTarget.primaryUrl, 'https://cv-aura.pages.dev/?source=qr_desktop');
});

test('appIconExporter emits valid self-contained SVGs without CSS vars for all presets and shapes', () => {
  assert.ok(APP_ICON_EXPORT_PRESETS.some((p) => p.size === 512));
  assert.ok(APP_ICON_EXPORT_PRESETS.some((p) => p.size === 1024));
  assert.ok(APP_ICON_EXPORT_PRESETS.some((p) => p.size === 192));

  const lightArch = buildAppIconSvg({ theme: 'light', shape: 'arch', size: 512 });
  assert.ok(lightArch.startsWith('<svg width="512" height="512"'));
  assert.ok(lightArch.includes('viewBox="0 0 64 64"'));
  assert.ok(lightArch.includes('#059669'));
  assert.equal(lightArch.includes('var('), false);

  const darkSquare = buildAppIconSvg({ theme: 'dark', shape: 'square-store', size: 1024 });
  assert.ok(darkSquare.startsWith('<svg width="1024" height="1024"'));
  assert.ok(darkSquare.includes('#00E5B0'));
  assert.ok(darkSquare.includes('url(#cvStoreBackdrop)'));
  assert.equal(darkSquare.includes('var('), false);

  const auraMark = buildAppIconSvg({ theme: 'light', shape: 'aura-arch', size: 512 });
  assert.ok(auraMark.includes('viewBox="0 0 88 88"'));
  assert.ok(auraMark.includes('#0075EB'));
  assert.equal(auraMark.includes('var('), false);
});


