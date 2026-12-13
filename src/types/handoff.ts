export type Language = 'ar' | 'en';

export type TeamSizeOption = 20 | 14 | 12 | 10 | 8 | 5;

export type AiTool =
  | 'Google Antigravity'
  | 'Google AI Studio'
  | 'AI Studio + Antigravity';

export type TrackPhase = 'Phase 0' | 'Phase 1' | 'Phase 2' | 'Phase 3';

export interface BrandConfig {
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

export interface AccountProfile {
  fullName: string;
  email: string;
  role: string;
  assignedTrack: string;
  avatarUrl?: string;
}

export interface CostItem {
  id: string;
  layerAr: string;
  layerEn: string;
  originalChoice: string;
  originalCost: string;
  zeroCostChoice: string;
  zeroCostPrice: string;
  whyAr: string;
  whyEn: string;
}

export interface SoftwareRequirement {
  id: string;
  name: string;
  cost: string;
  requiredForAr: string;
  requiredForEn: string;
  purposeAr: string;
  purposeEn: string;
  installHint: string;
}

export interface HandoffTrack {
  id: string;
  code: string;
  phase: TrackPhase;
  tool: AiTool;
  headcountDefault: number;
  branchName: string;
  upstream: string;
  downstream: string;
  effortDays: string;
  titleAr: string;
  titleEn: string;
  roleAr: string;
  roleEn: string;
  summaryAr: string;
  summaryEn: string;
  ownedPaths: string[];
  forbiddenPaths: string[];
  checklistAr: string[];
  checklistEn: string[];
  promptTemplate: string;
}

export interface TeamAllocationRow {
  personLabelAr: string;
  personLabelEn: string;
  tracks: string[];
  tool: AiTool;
  focusAr: string;
  focusEn: string;
}

export interface DataTableSpec {
  collection: string;
  fields: string;
  accessAr: string;
  accessEn: string;
}

export interface QaCheckRow {
  id: number;
  testAr: string;
  testEn: string;
  expectedAr: string;
  expectedEn: string;
}

export interface ThreatMapItem {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  threatAr: string;
  threatEn: string;
  impactAr: string;
  impactEn: string;
  mitigationAr: string;
  mitigationEn: string;
}

export interface LaunchStepItem {
  num: string;
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
}

