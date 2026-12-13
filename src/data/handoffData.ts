import type {
  AccountProfile,
  BrandConfig,
  CostItem,
  DataTableSpec,
  HandoffTrack,
  LaunchStepItem,
  QaCheckRow,
  SoftwareRequirement,
  TeamAllocationRow,
  TeamSizeOption,
  ThreatMapItem,
} from '../types/handoff';
import { ENGINEER_TRACKS } from './engineerPromptsData';

export const DEFAULT_BRAND_CONFIG: BrandConfig = {
  appName: 'CV',
  companyName: 'AURA',
  sloganEn: 'strengthen your cv',
  sloganAr: 'قوّي سيرتك الذاتية',
  primaryColor: '#0066FF',
  accentColor: '#0F172A',
  domain: 'cv-aura.pages.dev',
  supportEmail: 'hello@cv-aura.pages.dev',
  designNotes:
    '100% Exact Visual Parity Lock matching this Live App: Light Studio (#F4F7FB / #FFFFFF) & Obsidian Dark (#0B0F19 / #0F1422), Mint-Emerald (#059669 / #00E5B0) + Aura Arch (#0075EB), .arch-frame masks everywhere, frosted floating bottom pill dock, drag sheets, ~3.5-4.5s cold-launch splash ONLY (NO Replay Intro in Settings), built with AURA quiet footer, Cairo RTL/LTR, always-on autonomous AI (zero toggle), Profile Photo + editable University/Year, and AI-managed Company Emails (zero /c/{token} portal).',
};

export const DEFAULT_ACCOUNT_PROFILE: AccountProfile = {
  fullName: 'Founder & Lead',
  email: 'founder@cv-aura.pages.dev',
  role: 'Chief Architect & Integrator',
  assignedTrack: 'E1',
};

export const REQUIRED_SOFTWARE: SoftwareRequirement[] = [
  {
    id: 'antigravity',
    name: 'Google Antigravity IDE',
    cost: '$0 (Free)',
    requiredForAr: 'جميع المهندسين (E1–E20) للتنفيذ الذاتي الكامل',
    requiredForEn: 'All 20 Engineers (E1–E20) for autonomous agentic execution',
    purposeAr:
      'بيئة التطوير الوكيلة (Agentic IDE): تقرأ المستودع، تفتح الفروع المعزولة E1–E20، تكتب الملفات مباشرة، وتشغّل اختبارات التيرمينال ذاتياً.',
    purposeEn:
      'Agentic IDE that reads the repo, creates isolated branches E1–E20, writes files directly to disk, and runs terminal tests/builds autonomously.',
    installHint: 'Desktop App · Paste each E1–E20 prompt directly',
  },
  {
    id: 'flutter-android',
    name: 'Flutter SDK + Android Studio (APK / .aab)',
    cost: '$0 (Free)',
    requiredForAr: 'E1–E7 (الموبايل) + E19 (اختبارات Flutter) + E20 (بناء APK و Play .aab)',
    requiredForEn: 'E1–E7 (Mobile) + E19 (Flutter tests) + E20 (APK & .aab release)',
    purposeAr:
      'تشغيل `flutter analyze` والاختبارات، وبناء ملفات APK مجانية للتجربة وحزمة .aab المشفرة لـ Google Play.',
    purposeEn:
      'Runs `flutter analyze`, widget tests, free pilot `.apk` releases, and obfuscated Play `.aab` bundles.',
    installHint: 'flutter.dev + developer.android.com/studio',
  },
  {
    id: 'nodejs',
    name: 'Node.js LTS (v20+) & npm',
    cost: '$0 (Free)',
    requiredForAr: 'E1, E15–E16 (الويب/PWA/QR), E17 (/admin), E19 (Playwright E2E)',
    requiredForEn: 'E1, E15–E16 (Public/PWA/QR), E17 (/admin), E19 (Playwright E2E)',
    purposeAr:
      'تشغيل Next.js App Router محلياً، فحص TypeScript، وتشغيل اختبارات Playwright الـ 26.',
    purposeEn:
      'Runs Next.js App Router, TypeScript checks, and automated 26-scenario Playwright E2E QA.',
    installHint: 'nodejs.org (LTS)',
  },
  {
    id: 'supabase-cli',
    name: 'Supabase Free (1GB) + Cloudflare R2 Optional (10GB Free)',
    cost: '$0 (No Credit Card)',
    requiredForAr: 'E8–E14 (DB/RLS/Storage/R2/Emails/AI) + E18 (اختبارات pgTAP والأمان)',
    requiredForEn: 'E8–E14 (DB/RLS/Storage/R2/Emails/AI) + E18 (pgTAP & Security QA)',
    purposeAr:
      'قاعدة Postgres الـ 15 جدولاً، قواعد RLS الصارمة، تخزين 1GB افتراضي مع محوّل Cloudflare R2 (10GB و $0 رسوم تحميل)، Realtime للإشعارات، وEdge Functions مجاناً.',
    purposeEn:
      'Deploys 15-table Postgres schema, strict RLS, 1GB Storage default + modular Cloudflare R2 10GB ($0 egress) adapter, Realtime, pgTAP & Deno Edge Functions.',
    installHint: 'npx supabase + supabase.com (+ cloudflare.com R2 optional)',
  },
  {
    id: 'nvidia-nim',
    name: 'NVIDIA NIM + Groq / Gemini Free Failover',
    cost: '$0 (Free Tier / Secret)',
    requiredForAr: 'E13 (AI-INFRA / AI-1 / AI-3) + E14 (AI-2) + E12 (قراءة ردود HR)',
    requiredForEn: 'E13 (AI-INFRA / AI-1 / AI-3) + E14 (AI-2) + E12 (HR Reply Parser)',
    purposeAr:
      'استدعاء نماذج NVIDIA_MODEL عبر `integrate.api.nvidia.com/v1` مع تحويل تلقائي لمسار Groq / Gemini المجاني عند الضغط، وبديل حتمي في أسرار Supabase فقط.',
    purposeEn:
      'Multi-provider $0 LLM router: NVIDIA NIM primary -> optional Groq/Gemini Free failover on 429/timeout -> deterministic fallback inside Supabase secrets.',
    installHint: 'build.nvidia.com · console.groq.com · aistudio.google.com',
  },
  {
    id: 'brevo-vercel',
    name: 'Brevo (300/d) + Resend Failover (100/d) + Cloudflare/Vercel 60s Cache',
    cost: '$0 (No Credit Card)',
    requiredForAr: 'E11–E12 (إيميلات الذكاء الاصطناعي وأزرار القرار) + E15–E17 (الويب و/admin و60s Cache)',
    requiredForEn: 'E11–E12 (AI Emails, 1-Click HMAC & Replies) + E15–E17 (Web, 60s Edge Cache & /admin)',
    purposeAr:
      'إرسال ملفات المرشحين بـ Brevo مع تحويل آلي لـ Resend Free لرفع السعة إلى ~400/يوم، مع استضافة /go و/cv-summary و/admin وكاش حافة 60 ثانية مجاناً.',
    purposeEn:
      'Brevo SPF/DKIM + Resend failover (~400 HR emails/day at $0), /go Smart QR, 10m /cv-summary, /admin, iOS PWA & 60s CDN Edge feed caching.',
    installHint: 'brevo.com + resend.com + pages.cloudflare.com / vercel.com',
  },
  {
    id: 'github-actions',
    name: 'GitHub Free + Actions CI + Keep-Alive & Digest Cron',
    cost: '$0 (2,000+ CI mins)',
    requiredForAr: 'E1 + E18–E20 + جميع المهندسين',
    requiredForEn: 'E1 + E18–E20 + All Engineers',
    purposeAr:
      'عزل الفروع E1–E20، اختبارات CI الآلية، بناء APK و.aab، والـ Cron المجاني للملخص اليومي وKeep-Alive.',
    purposeEn:
      'Branch isolation (E1–E20), automated CI, free APK & Play .aab builds, Daily HR Digest, Weekly Value Report & keep-alive pings.',
    installHint: 'github.com',
  },
];

