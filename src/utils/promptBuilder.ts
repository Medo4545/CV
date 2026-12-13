import type {
  AiTool,
  BrandConfig,
  HandoffTrack,
  TeamSizeOption,
  TrackPhase,
} from '../types/handoff';
import {
  COST_COMPARISON_ITEMS,
  DATA_MODEL_SPECS,
  GOOGLE_PLAY_LAUNCH_STEPS,
  HANDOFF_TRACKS,
  QA_CHECKS,
  REQUIRED_SOFTWARE,
  THREAT_MAP_ITEMS,
  getTeamAllocations,
} from '../data/handoffData';
import { buildSmartQrEntryUrl } from './smartQrRouter';

export interface ResolvedBrandTokens {
  appName: string;
  companyName: string;
  sloganEn: string;
  sloganAr: string;
  primaryColor: string;
  accentColor: string;
  domain: string;
  supportEmail: string;
  designNotes: string;
}

export function resolveBrandTokens(config: BrandConfig): ResolvedBrandTokens {
  return {
    appName: config.appName.trim() || '[APP_NAME_TBD]',
    companyName: config.companyName.trim() || '[COMPANY_NAME_TBD]',
    sloganEn: config.sloganEn.trim() || '[SLOGAN_EN_TBD]',
    sloganAr: config.sloganAr.trim() || '[SLOGAN_AR_TBD]',
    primaryColor: config.primaryColor.trim() || '#0066FF',
    accentColor: config.accentColor.trim() || '#0F172A',
    domain: config.domain.trim() || 'cv-aura.pages.dev',
    supportEmail: config.supportEmail.trim() || 'hello@cv-aura.pages.dev',
    designNotes:
      config.designNotes.trim() ||
      '[ATTACH_FIGMA_OR_DESIGN_SCREENSHOTS_HERE_WHEN_READY]',
  };
}

export function renderTrackPrompt(track: HandoffTrack, config: BrandConfig): string {
  const tokens = resolveBrandTokens(config);
  return track.promptTemplate
    .replaceAll('{{APP_NAME}}', tokens.appName)
    .replaceAll('{{COMPANY_NAME}}', tokens.companyName)
    .replaceAll('{{SLOGAN_EN}}', tokens.sloganEn)
    .replaceAll('{{SLOGAN_AR}}', tokens.sloganAr)
    .replaceAll('{{PRIMARY_COLOR}}', tokens.primaryColor)
    .replaceAll('{{ACCENT_COLOR}}', tokens.accentColor)
    .replaceAll('{{DOMAIN}}', tokens.domain)
    .replaceAll('{{SUPPORT_EMAIL}}', tokens.supportEmail)
    .replaceAll('{{DESIGN_NOTES}}', tokens.designNotes);
}

export function filterTracks(
  tracks: HandoffTrack[],
  toolFilter: 'all' | AiTool,
  phaseFilter: 'all' | TrackPhase,
  query: string
): HandoffTrack[] {
  const q = query.trim().toLowerCase();
  return tracks.filter((t) => {
    if (toolFilter !== 'all' && t.tool !== toolFilter) {
      return false;
    }
    if (phaseFilter !== 'all' && t.phase !== phaseFilter) {
      return false;
    }
    if (!q) return true;
    return (
      t.code.toLowerCase().includes(q) ||
      t.titleEn.toLowerCase().includes(q) ||
      t.titleAr.toLowerCase().includes(q) ||
      t.summaryEn.toLowerCase().includes(q) ||
      t.summaryAr.toLowerCase().includes(q) ||
      t.branchName.toLowerCase().includes(q) ||
      t.ownedPaths.some((p) => p.toLowerCase().includes(q))
    );
  });
}