export const COST_COMPARISON_ITEMS: CostItem[] = [
  {
    id: 'backend',
    layerAr: 'قاعدة البيانات والمصادقة والتخزين والـ Realtime',
    layerEn: 'Database, Auth, Storage, Realtime & Edge Functions',
    originalChoice: 'Firebase Blaze Plan (Cloud Functions + Storage)',
    originalCost: 'يتطلب بطاقة بنكية (Blaze)',
    zeroCostChoice:
      'Supabase Free Tier (15 Tables + RLS + 1GB) + WebP/48kbps Compression + Optional Cloudflare R2 Free (10GB/$0 Egress)',
    zeroCostPrice: '$0 / شهر (بدون بطاقة)',
    whyAr:
      'ضغط الصور لـ WebP (<=150KB) والصوت لـ 48kbps يضاعف السعة 4 أضعاف، مع محول Cloudflare R2 المجاني (10GB وبدون رسوم تحميل Egress) وقفل المقاعد الذري.',
    whyEn:
      'Client WebP (<=150KB) + 48kbps audio shrinks files 4x alongside an optional Cloudflare R2 10GB ($0 egress) adapter, atomic seat locks, RLS & Realtime.',
  },
  {
    id: 'ai-llm',
    layerAr: 'محرك الذكاء الاصطناعي (التوصيات + المشاريع + ترشيح الشركات)',
    layerEn: 'AI Inference (AI-1 Fit + AI-2 Portfolio + AI-3 Matching)',
    originalChoice: 'Paid OpenAI / Vertex AI APIs',
    originalCost: 'دفع حسب الاستخدام + بطاقة بنكية',
    zeroCostChoice:
      'Multi-LLM $0 Router: NVIDIA NIM -> Groq / Gemini Free Failover + Async `ai_jobs` + Deterministic Fallback',
    zeroCostPrice: '$0 / شهر',
    whyAr:
      'يعمل عبر طابور ai_jobs مع تحويل تلقائي لمسار Groq أو Gemini المجاني عند ضغط NVIDIA NIM، وحد يومي وFallback حتمي يعمل بدون توقف.',
    whyEn:
      'Async `ai_jobs` router seamlessly fails over from NVIDIA NIM to optional Groq or Gemini free tiers on 429/timeout before deterministic fallback.',
  },
  {
    id: 'email',
    layerAr: 'التواصل بالبريد مع الشركات بالذكاء الاصطناعي وقراءة الردود ($0)',
    layerEn: 'Zero-Cost AI Company Emails, 1-Click Decisions & Deliverability',
    originalChoice: 'Paid SMTP + Separate Company Web Portal',
    originalCost: '$10–$15 للدومين + باقة إرسال',
    zeroCostChoice:
      'Brevo Free (300/d) -> Resend Free Failover (100/d) = ~400/day + SPF/DKIM + 1-Click HMAC + Auto Digest',
    zeroCostPrice: '$0 / شهر',
    whyAr:
      'تحويل تلقائي لـ Resend عند تجاوز 280 رسالة يومياً (~400 إيميل/يوم مجاناً)، مع تفعيل Daily Digest تلقائياً للفرص المزدحمة (>10 طلبات/يوم) وأزرار HMAC بنقرة.',
    whyEn:
      'Auto-fails over from Brevo (at 280/d) to optional Resend Free (~400/d at $0), auto-batches >10/day viral roles into Daily Digest, plus 1-click HMAC & /cv-summary.',
  },
  {
    id: 'web-hosting',
    layerAr: 'الموقع العام، لوحة /admin لتعديل الشركات، وكاش الحافة 60s',
    layerEn: 'Public Web, 60s CDN Edge Cache, Live /admin & iOS PWA',
    originalChoice: 'Paid App Hosting / SSR Server',
    originalCost: '$15–$25 / شهر',
    zeroCostChoice: 'Next.js App Router + Vercel/Cloudflare Free (Cache-Control s-maxage=60)',
    zeroCostPrice: '$0 / شهر',
    whyAr: 'كاش الحافة 60 ثانية يقلل قراءات قاعدة البيانات بأكثر من 80% أثناء الذروة مع حماية /admin على السيرفر وتحديث الموبايل لحظياً.',
    whyEn: '60s CDN Edge caching (s-maxage=60) cuts peak Postgres reads by 80%+ at $0 while keeping /admin 2FA guards and student Realtime instant.',
  },
  {
    id: 'mobile-release',
    layerAr: 'توزيع تطبيق الموبايل (Android + iOS)',
    layerEn: 'Mobile App Release (Android APK + iOS PWA)',
    originalChoice: 'Google Play ($25) + Apple Developer ($99/yr)',
    originalCost: '$124+ أول سنة + Mac',
    zeroCostChoice: 'Android APK مجاني (GitHub Releases) + iOS PWA مع تبويب الإشعارات',
    zeroCostPrice: '$0 / شهر',
    whyAr: 'أندرويد يعمل بملف APK موقع ومجاني، وآيفون يثبت نسخة الويب التفاعلية PWA من Safari بـ $0.',
    whyEn: 'Direct signed Android APKs for pilot students + installable iOS Safari PWA with zero App Store annual fees.',
  },
];

export const DATA_MODEL_SPECS: DataTableSpec[] = [
  {
    collection: '1. profiles',
    fields:
      'id (uuid PK), full_name, email, email_verified_at, phone, avatar_url (arch portrait), academic_status (student|graduate), academic_year, university_category, university, university_verified_tier (unverified|pending|verified_edu_email|verified_id_card), edu_email_verified_at, major, governorate, availability_status, gpa_optional, military_status, skills[], preferred_locale (DEFAULT en), theme_mode (DEFAULT light), smooth_motion_enabled, job_alerts_enabled, status_alerts_enabled, id_mask_reminder_enabled, consent_version (v1.1), share_consent_granted, is_suspended, daily_ai_calls_count',
    accessAr: 'الطالب يعدّل صورته وجامعته وتفرغه ومحافظته وتفضيلات حسابه المحفوظة لكل مستخدم (الافتراضي EN) ويوثّق إيميل .edu.eg · AI يعمل تلقائياً.',
    accessEn: 'Student manages Avatar, Egypt University, HR fields, .edu.eg OTP & per-user preferences (preferred_locale defaults to en) · AI auto-runs.',
  },
  {
    collection: '2. student_documents',
    fields:
      'id, student_id, doc_type (transcript|project|certificate|student_id_card|other), title, storage_provider (supabase|cloudflare_r2), storage_bucket, storage_path, mime_type (Magic-Byte verified PDF/WebP/PNG/JPEG), file_size_bytes (<=300KB img / <=10MB pdf), national_id_covered_attested (TRUE), exif_stripped (TRUE), extracted_summary',
    accessAr: 'يدعم رفع كارنيه الجامعة (مضغوط WebP <=300KB) مع التبديل المرن بين تخزين Supabase و Cloudflare R2 10GB، وفحص Magic Bytes وEXIF وتغطية الرقم القومي.',
    accessEn: 'Supports compressed WebP docs/ID cards (<=300KB), dual Supabase/Cloudflare R2 storage_provider, Magic Bytes, EXIF strip & National ID guard.',
  },
  {
    collection: '3. companies',
    fields:
      'id, name_en, name_ar, industry, city, contact_name, contact_email, contact_phone, dispatch_mode (instant|daily_digest), weekly_value_report_enabled, default_commission_rate, is_active',
    accessAr: 'الأدمن يضيف ويعدّل الشركات ونمط الإرسال (فوري / ملخص يومي مجمّع) والتقرير الأسبوعي · بيانات التواصل مخفية عن الطلاب.',
    accessEn: 'Admin manages companies, instant vs daily_digest HR email mode & weekly AI screening report (contacts hidden via RLS).',
  },
  {
    collection: '4. opportunities',
    fields:
      'id, company_id, title_en/ar, opportunity_kind (company_internship|entry_job|paid_academy), has_replacement_guarantee (boolean), summary_en/ar, requirements_en/ar, agreed_requirements (jsonb: voice_note_en, max_sec, prompt_ar/en, custom_question, eligibility), required_skills[], target_majors[], city, work_mode, duration_weeks, training_fee_egp, commission_rate, flat_fee_egp, seats_total (CHECK >= seats_taken), seats_taken, deadline_at, status (draft|published|closed), rubric_version',
    accessAr: 'يفصل بين فرص الشركات/الوظائف وبرامج التأهيل المدفوعة + دعم ضمان الاستبدال المجاني · قيد seats_total >= seats_taken وتحديث لحظي.',
    accessEn: 'Cleanly separates company_internship/entry_job from paid_academy + replacement guarantee toggle · Zero-update realtime.',
  },
  {
    collection: '5. opportunity_private_details',
    fields:
      'opportunity_id (PK), branch_address_en/ar, supervisor_name, supervisor_contact, reporting_instructions_en/ar, map_url',
    accessAr: 'مقفل عبر RLS: يفتح فقط للطالب الذي يملك طلباً نشطاً غير ملغى لهذه الفرصة.',
    accessEn: 'Locked by RLS: readable ONLY after active non-cancelled application.',
  },
  {
    collection: '6. applications',
    fields:
      'id, tracking_code (TR-XXXXXX), student_id (nullable on delete), opportunity_id, company_id, selected_document_ids[], cover_note, requirement_submission (jsonb: voice_note_path <=5MB audio, duration_sec, custom_answer, submitted_at), consent_version_snapshot, status (submitted|under_review|interview_scheduled|accepted|rejected|cancelled), no_show_reported (boolean DEFAULT false), student_is_anonymized',
    accessAr: 'الطالب يقرأ طلباته ويرفع Voice Note · تتبع عدم الحضور no_show_reported لضمان استبدال المرشح للشركة مجاناً · قيد Spam يومي.',
    accessEn: 'Atomic create (daily spam cap) & cancel + post-apply Voice Note + HR no_show_reported flag supporting free 14-day replacement.',
  },
  {
    collection: '7. company_emails',
    fields:
      'id, reply_token_hash (SHA-256), one_click_token_hash (SHA-256 HMAC), digest_batch_id, opportunity_id, company_id, application_ids[], recipient_email, subject_ai, body_preview_ai, email_status (pending|sent|failed|replied), reply_message_id, parsed_decision, parsed_at, sent_at',
    accessAr: 'يدعم أزرار القرار بنقرة واحدة (HMAC) + رابط الملخص القابل للطباعة 10 دقائق + الرد النصي الطبيعي + التجميع اليومي وتقرير القيمة الأسبوعي.',
    accessEn: 'Server/Admin only · Supports 1-click HMAC decision buttons, 10m printable CV summary, daily digest & inbound reply verification.',
  },
  {
    collection: '8. application_decisions',
    fields:
      'id, application_id (UNIQUE), company_email_id, decision (accepted|rejected|interview_scheduled), company_message (Plain Text sanitized), decided_by_label (AI Email Parser / Admin), created_at',
    accessAr: 'كتابة السيرفر فقط (ingest-company-reply أو admin-action) · قيد UNIQUE يمنع التكرار مع تعقيم HTML/XSS.',
    accessEn: 'Server-only insert · UNIQUE application_id blocks replay; XSS-sanitized plain-text company_message.',
  },
  {
    collection: '9. commissions',
    fields:
      'id, application_id (UNIQUE), company_id, opportunity_id, training_fee_egp, commission_rate, flat_fee_egp, total_due_egp (STORED), status (pending|invoiced|paid|waived)',
    accessAr: 'الأدمن فقط (حساب تلقائي: fee*rate أو flat_fee_egp للتدريب المجاني).',
    accessEn: 'Admin-only · Generated STORED math supporting percentage or flat fee.',
  },
  {
    collection: '10. audit_logs',
    fields: 'id, actor_id, actor_role, action, target_table, target_id, metadata (PII-free jsonb + rubric_version), created_at',
    accessAr: 'الأدمن يقرأ فقط · كتابة عبر Triggers/Edge Functions دون تعديل أو حذف وخالٍ تماماً من أي PII بعد حذف الحساب.',
    accessEn: 'Admin read-only · Immutable append-only audit trail containing ZERO PII after account deletion.',
  },
  {
    collection: '11. notifications',
    fields:
      'id, user_id, type (application_received|under_review|accepted|rejected|interview_scheduled|new_recommended_opportunity|system), title, body, payload, read_at, created_at',
    accessAr: 'الطالب يقرأ إشعاراته ويحدث read_at فقط · الإدخال للسيرفر فقط + Realtime مفعل.',
    accessEn: 'Owner reads & updates read_at ONLY · Server-only insert + Realtime.',
  },
  {
    collection: '12. ai_jobs',
    fields:
      'id, user_id, job_type (opportunity_fit|project_analysis|candidate_matching|company_email_compose|hr_reply_parse), target_id, idempotency_key, input_payload (PII scrubbed), status, attempts, next_run_at, error_code, prompt_version',
    accessAr: 'السيرفر والأدمن فقط · يعمل ذاتياً وبصمت عند رفع مشروع أو تعديل ملف/فرصة أو وصول رد شركة بدون أي زر تحكم يدوي.',
    accessEn: 'Server/Admin only · Always-on autonomous queue triggered on upload, profile edit, company edit, or HR reply.',
  },
  {
    collection: '13. fit_scores (AI-1 & AI-3)',
    fields:
      'id, student_id, opportunity_id, application_id, fit_score (0-100), acceptance_likelihood, strengths[], gaps[], is_top_match, positive_match_reason, admin_hidden, model_version, rubric_version',
    accessAr: 'محرّم نهائياً على الطلاب (ZERO student RLS read) · للأدمن فقط؛ التطبيق يحصل فقط على ordered IDs + recommended bool.',
    accessEn: 'ZERO student read access via RLS · Admin only; app gets ordered IDs + bool.',
  },
  {
    collection: '14. project_analyses (AI-2)',
    fields:
      'id, student_id, title, project_url, document_id, student_description, status, quality_signals[], normalized_skills[], followup_questions[], ai_assistance_level, ai_assistance_confidence, ai_assistance_disclaimer',
    accessAr: 'الطالب يقرأ عبر RPC آمن يحجب ai_assistance_* · التقييم يعمل تلقائياً في الخلفية فور إضافة المشروع.',
    accessEn: 'Students use safe RPC stripping ai_assistance_* · Runs automatically in background on every project.',
  },
  {
    collection: '15. portfolios (AI-2)',
    fields:
      'student_id (PK), headline, professional_summary, featured_skills[], highlights[], project_cards (jsonb with visible toggle), is_ai_generated',
    accessAr: 'يتحدث تلقائياً بالذكاء الاصطناعي مع قابلية التعديل للطالب · يُرسل ملخصه داخل إيميل الشركة عبر الذكاء الاصطناعي.',
    accessEn: 'Auto-curated by AI (editable by student) · Embedded inside AI-composed company HR emails.',
  },
];