export function buildSharedBrandJson(config: BrandConfig): string {
  const t = resolveBrandTokens(config);
  return JSON.stringify(
    {
      appName: t.appName,
      companyLegalName: t.companyName,
      parentCompanyDisplayRule: 'splash_4_5s_and_tiny_footer_credit_only',
      slogan: {
        en: t.sloganEn,
        ar: t.sloganAr,
      },
      domain: t.domain,
      supportEmail: t.supportEmail,
      tokens: {
        primaryColor: t.primaryColor,
        accentColor: t.accentColor,
        darkCanvas: '#020617',
        darkCard: '#111827',
        lightCanvas: '#F4F6FA',
        lightCard: '#FFFFFF',
        spacingGridPx: 8,
        fontFamily: 'Cairo',
        motionCurve: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      designNotes: t.designNotes,
    },
    null,
    2
  );
}

export function generateFullHandoffMarkdown(
  config: BrandConfig,
  teamSize: TeamSizeOption
): string {
  const tokens = resolveBrandTokens(config);
  const allocations = getTeamAllocations(teamSize);

  const lines: string[] = [
    `# ${tokens.appName} (${tokens.sloganEn}) · built with ${tokens.companyName} — 20-Engineer Zero-Cost Master Handoff (v6.0)`,
    ``,
    `> **Brand Rules**`,
    `> - App Name: \`${tokens.appName}\``,
    `> - Parent Company (4.5s Splash + Tiny Footer Credit Only): \`${tokens.companyName}\``,
    `> - Slogan: \`${tokens.sloganEn}\` / \`${tokens.sloganAr}\``,
    `> - Colors: Primary \`${tokens.primaryColor}\` · Accent \`${tokens.accentColor}\``,
    ``,
    `## 1. Required Free Software & Accounts ($0.00)`,
    ``,
    `| Software / Account | Cost | Who Needs It | Purpose |`,
    `| :--- | :--- | :--- | :--- |`,
    ...REQUIRED_SOFTWARE.map(
      (s) => `| ${s.name} | ${s.cost} | ${s.requiredForEn} | ${s.purposeEn} |`
    ),
    ``,
    `## 2. 100% Free-Tier Stack ($0.00)`,
    ``,
    `| Layer | Original (Paid/Card) | Zero-Cost Stack | Price |`,
    `| :--- | :--- | :--- | :--- |`,
    ...COST_COMPARISON_ITEMS.map(
      (c) => `| ${c.layerEn} | ${c.originalChoice} | ${c.zeroCostChoice} | ${c.zeroCostPrice} |`
    ),
    ``,
    `## 3. Engineer Assignment Table (${teamSize} Engineers)`,
    ``,
    `| Role | Assigned Engineers | AI Tool | Scope |`,
    `| :--- | :--- | :--- | :--- |`,
    ...allocations.map(
      (a) => `| ${a.personLabelEn} | ${a.tracks.join(', ')} | ${a.tool} | ${a.focusEn} |`
    ),
    ``,
    `## 4. 15-Table Postgres Schema & RLS Matrix`,
    ``,
    `| Table | Key Columns | RLS Policy |`,
    `| :--- | :--- | :--- |`,
    ...DATA_MODEL_SPECS.map(
      (d) => `| \`${d.collection}\` | ${d.fields} | ${d.accessEn} |`
    ),
    ``,
    `## 5. Shared Brand Config (\`shared/brand_config.json\`)`,
    ``,
    '```json',
    buildSharedBrandJson(config),
    '```',
    ``,
    `## 6. All 20 Autonomous Engineer Prompts (E1–E20 for Antigravity)`,
    ``,
    ...HANDOFF_TRACKS.flatMap((track) => [
      `### ${track.code}: ${track.titleEn} (${track.phase} · ${track.effortDays})`,
      `- **Branch**: \`${track.branchName}\` | **Upstream**: ${track.upstream} | **Downstream**: ${track.downstream}`,
      `- **Owned Paths**: \`${track.ownedPaths.join('`, `')}\``,
      `- **Forbidden Paths**: \`${track.forbiddenPaths.join('`, `')}\``,
      ``,
      '```text',
      renderTrackPrompt(track, config),
      '```',
      ``,
    ]),
    `## 7. 26-Point Security, HR, AI, $0 Scale & Google Play QA Matrix`,
    ``,
    ...QA_CHECKS.map((q) => `${q.id}. **${q.testEn}** -> ${q.expectedEn}`),
    ``,
    `## 8. Threat Map & Mitigations`,
    ``,
    ...THREAT_MAP_ITEMS.map(
      (t) => `- **${t.id} (${t.severity.toUpperCase()})**: ${t.threatEn} -> Guard: ${t.mitigationEn}`
    ),
    ``,
    `## 9. Google Play Launch & Smart QR (\`${buildSmartQrEntryUrl(tokens.domain)}\`)`,
    ``,
    ...GOOGLE_PLAY_LAUNCH_STEPS.map(
      (s) => `${s.num}. **${s.titleEn}**: ${s.detailEn}`
    ),
    ``,
  ];

  return lines.join('\n');
}