export const HANDOFF_TRACKS: HandoffTrack[] = ENGINEER_TRACKS;

export const QA_CHECKS: QaCheckRow[] = [
  {
    id: 1,
    testAr: 'التسجيل (طالب/خريج أولاً + السنة + جامعة داخل مصر + صورة البروفايل) وتعديل الجامعة لاحقاً',
    testEn: 'Sign up (Student vs Graduate first -> Year -> Egypt university + Arch Avatar) & Account Edit',
    expectedAr: 'حفظ الصورة الشخصية بقوس AURA وإتاحة تعديل الحالة الدراسية والسنة والجامعة من الحساب.',
    expectedEn: 'Arch-framed avatar saved cleanly; Egypt-only University, Status & Year remain editable in Account.',
  },
  {
    id: 2,
    testAr: 'الطالب B يحاول فتح بروفايل أو ملف أو Voice Note الطالب A بالمعرّف',
    testEn: 'Student B tries to read A profile, document, or Voice Note by ID',
    expectedAr: 'مرفوض من قاعدة البيانات والتخزين (RLS Deny).',
    expectedEn: 'Denied by Postgres RLS and private Storage policies.',
  },
  {
    id: 3,
    testAr: 'الأدمن يضيف شركة أو يعدّل شروطها ومتطلباتها الحية vs زر Update للكود فقط',
    testEn: 'Admin adds/edits existing company & requirements live vs Code Update button visibility',
    expectedAr: 'الشركات والتعديلات والقرارات تظهر فوراً بدون زر Update؛ يظهر زر Update فقط عند تحديث الكود/الواجهة.',
    expectedEn: 'Company additions, live edits & AI updates appear immediately with zero Update prompt; Update button shows ONLY on code release.',
  },
  {
    id: 4,
    testAr: 'الطالب يقدم ويختار مستندين من أصل ثلاثة',
    testEn: 'Student applies selecting 2 of 3 documents',
    expectedAr: 'طلب واحد بكود TR-XXXXXX، والذكاء الاصطناعي يرسل إيميل Brevo يحتوي روابط 10 دقائق للمستندين المختارين فقط.',
    expectedEn: 'Single TR-XXXXXX application; AI-composed Brevo email includes 10m signed links for ONLY those 2 docs (zero attachments).',
  },
  {
    id: 5,
    testAr: 'ضغط مزدوج على زر التقديم',
    testEn: 'Student double-taps Apply button rapidly',
    expectedAr: 'طلب واحد ومقعد واحد محجوز فقط.',
    expectedEn: 'Exactly 1 application row and 1 seat reserved.',
  },
  {
    id: 6,
    testAr: 'تقديم متزامن على آخر مقعد متبقٍ بين طالبين',
    testEn: 'Two students apply concurrently for last available seat',
    expectedAr: 'ينجح طالب واحد ويرفض الثاني برسالة NO_SEATS_LEFT؛ seats_taken <= seats_total.',
    expectedEn: '1 succeeds, 1 receives NO_SEATS_LEFT; zero overbooking.',
  },
  {
    id: 7,
    testAr: 'روابط المستندات والـ Voice Note داخل إيميل الشركة بعد مرور 10 دقائق',
    testEn: '10-minute signed document & Voice Note URLs inside Company Email after expiry',
    expectedAr: 'انتهاء صلاحية الرابط الموقّع (403/410) بدون تسريب أي بيانات أو ملفات مرفقة.',
    expectedEn: 'Signed URL expires strictly after 600s (HTTP 403/410); zero attachments or data leaked.',
  },
  {
    id: 8,
    testAr: 'تفاصيل الفرع والمقابلة وإرسال English Voice Note بعد التقديم',
    testEn: 'Branch details & post-apply English Voice Note unlocked only after apply',
    expectedAr: 'مخفية قبل التقديم، وتفتح فوراً بعد TR-XXXXXX ليضمّنها AI برابط 10 دقائق في إيميل الشركة.',
    expectedEn: 'Locked pre-apply; unlocks post-TR-XXXXXX to submit English Voice Note linked via 10m signed URL in AI email.',
  },
  {
    id: 9,
    testAr: 'العمولة النسبية والرسوم الثابتة للتدريب المجاني',
    testEn: 'Paid commission math vs free internship flat-fee option',
    expectedAr: 'حساب training_fee*rate أو flat_fee_egp مع التقرير الشهري وCSV.',
    expectedEn: 'Exact STORED EGP math + monthly report + UTF-8 CSV export.',
  },
  {
    id: 10,
    testAr: 'اللغة الافتراضية الإنجليزية (EN) + حفظ الإعدادات لكل مستخدم (عربي RTL / ثيم / إشعارات) وعدم وجود Replay Intro',
    testEn: 'English (EN) Default + Per-User Saved Settings Isolation (AR/EN, Light/Dark, Alerts) & NO Replay Intro',
    expectedAr: 'يفتح التطبيق بالإنجليزية افتراضياً، وكل مستخدم يحتفظ بلغته وثيمه وإعداداته منفصلة عند التبديل، مع خط Cairo وتطابق 100% بلا Replay Intro.',
    expectedEn: 'Opens in English (LTR) by default; switching users loads isolated per-user preferences, Cairo font, 100% parity, and ZERO Replay Intro.',
  },
  {
    id: 11,
    testAr: 'حذف الحساب الشامل وتجهيل السجلات المحاسبية',
    testEn: 'Delete account wipes auth/profile/docs/AI/notifications & anonymizes apps',
    expectedAr: 'مسح Auth وStorage (بما فيها avatar_url) وportfolios وproject_analyses وfit_scores وnotifications وبقاء tracking_code فقط.',
    expectedEn: 'Full wipe of personal, avatar & AI tables; applications keep tracking_code/company/opp/status only.',
  },
  {
    id: 12,
    testAr: 'اختبار AI-1: عجز الطالب عن قراءة جدول fit_scores',
    testEn: 'AI-1 Security: Student cannot query fit_scores table',
    expectedAr: 'pgTAP يثبت الرفض؛ التطبيق يتلقى ordered IDs + recommended bool فقط بدون درجات.',
    expectedEn: 'pgTAP denies direct SELECT; app receives ordered IDs + recommended boolean ONLY.',
  },
  {
    id: 13,
    testAr: 'اختبار AI-2: إخفاء مؤشر ai_assistance_indicator عن الطالب وإظهاره للأدمن بتحذير',
    testEn: 'AI-2 Privacy: Student RPC hides ai_assistance_*, Admin sees mandatory disclaimer',
    expectedAr: 'الطالب يرى المهارات وأسئلة المتابعة فقط؛ الأدمن يرى التنبيه "تقدير غير قاطع".',
    expectedEn: 'Student sees skills & follow-up Qs only; Admin sees "unreliable estimate, never proof".',
  },
  {
    id: 14,
    testAr: 'اختبار AI-INFRA: تعطل NVIDIA NIM أو إرجاع JSON تالف',
    testEn: 'AI Failure Fallback: NVIDIA NIM 500 or invalid JSON handling',
    expectedAr: 'تطبيق CV يعمل بسلاسة وتظهر الفرص ويُستخرج البورتفوليو بالبديل الحتمي.',
    expectedEn: 'Opportunities feed & deterministic fallback portfolio continue working with zero crash.',
  },
  {
    id: 15,
    testAr: 'اختبار الدفاع ضد Prompt Injection في وصف المشروع أو السيرة أو رد الإيميل',
    testEn: 'Prompt-Injection Test inside student bio / project / inbound HR email reply',
    expectedAr: 'وسوم العزل وZod يرفضان أي تعليمات مزروعة ولا يتغير منطق التقييم أو القرار.',
    expectedEn: 'Boundary delimiters + Zod schema neutralize injected prompt directives.',
  },
  {
    id: 16,
    testAr: 'عمل الذكاء الاصطناعي تلقائياً (Always-On) بدون أزرار أو خيار إيقاف في الإعدادات',
    testEn: 'Autonomous Always-On AI evaluates projects & updates suggestions with zero user toggle',
    expectedAr: 'رفع مشروع أو تعديل الجامعة/السنة يشغّل ai_jobs فوراً في الخلفية بدون أي أوبشن إيقاف للمستخدم.',
    expectedEn: 'Uploading a project or editing university/year triggers silent background ai_jobs automatically; zero UI AI toggle.',
  },
  {
    id: 17,
    testAr: 'وصول إشعار القبول أو الرفض لحظياً عبر Realtime وإيميل Brevo',
    testEn: 'Accept/Reject Notification & Email delivered via Realtime + Brevo',
    expectedAr: 'زيادة بادج الجرس لحظياً وعرض رسالة الشركة المحترمة بالعربي أو الإنجليزي.',
    expectedEn: 'Bell badge increments live, respectful status card + company message render cleanly.',
  },
  {
    id: 18,
    testAr: 'إلغاء الطالب للطلب يحرر المقعد تلقائياً',
    testEn: 'Cancel Application RPC releases seat atomically',
    expectedAr: 'يتغير status لـ cancelled وينقص seats_taken بـ 1 وتغلق تفاصيل الفرع.',
    expectedEn: 'Status -> cancelled, seats_taken decrements by 1, branch details re-lock.',
  },
  {
    id: 19,
    testAr: 'قراءة AI لرد إيميل الشركة (HR Reply Parser) وتنفيذ القرار مرة واحدة فقط',
    testEn: 'AI Inbound HR Email Reply Parser records decision idempotently once',
    expectedAr: 'تحليل رد الشركة وتحديث الطلب وإشعار الطالب والعمولة مرة واحدة (الإيميل المكرر يعيد 409 DECISION_ALREADY_RECORDED).',
    expectedEn: 'AI parses inbound HR email to accept/decline once; duplicate email thread returns 409 DECISION_ALREADY_RECORDED.',
  },
  {
    id: 20,
    testAr: 'اختبار AI-3: إيميل الشركة يعرض Top Match إيجابي وبورتفوليو فقط مع تحكم الأدمن',
    testEn: 'AI-3 Advisory: Company email shows positive Top Match + portfolio; Admin live edit/hide',
    expectedAr: 'سبب إيجابي مختصر وبورتفوليو الطالب فقط بدون أي أرقام ضعف، والأدمن يملك الإخفاء الفوري وتعديل الشركات.',
    expectedEn: 'Positive reason + curated portfolio only inside Brevo email (no weakness scores); admin_hidden hides immediately.',
  },
  {
    id: 21,
    testAr: 'تأمين webhook ردود الشركات (HMAC + مطابقة إيميل الشركة) وتعقيم XSS',
    testEn: 'Inbound HR Webhook signature + sender email match & HTML/XSS plain-text sanitization',
    expectedAr: 'رفض أي طلب بدون توقيع Brevo أو من إيميل مخالف (401/403)، وتنظيف أي أكواد HTML من رسالة الشركة.',
    expectedEn: 'Unsigned webhooks or mismatched contact_email rejected (401/403); company_message stripped to safe plain text.',
  },
  {
    id: 22,
    testAr: 'فحص Magic Bytes ومسح EXIF/GPS ومنع الرقم القومي الظاهر وحد التقديم اليومي',
    testEn: 'Server Magic-Byte verification, EXIF/GPS strip, 14-digit National ID block & daily spam cap',
    expectedAr: 'رفض الملفات المتنكرة، مسح بيانات الموقع EXIF، تنبيه/حظر نمط 14 رقماً قومياً، وحماية رصيد Brevo 300/day.',
    expectedEn: 'Spoofed extensions rejected, EXIF/GPS scrubbed, 14-digit ID pattern blocked, and Brevo 300/day quota protected.',
  },
  {
    id: 23,
    testAr: 'فرض 2FA للأدمن (aal2)، تأكيد الإيميل، حظر is_suspended، ومنع نقص المقاعد',
    testEn: 'Admin TOTP 2FA (aal2), Email Verification, is_suspended guard & CHECK (seats_total >= seats_taken)',
    expectedAr: 'الأدمن لا يدخل إلا بـ 2FA، الحساب الموقوف أو غير المؤكد يُمنع من التقديم، والقاعدة ترفض seats_total < seats_taken.',
    expectedEn: 'Admin blocked without 2FA aal2; unverified/suspended accounts blocked from apply; DB rejects seat underflow.',
  },
  {
    id: 24,
    testAr: 'تجهيز Google Play (.aab مشفّر + توضيح الميكروفون) وتوجيه Smart QR (/go)',
    testEn: 'Google Play release (.aab --obfuscate + RECORD_AUDIO disclosure) & /go Smart QR Device Routing',
    expectedAr: 'رسالة توضيح الميكروفون قبل الإذن، وبمسح نفس الـ QR يفتح Android صفحة Google Play ويفتح iPhone تطبيق PWA فوراً.',
    expectedEn: 'Prominent RECORD_AUDIO disclosure shown pre-prompt; scanning same /go QR launches Play Store on Android and PWA directly on iOS.',
  },
  {
    id: 25,
    testAr: 'توثيق .edu.eg/الكارنيه، حقول الـ HR، فصل فرص الشركات، أزرار القرار بنقرة، والملخص اليومي ($0)',
    testEn: 'HR Upgrades: .edu.eg/ID Badge, HR Fields, Category Separation, 1-Click HMAC Buttons & Digest ($0)',
    expectedAr: 'ظهور شارة التوثيق، فصل فرص الشركات عن الأكاديميات المدفوعة، عمل أزرار الإيميل بنقرة (409 عند التكرار)، ورابط CV القابل للطباعة 10 دقائق مجاناً.',
    expectedEn: 'University badge verified, company roles split from paid academies, 1-click HMAC action idempotent (409 on replay), 10m printable CV & daily digest at $0.',
  },
  {
    id: 26,
    testAr: 'اختبار التوسع المجاني ($0 Scale): ضغط WebP/48kbps، محول R2 10GB، مناوبة Groq/Gemini و Resend، وكاش 60s',
    testEn: '$0 Scale-Up: Client WebP/48kbps Compression, R2 10GB Adapter, Multi-LLM & Resend Failover, 60s Edge Cache',
    expectedAr: 'ضغط الصورة <=150KB/300KB والصوت 48kbps، توقيع R2 لـ 600s، مناوبة 429 لـ Groq/Gemini، تحويل Brevo لـ Resend عند 280/يوم، وهيدر s-maxage=60.',
    expectedEn: 'Avatar <=150KB / ID WebP <=300KB, 48kbps audio, R2 600s URLs, NIM->Groq->Gemini 429 failover, Brevo->Resend at 280/d & s-maxage=60 header green.',
  },
];

export const SECURITY_RULES_LIST = {
  ar: [
    'عزل كامل عبر RLS: جدول fit_scores ومؤشر ai_assistance_* وبيانات التواصل/العمولات وتفاصيل الفرع قبل التقديم محرّمة نهائياً على الطلاب.',
    'التحقق المزدوج لـ ingest-company-reply وأزرار القرار بنقرة (HMAC): توقيع سري + SHA-256 single-use token + مطابقة contact_email + قفل 409 عند التكرار.',
    'سجلات موثوقية الإيميل ($0): تفعيل Brevo SPF/DKIM/DMARC لوصول رسائل الشركات للـ Inbox الرئيسي وعدم ضياعها في الـ Spam.',
    'فحص Magic Bytes ومسح EXIF/GPS: يشمل المستندات وكارنيه الجامعة student_id_card وصورة البروفايل، مع حظر نمط 14 رقماً للرقم القومي.',
    'حماية Brevo 300/day والذكاء الاصطناعي من السبام: Rate Limit للتقديمات اليومية (6/يوم) + Daily Digest اختياري للشركات + الدفاع ضد Prompt Injection.',
    'تعقيم XSS/Phishing + روابط 10 دقائق فقط: تحويل ردود الشركات لنص آمن، وقفل روابط المستندات والـ Voice Note والـ Printable CV بعد 600 ثانية.',
  ],
  en: [
    'Strict Default-Deny RLS: fit_scores, ai_assistance_*, company contact/commissions, and pre-apply branch details are inaccessible to students.',
    'Dual Auth for Email Replies & 1-Click Buttons: Brevo HMAC + SHA-256 single-use token + sender contact_email check + 409 one-time execution lock.',
    'Free Inbox Deliverability ($0): Configured Brevo SPF/DKIM/DMARC sender DNS preventing candidate dossier emails from hitting HR Spam folders.',
    'Magic-Byte Validation & EXIF/GPS Scrub: Covers documents, student_id_card verification uploads & avatars + 14-digit Egyptian National ID guard.',
    'Brevo 300/day & AI Anti-Spam Shield: Per-student 6/day apply cap + optional HR Daily Digest batching + <UNTRUSTED_INPUT> + Zod prompt-injection defense.',
    'Plain-Text XSS Sanitization + 600s URLs: Strips HTML from HR replies & expires docs, Voice Notes & printable /cv-summary links strictly after 10 minutes.',
  ],
};

export const LOGIN_RULES_LIST = {
  ar: [
    'فرض المصادقة الثنائية (2FA / TOTP aal2) لحسابات الأدمن فقط مع انتهاء صلاحية جلسة الإدارة تلقائياً عند الخمول.',
    'تأكيد البريد الإلكتروني إلزامي + مسار توثيق الجامعة اختياري ومجاني عبر إيميل .edu.eg (OTP فوري) أو رفع كارنيه الجامعة للمراجعة.',
    'اللغة الافتراضية الإنجليزية (en) عند أول تشغيل مع حفظ اللغة والمظهر والإشعارات لكل مستخدم بشكل مستقل (في profiles وذاكرة الجهاز بمعرّف المستخدم).',
    'الالتزام بصلاحية السيرفر app_metadata.role = "admin" وحماية حقول university_verified_tier و is_suspended بـ Postgres Triggers.',
    'دعم إيقاف الحسابات المخالفة (is_suspended = TRUE) أو تسجيل عدم حضور المرشح (no_show_reported) لتفعيل استبدال الشركة المجاني.',
    'توجيه خطوات الدخول: الصورة الشخصية -> الاسم/الإيميل -> طالب أم خريج أولاً -> السنة -> جامعة داخل مصر -> المحافظة والتفرغ والتجنيد -> موافقة v1.1.',
    'إلغاء جميع الجلسات النشطة (Global Sign-Out) فوراً عند تغيير كلمة المرور أو تنفيذ حذف الحساب الشامل.',
  ],
  en: [
    'Mandatory Admin 2FA (TOTP aal2) + short idle session expiry for all /admin access.',
    'Mandatory Email Verification + $0 University Verification path (.edu.eg instant OTP or private student_id_card Admin quick-approve).',
    'English Default & Per-User Preferences: New users start in English (en LTR); language, theme & alert settings save independently per user in profiles & local userId storage.',
    'Server-Trust Authorization: Admin identity verified via app_metadata.role = "admin"; Triggers lock university_verified_tier & is_suspended.',
    'Abuse & No-Show Protection: Supports instant is_suspended freeze and no_show_reported flagging triggering free 14-day replacement matching.',
    'Guided Onboarding Order: Arch Avatar -> Student vs Graduate FIRST -> Year -> Egypt University -> Governorate/Availability/GPA/Military -> Consent v1.1.',
    'Global Session Revocation on password reset or account deletion (signOut scope: global).',
  ],
};

export const DATA_RULES_LIST = {
  ar: [
    'فصل الفرص بوضوح: حقل opportunity_kind يفصل شركات التدريب/الوظائف عن الأكاديميات المدفوعة + حقل has_replacement_guarantee (14 يوم).',
    'ضغط وتوسعة التخزين ($0): ضغط الصور محلياً لـ WebP (<=150KB للصورة، <=300KB للوثائق) والصوت 48kbps + محوّل Cloudflare R2 (10GB بدون Egress) وحذف النسخ المستبدلة بعد 60 يوم.',
    'حقول الفلترة العملية للـ HR: المحافظة الفعلية + حالة التفرغ + GPA اختياري + موقف التجنيد للخريجين لتقليص مكالمات الفحص الأولى.',
    'قيد SQL لحماية المقاعد + كاش حافة 60s: CHECK (seats_total >= seats_taken) + كاش Feed لمدة 60 ثانية يخفض قراءات القاعدة +80% بالذروة.',
    'تجهيل كامل بلا أثر عند الحذف: delete-account يمسح Auth وStorage/R2 وAI والإشعارات، ويزيل أي اسم أو إيميل من audit_logs مع إبقاء TR-XXXXXX فقط.',
    'مناوبة AI وإيميلات الشركات ($0): Brevo->Resend (~400/يوم) و NVIDIA NIM->Groq/Gemini مع استمارة v1.1 لمشاركة الملفات فقط.',
  ],
  en: [
    'Explicit Category Separation: opportunity_kind separates company internships/jobs from paid academies + 14-day replacement guarantee flag.',
    'Zero-Cost Compression & R2 Hygiene: Client WebP (<=150KB/300KB) + 48kbps Voice Notes + optional Cloudflare R2 10GB ($0 egress) + auto-purge of replaced/60-day files.',
    'Practical HR Snapshot Fields: Governorate, availability status, optional GPA & graduate military status embedded cleanly inside HR emails.',
    'Seat Lock & 60s Edge Cache: CHECK (seats_total >= seats_taken) + 60s s-maxage CDN feed cache slashing peak Postgres reads 80%+.',
    'Zero-PII Anonymization: delete-account wipes Auth, Supabase/R2 Storage & AI tables and scrubs PII from audit_logs while preserving TR-XXXXXX.',
    '$0 Provider Failover & Consent v1.1: Brevo->Resend email failover (~400/d) & NVIDIA->Groq/Gemini failover; consent governs explicit file sharing only.',
  ],
};

export const THREAT_MAP_ITEMS: ThreatMapItem[] = [
  {
    id: 'T1',
    severity: 'high',
    threatAr: 'استغلال حد الإيميل المجاني (Brevo 300/يوم) بحسابات وهمية',
    threatEn: 'Brevo 300/day Quota Drain & Fake Account Spam',
    impactAr: 'توقف إرسال ملفات الطلاب للشركات الحقيقية لبقية اليوم.',
    impactEn: 'Blocks legitimate candidate dossier emails from reaching partner HR teams.',
    mitigationAr: 'تأكيد الإيميل + حد أقصى 6 تقديمات يومياً للطالب + فحص الحظر is_suspended.',
    mitigationEn: 'Email verification + max 6 applies/day/student rate limit + is_suspended gate.',
  },
  {
    id: 'T2',
    severity: 'critical',
    threatAr: 'تزوير رد شركة على دالة ingest-company-reply (Webhook Spoof)',
    threatEn: 'Forged Company Acceptance via Unverified Inbound Webhook',
    impactAr: 'قبول طالب وهمي أو التلاعب بسجل الطلبات والعمولات.',
    impactEn: 'Fraudulent applicant acceptance and corrupted commission ledgers.',
    mitigationAr: 'التحقق من توقيع Brevo HMAC + مطابقة إيميل الراسل مع contact_email + قيد UNIQUE لمنع التكرار.',
    mitigationEn: 'Brevo HMAC signature check + exact contact_email sender verification + UNIQUE 409 lock.',
  },
  {
    id: 'T3',
    severity: 'critical',
    threatAr: 'اختراق حساب الأدمن للوصول لملفات الطلاب والشركات',
    threatEn: 'Owner /admin Account Takeover',
    impactAr: 'تسريب مستندات، أو تعديل شروط وعمولات الشركات، أو إيقاف الفرص.',
    impactEn: 'Exposure of student documents and unauthorized edits to companies/commissions.',
    mitigationAr: 'إلزام 2FA (TOTP aal2) + مهلة انتهاء جلسة قصيرة + سجل audit_logs غير قابل للحذف.',
    mitigationEn: 'Mandatory TOTP 2FA (aal2) + idle timeout + immutable append-only audit_logs.',
  },
  {
    id: 'T4',
    severity: 'medium',
    threatAr: 'استنزاف مساحة التخزين المجانية (1GB) أو رفع ملفات ملغومة',
    threatEn: '1GB Free Storage Exhaustion & Spoofed File Uploads',
    impactAr: 'تعطل رفع المستندات والـ Voice Notes أو تسريب GPS عبر EXIF.',
    impactEn: 'Upload outages for new students or unintentional GPS leaks via photo EXIF.',
    mitigationAr: 'حذف النسخة القديمة عند التحديث + تنظيف 60 يوم + فحص Magic Bytes ومسح EXIF.',
    mitigationEn: 'Auto-delete replaced files + 60-day cleanup + server Magic Bytes & EXIF scrub.',
  },
  {
    id: 'T5',
    severity: 'medium',
    threatAr: 'حقن أوامر للذكاء الاصطناعي (Prompt Injection) في السيرة أو رد الشركة',
    threatEn: 'Prompt Injection inside Bio, Project Notes, or HR Email Replies',
    impactAr: 'محاولة خداع AI لرفع التقييم أو تغيير قرار الرفض.',
    impactEn: 'Manipulation of AI-1 scores, AI-2 integrity signals, or AI HR reply parsing.',
    mitigationAr: 'وسوم عزل <UNTRUSTED_INPUT> + التحقق الصارم بـ Zod + بديل حتمي آمن.',
    mitigationEn: '<UNTRUSTED_INPUT> isolation tags + strict Zod schema parsing + deterministic fallback.',
  },
  {
    id: 'T6',
    severity: 'low',
    threatAr: 'إعادة توجيه إيميل الشركة المحتوي على روابط 10 دقائق',
    threatEn: 'Company HR Forwarding Email with 10-Minute Signed Links',
    impactAr: 'فتح مستند الطالب من موظف آخر خلال نافذة الـ 10 دقائق.',
    impactEn: 'Brief third-party link access during the 600-second expiry window.',
    mitigationAr: 'إغلاق الروابط نهائياً بعد 10 دقائق (403/410) + منع المرفقات + توثيق وقت الإرسال.',
    mitigationEn: 'Hard 600s URL expiry (403/410) + zero email attachments + audit logging.',
  },
];

export const GOOGLE_PLAY_LAUNCH_STEPS: LaunchStepItem[] = [
  {
    num: '01',
    titleAr: 'إنشاء وتأمين مفتاح التوقيع (Upload Keystore)',
    titleEn: 'Generate & Back Up Release Upload Keystore',
    detailAr: 'أنشئ ملف upload-keystore.jks مرة واحدة واحفظ نسخة احتياطية مشفرة بره GitHub؛ فقده يمنع تحديث التطبيق لاحقاً على Google Play.',
    detailEn: 'Generate upload-keystore.jks once and store it securely outside GitHub; losing it blocks future Play updates.',
  },
  {
    num: '02',
    titleAr: 'بناء حزمة .aab مشفّرة (بدل APK للمتجر)',
    titleEn: 'Build Obfuscated Release App Bundle (.aab)',
    detailAr: 'شغّل: flutter build appbundle --release --obfuscate --split-debug-info=build/symbols لإنتاج حزمة Google Play آمنة وصغيرة الحجم.',
    detailEn: 'Run: flutter build appbundle --release --obfuscate --split-debug-info=build/symbols for Play Store submission.',
  },
  {
    num: '03',
    titleAr: 'إفصاح إذن الميكروفون الصريح (RECORD_AUDIO)',
    titleEn: 'In-App Prominent Disclosure for Microphone',
    detailAr: 'قبل طلب إذن الميكروفون في التطبيق، اعرض نافذة تشرح بوضوح أنه لتسجيل Voice Note تعريفي بالإنجليزية للشركات بعد التقديم فقط.',
    detailEn: 'Show a clear disclosure dialog BEFORE requesting RECORD_AUDIO explaining it is used solely for post-apply English Voice Notes.',
  },
  {
    num: '04',
    titleAr: 'استمارة Data Safety + روابط الخصوصية والحذف',
    titleEn: 'Complete Play Data Safety & Public Policy URLs',
    detailAr: 'أدخل في Google Play Console روابط /privacy و /delete-account المفتوحة للجميع، وصرّح برفع الصورة والصوت والمستندات والجامعة.',
    detailEn: 'Link public /privacy & /delete-account pages and declare Avatar, Voice Note audio, Docs & University data cleanly.',
  },
  {
    num: '05',
    titleAr: 'الاختبار المغلق ثم النشر (Closed Testing)',
    titleEn: 'Closed Testing Verification & Rollout',
    detailAr: 'لحسابات Google Play الشخصية الجديدة، مرّر اختبار الـ 12 مجرّب لمدة 14 يوم بعد اجتياز اختبارات QA الـ 26 بالكامل ثم فعّل الإنتاج.',
    detailEn: 'Pass Play Console Closed Testing (12 testers / 14 days for new personal accounts) with all 26 QA checks green, then promote to Production.',
  },
  {
    num: '06',
    titleAr: 'تفعيل Smart QR (/go) للتحميل والفتح التلقائي',
    titleEn: 'Deploy Smart QR (/go) for Android & iOS Auto-Routing',
    detailAr: 'استخدم رابط /go واحد في الكود: جهاز Android يتوجه تلقائياً لصفحة التطبيق على Google Play، وiPhone يفتح تطبيق CV (PWA) مباشرة فوراً.',
    detailEn: 'Share one /go QR code everywhere: Android devices jump straight to Google Play; iPhones launch CV (iOS PWA) immediately.',
  },
];

export function getTeamAllocations(teamSize: TeamSizeOption): TeamAllocationRow[] {
  if (teamSize === 20) {
    return ENGINEER_TRACKS.map((t) => ({
      personLabelAr: t.roleAr,
      personLabelEn: t.roleEn,
      tracks: [t.code],
      tool: t.tool,
      focusAr: t.summaryAr,
      focusEn: t.summaryEn,
    }));
  }

  if (teamSize === 14) {
    return [
      { personLabelAr: 'المهندس 1 (E1)', personLabelEn: 'Eng 1 · Architect & Merge Lead', tracks: ['E1'], tool: 'Google Antigravity', focusAr: 'الهيكل والعقود المشتركة وقيادة الدمج للكل', focusEn: 'Contracts, router & precision PR merges' },
      { personLabelAr: 'المهندس 2 (E2)', personLabelEn: 'Eng 2 · Mobile Design System', tracks: ['E2'], tool: 'Google Antigravity', focusAr: 'تطابق التصميم 100%، انترو AURA، والـ Fakes', focusEn: '100% design parity, splash, l10n & Fakes' },
      { personLabelAr: 'المهندس 3 (E3+E4)', personLabelEn: 'Eng 3 · Auth, .edu.eg, Consent & Settings', tracks: ['E3', 'E4'], tool: 'Google Antigravity', focusAr: 'الصورة، .edu.eg، حقول HR، الموافقة v1.1، الإعدادات وحذف الحساب', focusEn: 'Arch avatar, .edu.eg, HR fields, Consent v1.1 & Replay-free Settings' },
      { personLabelAr: 'المهندس 4 (E5)', personLabelEn: 'Eng 4 · Docs Vault & Portfolio UI', tracks: ['E5'], tool: 'Google Antigravity', focusAr: 'خزنة المستندات وكارنيه التوثيق والبورتفوليو AI-2', focusEn: 'Docs vault, student_id_card & AI-2 Portfolio UI' },
      { personLabelAr: 'المهندس 5 (E6+E7)', personLabelEn: 'Eng 5 · Opportunities, Voice Note & Notifs UI', tracks: ['E6', 'E7'], tool: 'Google Antigravity', focusAr: 'فصل الفرص، إفصاح الميكروفون، Voice Note، الإلغاء والإشعارات', focusEn: 'Category split feed, RECORD_AUDIO disclosure, Apply/Cancel & Notifications UI' },
      { personLabelAr: 'المهندس 6 (E8)', personLabelEn: 'Eng 6 · Postgres 15 Tables & RLS', tracks: ['E8'], tool: 'Google Antigravity', focusAr: 'الجداول الـ 15 وقيود المقاعد وFORCE RLS وتنظيف المساحة', focusEn: '15 Postgres tables, seat locks, triggers & FORCE RLS' },
      { personLabelAr: 'المهندس 7 (E9)', personLabelEn: 'Eng 7 · Upload Security, .edu.eg & Delete', tracks: ['E9'], tool: 'Google Antigravity', focusAr: 'Magic Bytes، مسح EXIF، .edu.eg OTP، وحذف PII الشامل', focusEn: 'Magic Bytes, EXIF scrub, .edu.eg OTP & zero-PII delete-account' },
      { personLabelAr: 'المهندس 8 (E10)', personLabelEn: 'Eng 8 · Atomic Apply, Voice Note & Cancel RPC', tracks: ['E10'], tool: 'Google Antigravity', focusAr: 'التقديم الذري TR، حد السبام، Voice Note والإلغاء', focusEn: 'Atomic Apply TR-XXXXXX, 6/day cap, Voice Note & Cancel RPCs' },
      { personLabelAr: 'المهندس 9 (E11+E12)', personLabelEn: 'Eng 9 · Brevo HR Emails, 1-Click & Reply Parser', tracks: ['E11', 'E12'], tool: 'Google Antigravity', focusAr: 'إيميلات Brevo SPF/DKIM، أزرار HMAC بنقرة، Daily Digest، قراءة الردود والاستبدال', focusEn: 'Brevo SPF/DKIM, 1-click HMAC buttons, Daily Digest, AI reply parser & guarantee' },
      { personLabelAr: 'المهندس 10 (E13)', personLabelEn: 'Eng 10 · AI Infra, Fit Engine & Matching', tracks: ['E13'], tool: 'Google Antigravity', focusAr: 'NVIDIA NIM وتنقية PII ومطابقة AI-1 الخفية وAI-3 للشركات', focusEn: 'Always-On NVIDIA NIM, PII scrubber, invisible AI-1 & AI-3 matching' },
      { personLabelAr: 'المهندس 11 (E14)', personLabelEn: 'Eng 11 · AI-2 Project & Portfolio Analyzer', tracks: ['E14'], tool: 'Google Antigravity', focusAr: 'محلل المشاريع التلقائي وبناء البورتفوليو ومؤشر المراجعة للإدمن', focusEn: 'Autonomous AI-2 project analyzer, Q&A & admin-only integrity' },
      { personLabelAr: 'المهندس 12 (E15+E16)', personLabelEn: 'Eng 12 · Public Web, /go QR, iOS PWA & /cv-summary', tracks: ['E15', 'E16'], tool: 'Google Antigravity', focusAr: 'الموقع العام، راوتر /go QR، تطبيق iOS PWA، وملخص الطباعة 10 دقائق', focusEn: 'Public web, Play policies, /go QR router, iOS PWA & 10m /cv-summary' },
      { personLabelAr: 'المهندس 13 (E17)', personLabelEn: 'Eng 13 · Owner 2FA Admin Console (/admin)', tracks: ['E17'], tool: 'Google Antigravity', focusAr: 'لوحة /admin (2FA)، إضافة وتعديل الشركات، اعتماد الكارنيه، وضمان الاستبدال', focusEn: '2FA /admin live company editor, ID verify, no-show guarantee & CSV' },
      { personLabelAr: 'المهندس 14 (E18+E19+E20)', personLabelEn: 'Eng 14 · Full QA Suite & Play Release DevOps', tracks: ['E18', 'E19', 'E20'], tool: 'Google Antigravity', focusAr: 'اختبارات pgTAP والـ 26 سيناريو Playwright/Flutter + .aab وCrons', focusEn: 'pgTAP security, 26-Scenario E2E/Flutter QA, Play .aab & Crons' },
    ];
  }

  if (teamSize === 12) {
    return [
      { personLabelAr: 'المهندس 1 (E1)', personLabelEn: 'Eng 1 · Architect / Integrator', tracks: ['E1'], tool: 'Google Antigravity', focusAr: 'الهيكل والعقود المشتركة وقيادة الدمج', focusEn: 'Monorepo contracts, router & branch merges' },
      { personLabelAr: 'المهندس 2 (E2)', personLabelEn: 'Eng 2 · Mobile Design System', tracks: ['E2'], tool: 'Google Antigravity', focusAr: 'تطابق التصميم 100% والانترو والترجمة والـ Fakes', focusEn: '100% design tokens, splash, l10n & Fakes' },
      { personLabelAr: 'المهندس 3 (E3+E4)', personLabelEn: 'Eng 3 · Auth, .edu.eg, Consent & Settings', tracks: ['E3', 'E4'], tool: 'Google Antigravity', focusAr: 'الصورة WebP، .edu.eg، حقول HR، تعديل الجامعة، والإعدادات وحذف الحساب', focusEn: 'WebP Avatar, .edu.eg badge, HR fields, Consent v1.1 & Replay-free Settings' },
      { personLabelAr: 'المهندس 4 (E5+E7)', personLabelEn: 'Eng 4 · Docs Vault, Portfolio & Notifs UI', tracks: ['E5', 'E7'], tool: 'Google Antigravity', focusAr: 'المستندات (WebP<=300KB)، الكارنيه، البورتفوليو AI-2، الإشعارات وحالات الشبكة', focusEn: 'Docs Vault (WebP<=300KB), ID card upload, AI-2 Portfolio & Notifications UI' },
      { personLabelAr: 'المهندس 5 (E6)', personLabelEn: 'Eng 5 · Opportunities, Voice Note & Cancel UI', tracks: ['E6'], tool: 'Google Antigravity', focusAr: 'فصل الفرص، إفصاح الميكروفون، التقديم بـ TR وVoice Note 48kbps والإلغاء', focusEn: 'Category split feed, RECORD_AUDIO disclosure, 48kbps Voice Note, Apply & Cancel' },
      { personLabelAr: 'المهندس 6 (E8+E9)', personLabelEn: 'Eng 6 · DB Schema, RLS, R2 Storage & Delete', tracks: ['E8', 'E9'], tool: 'Google Antigravity', focusAr: 'الجداول الـ 15 وRLS ومحول Cloudflare R2 10GB وMagic Bytes و.edu.eg وحذف PII', focusEn: '15-table DB, RLS, Cloudflare R2 10GB adapter, Magic Bytes/EXIF & delete-account' },
      { personLabelAr: 'المهندس 7 (E10+E11)', personLabelEn: 'Eng 7 · Apply/Cancel & Brevo+Resend Emails', tracks: ['E10', 'E11'], tool: 'Google Antigravity', focusAr: 'التقديم الذري + إيميلات Brevo/Resend Failover وأزرار القرار بنقرة وAuto Digest', focusEn: 'Atomic Apply/Cancel + Brevo->Resend Failover, 1-click HMAC & Auto Digest' },
      { personLabelAr: 'المهندس 8 (E12)', personLabelEn: 'Eng 8 · Realtime, Reply Parser & Guarantee', tracks: ['E12'], tool: 'Google Antigravity', focusAr: 'Realtime، أزرار 1-click (409)، قراءة ردود الشركات، وضمان الاستبدال', focusEn: 'Realtime, company-email-action, AI HR Reply Parser & guarantee trigger' },
      { personLabelAr: 'المهندس 9 (E13+E14)', personLabelEn: 'Eng 9 · Full Always-On Multi-LLM AI System', tracks: ['E13', 'E14'], tool: 'Google Antigravity', focusAr: 'مناوبة NIM->Groq/Gemini + PII Scrubber + AI-1 الخفي + AI-2 + AI-3 للشركات', focusEn: 'Multi-LLM NIM->Groq/Gemini Failover, PII Scrub, Always-On AI-1/AI-2/AI-3' },
      { personLabelAr: 'المهندس 10 (E15+E16)', personLabelEn: 'Eng 10 · Web, 60s Cache, /go QR & iOS PWA', tracks: ['E15', 'E16'], tool: 'Google Antigravity', focusAr: 'الموقع العام وكاش حافة 60s وراوتر /go QR وتطبيق iOS PWA و/cv-summary', focusEn: 'Public web, 60s Edge Cache, /go Smart QR, iOS PWA & 10m /cv-summary' },
      { personLabelAr: 'المهندس 11 (E17)', personLabelEn: 'Eng 11 · Owner 2FA Admin Console', tracks: ['E17'], tool: 'Google Antigravity', focusAr: 'لوحة /admin لتعديل الشركات، اعتماد الكارنيه، مقياس Brevo+Resend وR2، والعمولات', focusEn: '2FA /admin Live Company Editor, ID review, Brevo+Resend KPIs & Smart QR' },
      { personLabelAr: 'المهندس 12 (E18+E19+E20)', personLabelEn: 'Eng 12 · 26-Scenario QA, Play .aab & Crons', tracks: ['E18', 'E19', 'E20'], tool: 'Google Antigravity', focusAr: 'اختبارات pgTAP + Playwright + Flutter (26 سيناريو) وحزمة Google Play .aab و Keep-Alive', focusEn: 'pgTAP security, Playwright/Flutter 26-QA, .aab & Keep-Alive/Crons' },
    ];
  }

  if (teamSize === 10) {
    return [
      { personLabelAr: 'الشخص 1 (E1+E8)', personLabelEn: 'Eng 1 · Architect & Database/RLS Core', tracks: ['E1', 'E8'], tool: 'Google Antigravity', focusAr: 'العقود والمعمارية + قاعدة البيانات الـ 15 وRLS الصارم', focusEn: 'Architect/Integrator + 15-table Postgres DB & FORCE RLS' },
      { personLabelAr: 'الشخص 2 (E2+E3+E4)', personLabelEn: 'Eng 2 · Design, Auth, .edu.eg & Settings', tracks: ['E2', 'E3', 'E4'], tool: 'Google Antigravity', focusAr: 'التصميم 100% + الصورة WebP وتوثيق .edu.eg وحقول HR والإعدادات', focusEn: '100% Design + WebP Avatar, .edu.eg, HR fields, Consent v1.1 & Settings' },
      { personLabelAr: 'الشخص 3 (E5+E6+E7)', personLabelEn: 'Eng 3 · Docs, Opps Split, 48kbps Mic & Notifs', tracks: ['E5', 'E6', 'E7'], tool: 'Google Antigravity', focusAr: 'المستندات (WebP) والبورتفوليو + فصل الفرص والـ Voice Note 48kbps + الإشعارات', focusEn: 'Docs/Portfolio (WebP) + Split Feed/48kbps Mic Disclosure/Cancel + Notifs UI' },
      { personLabelAr: 'الشخص 4 (E9+E10)', personLabelEn: 'Eng 4 · R2 Storage, .edu.eg & Apply/Cancel', tracks: ['E9', 'E10'], tool: 'Google Antigravity', focusAr: 'محوّل R2 10GB وMagic Bytes/EXIF، .edu.eg، الحذف الشامل، والتقديم/الإلغاء وكاش 60s', focusEn: 'R2 10GB Adapter, Magic Bytes/EXIF, .edu.eg OTP, delete-account & 60s Feed Cache' },
      { personLabelAr: 'الشخص 5 (E11+E12)', personLabelEn: 'Eng 5 · Brevo+Resend, 1-Click, Reply AI & Guarantee', tracks: ['E11', 'E12'], tool: 'Google Antigravity', focusAr: 'إيميلات Brevo+Resend، أزرار 1-click، تحليل الردود، Realtime وضمان 14 يوم', focusEn: 'Brevo->Resend Failover, 1-click HMAC, Auto Digest, AI Reply Parser & Guarantee' },
      { personLabelAr: 'الشخص 6 (E13)', personLabelEn: 'Eng 6 · Multi-LLM Failover + AI-1 & AI-3', tracks: ['E13'], tool: 'Google Antigravity', focusAr: 'مناوبة NIM->Groq/Gemini وPII Scrubber ومطابقة AI-1 الخفية وAI-3 للشركات', focusEn: 'Multi-LLM NIM->Groq/Gemini Failover, Fit Engine & Verified-Tier Matching' },
      { personLabelAr: 'الشخص 7 (E14)', personLabelEn: 'Eng 7 · AI-2 Project & Portfolio Analyzer', tracks: ['E14'], tool: 'Google Antigravity', focusAr: 'محلل المشاريع التلقائي والبورتفوليو ومؤشر المراجعة للإدمن', focusEn: 'Autonomous AI-2 Project & Portfolio Analyzer' },
      { personLabelAr: 'الشخص 8 (E15+E16)', personLabelEn: 'Eng 8 · Web Public, 60s Cache, /go QR & PWA', tracks: ['E15', 'E16'], tool: 'Google Antigravity', focusAr: 'الموقع العام وكاش حافة 60s و/go QR وiOS PWA (WebP) وملخص الطباعة 10 دقائق', focusEn: 'Public Web, 60s Edge Cache, /go Smart QR, iOS PWA & 10m /cv-summary' },
      { personLabelAr: 'الشخص 9 (E17)', personLabelEn: 'Eng 9 · Owner 2FA Admin Console (/admin)', tracks: ['E17'], tool: 'Google Antigravity', focusAr: 'لوحة /admin لتعديل الشركات، التوثيق، الاستبدال، مقياس Brevo+Resend وR2، وSmart QR', focusEn: '2FA /admin Live Company Editor, ID Review, Brevo+Resend KPIs & Smart QR' },
      { personLabelAr: 'الشخص 10 (E18+E19+E20)', personLabelEn: 'Eng 10 · 26-Scenario QA + Play .aab DevOps', tracks: ['E18', 'E19', 'E20'], tool: 'Google Antigravity', focusAr: 'اختبارات الـ 26 سيناريو (pgTAP + Playwright + Flutter) وبناء .aab وCrons', focusEn: '26-Scenario Security/Scale/Play QA + Obfuscated .aab + Keep-Alive/Crons' },
    ];
  }

  if (teamSize === 8) {
    return [
      { personLabelAr: 'الشخص 1 (E1+E8+E9)', personLabelEn: 'Eng 1 · Architect, DB/RLS, R2 Storage & Delete', tracks: ['E1', 'E8', 'E9'], tool: 'Google Antigravity', focusAr: 'العقود + DB الـ 15 وRLS ومحول Cloudflare R2 10GB وMagic Bytes و.edu.eg وحذف PII', focusEn: 'Architect + 15-table DB/RLS + Cloudflare R2 10GB Storage Guard/.edu.eg/Delete' },
      { personLabelAr: 'الشخص 2 (E2+E3+E4)', personLabelEn: 'Eng 2 · Design 100%, Auth, HR Profile & Settings', tracks: ['E2', 'E3', 'E4'], tool: 'Google Antigravity', focusAr: 'نظام التصميم + الصورة WebP وتوثيق الجامعة وحقول HR والإعدادات', focusEn: '100% Design System + WebP Avatar, .edu.eg, HR Profile, Consent & Settings' },
      { personLabelAr: 'الشخص 3 (E5+E6+E7)', personLabelEn: 'Eng 3 · Docs, Opps Split, 48kbps Mic & Notifs', tracks: ['E5', 'E6', 'E7'], tool: 'Google Antigravity', focusAr: 'المستندات WebP/البورتفوليو + فصل الفرص وإفصاح الميكروفون و48kbps + الإشعارات', focusEn: 'Docs WebP/Portfolio + Split Feed/48kbps Mic/Apply/Cancel + Notifs UI' },
      { personLabelAr: 'الشخص 4 (E10+E11+E12)', personLabelEn: 'Eng 4 · Apply/Cancel, Brevo+Resend & HR Replies', tracks: ['E10', 'E11', 'E12'], tool: 'Google Antigravity', focusAr: 'التقديم/الإلغاء + إيميلات Brevo+Resend وأزرار 1-click وDigest وتحليل الردود والاستبدال', focusEn: 'Apply/Cancel + Brevo->Resend/1-Click/Digest + Reply AI & Guarantee' },
      { personLabelAr: 'الشخص 5 (E13+E14)', personLabelEn: 'Eng 5 · Complete Multi-LLM AI System', tracks: ['E13', 'E14'], tool: 'Google Antigravity', focusAr: 'منظومة AI التلقائية (NVIDIA NIM -> Groq/Gemini + AI-1 الخفي + AI-2 + AI-3)', focusEn: 'Always-On Multi-LLM Failover Infra, PII Scrubber, AI-1, AI-2 & AI-3' },
      { personLabelAr: 'الشخص 6 (E15+E16)', personLabelEn: 'Eng 6 · Web, 60s Cache, /go QR, PWA & /cv-summary', tracks: ['E15', 'E16'], tool: 'Google Antigravity', focusAr: 'الويب وكاش حافة 60s + /go Smart QR + iOS PWA + ملخص الطباعة /cv-summary', focusEn: 'Public Web, 60s Edge Cache, /go Smart QR, iOS PWA & 10m Printable /cv-summary' },
      { personLabelAr: 'الشخص 7 (E17)', personLabelEn: 'Eng 7 · Owner 2FA Admin Console (/admin)', tracks: ['E17'], tool: 'Google Antigravity', focusAr: 'لوحة /admin لتعديل الشركات واعتماد الكارنيه وضمان الاستبدال ومؤشر Brevo+Resend', focusEn: '2FA /admin Company Editor, ID Review, Guarantee & Brevo+Resend KPIs' },
      { personLabelAr: 'الشخص 8 (E18+E19+E20)', personLabelEn: 'Eng 8 · 26-Scenario QA + Play .aab + Crons', tracks: ['E18', 'E19', 'E20'], tool: 'Google Antigravity', focusAr: 'ضمان الجودة الـ 26 + pgTAP/Playwright + حزمة .aab وKeep-Alive', focusEn: '26-Scenario Security/Scale/Play QA + Free DevOps & Crons' },
    ];
  }

  return [
    { personLabelAr: 'الشخص 1 (E1+E8–E12)', personLabelEn: 'Eng 1 · Architect + Backend, R2 & Brevo+Resend', tracks: ['E1', 'E8', 'E9', 'E10', 'E11', 'E12'], tool: 'Google Antigravity', focusAr: 'العقود وكل الباك إند (DB/RLS/R2 10GB/.edu.eg/Apply/Brevo+Resend/Reply AI & Guarantee)', focusEn: 'Architect + Backend (DB, RLS, R2 10GB, Apply/Cancel, Brevo+Resend & Reply AI)' },
    { personLabelAr: 'الشخص 2 (E2–E7)', personLabelEn: 'Eng 2 · Complete 100%-Parity Compressed Flutter App', tracks: ['E2', 'E3', 'E4', 'E5', 'E6', 'E7'], tool: 'Google Antigravity', focusAr: 'تطبيق الموبايل Flutter بتطابق 100% وضغط WebP/48kbps (.edu.eg، HR، فصل الفرص، الإشعارات)', focusEn: '100%-Parity Flutter App with WebP/48kbps compression (.edu.eg, HR Fields, Split Feed, Mic, Notifs)' },
    { personLabelAr: 'الشخص 3 (E13+E14)', personLabelEn: 'Eng 3 · Full Multi-LLM Failover AI System', tracks: ['E13', 'E14'], tool: 'Google Antigravity', focusAr: 'منظومة AI التلقائية (NVIDIA->Groq/Gemini Failover + AI-1 + AI-2 + AI-3)', focusEn: 'Full Always-On Multi-LLM System (NIM->Groq/Gemini + Fit + Portfolio + Verified Matching)' },
    { personLabelAr: 'الشخص 4 (E15–E17)', personLabelEn: 'Eng 4 · Web, 60s Cache, /go QR, PWA & /admin', tracks: ['E15', 'E16', 'E17'], tool: 'Google Antigravity', focusAr: 'الموقع العام وكاش 60s و/go وiOS PWA و/cv-summary + لوحة /admin 2FA', focusEn: 'Next.js Web (60s Edge Cache, /go QR, iOS PWA, /cv-summary) + 2FA /admin Console' },
    { personLabelAr: 'الشخص 5 (E18–E20)', personLabelEn: 'Eng 5 · Full 26-Scenario QA + Play .aab + Crons', tracks: ['E18', 'E19', 'E20'], tool: 'Google Antigravity', focusAr: 'الاختبارات الـ 26 (pgTAP + Playwright + Flutter) وحزمة .aab وKeep-Alive', focusEn: 'Full 26-Scenario Security/Scale/Play QA + CI/.aab + Keep-Alive & HR Crons' },
  ];
}
