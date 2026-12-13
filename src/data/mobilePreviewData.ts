export type EgyptianUniversityCategory =
  | 'public'
  | 'private'
  | 'national'
  | 'international'
  | 'institute';

export interface EgyptianUniversityOption {
  id: string;
  nameAr: string;
  nameEn: string;
  category: EgyptianUniversityCategory;
  cityAr: string;
  cityEn: string;
}

export interface AgreedCompanyRequirements {
  voiceNoteRequired: boolean;
  voiceNotePromptAr: string;
  voiceNotePromptEn: string;
  voiceNoteMaxSec: number;
  portfolioLinkRequired: boolean;
  customQuestionAr?: string;
  customQuestionEn?: string;
  targetStatus: 'all' | 'students_only' | 'graduates_only';
  minYearLabelAr?: string;
  minYearLabelEn?: string;
}

export interface SubmittedCompanyRequirementResponse {
  voiceNoteSubmitted: boolean;
  voiceNoteDurationSec?: number;
  voiceNoteFileName?: string;
  portfolioUrl?: string;
  customAnswer?: string;
  submittedAtLabel?: string;
}

export type UniversityVerificationTier =
  | 'verified_edu_email'
  | 'verified_id_card'
  | 'pending'
  | 'unverified';

export type OpportunityCategoryKind =
  | 'company_internship'
  | 'entry_job'
  | 'paid_academy';

export interface StudentRegistrationProfile {
  fullName: string;
  email: string;
  academicStatus: 'student' | 'graduate';
  academicOrGradYear: string;
  universityId: string;
  universityVerified?: UniversityVerificationTier;
  major: string;
  governorateAr?: string;
  governorateEn?: string;
  availabilityAr?: string;
  availabilityEn?: string;
  gpaOptional?: string;
  militaryStatusAr?: string;
  militaryStatusEn?: string;
  avatarUrl?: string;
}

export interface MobileSampleOpportunity {
  id: string;
  companyDisplayName: string;
  titleAr: string;
  titleEn: string;
  field: 'software' | 'design' | 'marketing' | 'data';
  fieldLabelAr: string;
  fieldLabelEn: string;
  opportunityKind?: OpportunityCategoryKind;
  hasReplacementGuarantee?: boolean;
  hrDigestMode?: 'instant' | 'daily_digest';
  areaAr: string;
  areaEn: string;
  durationWeeks: number;
  isPaidTraining: boolean;
  trainingFeeEgp: number | null;
  seatsTotal: number;
  seatsReserved: number;
  deadline: string;
  recommended: boolean; // AI-1 boolean only — student NEVER sees fit_score
  descriptionAr: string;
  descriptionEn: string;
  agreedRequirements: AgreedCompanyRequirements;
  privateDetails: {
    branchAr: string;
    branchEn: string;
    addressAr: string;
    addressEn: string;
    interviewAr: string;
    interviewEn: string;
  };
}

export interface MobileSampleDoc {
  id: string;
  type: 'transcript' | 'project' | 'certificate';
  titleAr: string;
  titleEn: string;
  meta: string;
}

export interface MobileSampleApplication {
  id: string;
  oppId: string;
  trackingCode: string;
  status:
    | 'submitted'
    | 'under_review'
    | 'interview_scheduled'
    | 'accepted'
    | 'rejected'
    | 'cancelled';
  sharedDocIds: string[];
  appliedAtLabel: string;
  aiEmailStatus?: 'dispatched' | 'replied_accepted' | 'replied_rejected' | 'replied_interview';
  companyHrReplySnippet?: string;
  requirementSubmission?: SubmittedCompanyRequirementResponse;
}

export interface MobileSampleNotification {
  id: string;
  type:
    | 'application_received'
    | 'under_review'
    | 'accepted'
    | 'rejected'
    | 'interview_scheduled'
    | 'new_recommended_opportunity';
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  companyMessageAr?: string;
  companyMessageEn?: string;
  trackingCode?: string;
  oppId?: string;
  read: boolean;
  timeLabelAr: string;
  timeLabelEn: string;
}

export interface MobileSampleProjectCard {
  id: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  skills: string[];
  followupQuestionsAr: string[];
  followupQuestionsEn: string[];
  visibleToCompanies: boolean;
}

export interface AiAdaptationLogItem {
  id: string;
  triggerAr: string;
  triggerEn: string;
  effectAr: string;
  effectEn: string;
  timestampLabel: string;
}

export const EGYPT_UNIVERSITIES: EgyptianUniversityOption[] = [
  // Public (حكومية)
  {
    id: 'cu',
    nameAr: 'جامعة القاهرة',
    nameEn: 'Cairo University',
    category: 'public',
    cityAr: 'الجيزة',
    cityEn: 'Giza',
  },
  {
    id: 'asu',
    nameAr: 'جامعة عين شمس',
    nameEn: 'Ain Shams University',
    category: 'public',
    cityAr: 'القاهرة',
    cityEn: 'Cairo',
  },
  {
    id: 'alexu',
    nameAr: 'جامعة الإسكندرية',
    nameEn: 'Alexandria University',
    category: 'public',
    cityAr: 'الإسكندرية',
    cityEn: 'Alexandria',
  },
  {
    id: 'hu',
    nameAr: 'جامعة حلوان',
    nameEn: 'Helwan University',
    category: 'public',
    cityAr: 'القاهرة',
    cityEn: 'Cairo',
  },
  {
    id: 'mans',
    nameAr: 'جامعة المنصورة',
    nameEn: 'Mansoura University',
    category: 'public',
    cityAr: 'الدقهلية',
    cityEn: 'Dakahlia',
  },
  {
    id: 'aun',
    nameAr: 'جامعة أسيوط',
    nameEn: 'Assiut University',
    category: 'public',
    cityAr: 'أسيوط',
    cityEn: 'Assiut',
  },
  {
    id: 'zu',
    nameAr: 'جامعة الزقازيق',
    nameEn: 'Zagazig University',
    category: 'public',
    cityAr: 'الشرقية',
    cityEn: 'Sharqia',
  },
  {
    id: 'tanta',
    nameAr: 'جامعة طنطا',
    nameEn: 'Tanta University',
    category: 'public',
    cityAr: 'الغربية',
    cityEn: 'Gharbia',
  },
  {
    id: 'bu',
    nameAr: 'جامعة بنها',
    nameEn: 'Benha University',
    category: 'public',
    cityAr: 'القليوبية',
    cityEn: 'Qalyubia',
  },
  {
    id: 'menofia',
    nameAr: 'جامعة المنوفية',
    nameEn: 'Menoufia University',
    category: 'public',
    cityAr: 'المنوفية',
    cityEn: 'Menoufia',
  },
  {
    id: 'suez_canal',
    nameAr: 'جامعة قناة السويس',
    nameEn: 'Suez Canal University',
    category: 'public',
    cityAr: 'الإسماعيلية',
    cityEn: 'Ismailia',
  },
  {
    id: 'fayoum',
    nameAr: 'جامعة الفيوم',
    nameEn: 'Fayoum University',
    category: 'public',
    cityAr: 'الفيوم',
    cityEn: 'Fayoum',
  },
  {
    id: 'bsu',
    nameAr: 'جامعة بني سويف',
    nameEn: 'Beni-Suef University',
    category: 'public',
    cityAr: 'بني سويف',
    cityEn: 'Beni Suef',
  },
  {
    id: 'azhar',
    nameAr: 'جامعة الأزهر',
    nameEn: 'Al-Azhar University',
    category: 'public',
    cityAr: 'القاهرة والمحافظات',
    cityEn: 'Cairo & Campuses',
  },
  // Private (خاصة)
  {
    id: 'auc',
    nameAr: 'الجامعة الأمريكية بالقاهرة (AUC)',
    nameEn: 'American University in Cairo (AUC)',
    category: 'private',
    cityAr: 'القاهرة الجديدة',
    cityEn: 'New Cairo',
  },
  {
    id: 'guc',
    nameAr: 'الجامعة الألمانية بالقاهرة (GUC)',
    nameEn: 'German University in Cairo (GUC)',
    category: 'private',
    cityAr: 'القاهرة الجديدة',
    cityEn: 'New Cairo',
  },
  {
    id: 'bue',
    nameAr: 'الجامعة البريطانية في مصر (BUE)',
    nameEn: 'British University in Egypt (BUE)',
    category: 'private',
    cityAr: 'الشروق',
    cityEn: 'El Shorouk',
  },
  {
    id: 'miu',
    nameAr: 'جامعة مصر الدولية (MIU)',
    nameEn: 'Misr International University (MIU)',
    category: 'private',
    cityAr: 'العبور',
    cityEn: 'Obour',
  },
  {
    id: 'must',
    nameAr: 'جامعة مصر للعلوم والتكنولوجيا (MUST)',
    nameEn: 'Misr University for Science & Technology (MUST)',
    category: 'private',
    cityAr: '6 أكتوبر',
    cityEn: '6th of October',
  },
  {
    id: 'msa',
    nameAr: 'جامعة أكتوبر للعلوم الحديثة والآداب (MSA)',
    nameEn: 'MSA University',
    category: 'private',
    cityAr: '6 أكتوبر',
    cityEn: '6th of October',
  },
  {
    id: 'fue',
    nameAr: 'جامعة المستقبل في مصر (FUE)',
    nameEn: 'Future University in Egypt (FUE)',
    category: 'private',
    cityAr: 'القاهرة الجديدة',
    cityEn: 'New Cairo',
  },
  {
    id: 'o6u',
    nameAr: 'جامعة 6 أكتوبر (O6U)',
    nameEn: 'October 6 University (O6U)',
    category: 'private',
    cityAr: '6 أكتوبر',
    cityEn: '6th of October',
  },
  {
    id: 'pua',
    nameAr: 'جامعة فاروس بالإسكندرية (PUA)',
    nameEn: 'Pharos University in Alexandria (PUA)',
    category: 'private',
    cityAr: 'الإسكندرية',
    cityEn: 'Alexandria',
  },
  {
    id: 'buc',
    nameAr: 'جامعة بدر بالقاهرة (BUC)',
    nameEn: 'Badr University in Cairo (BUC)',
    category: 'private',
    cityAr: 'بدر',
    cityEn: 'Badr City',
  },
  // National & Tech (أهلية وتكنولوجية)
  {
    id: 'nu',
    nameAr: 'جامعة النيل الأهلية (NU)',
    nameEn: 'Nile University (NU)',
    category: 'national',
    cityAr: 'الشيخ زايد',
    cityEn: 'Sheikh Zayed',
  },
  {
    id: 'zewail',
    nameAr: 'مدينة زويل للعلوم والتكنولوجيا',
    nameEn: 'Zewail City of Science and Technology',
    category: 'national',
    cityAr: 'حدائق أكتوبر',
    cityEn: 'October Gardens',
  },
  {
    id: 'gu',
    nameAr: 'جامعة الجلالة الأهلية (GU)',
    nameEn: 'Galala University (GU)',
    category: 'national',
    cityAr: 'السويس',
    cityEn: 'Suez',
  },
  {
    id: 'aiu',
    nameAr: 'جامعة العلمين الدولية الأهلية (AIU)',
    nameEn: 'Alamein International University (AIU)',
    category: 'national',
    cityAr: 'العلمين الجديدة',
    cityEn: 'New Alamein',
  },
  {
    id: 'ksiu',
    nameAr: 'جامعة الملك سلمان الدولية (KSIU)',
    nameEn: 'King Salman International University (KSIU)',
    category: 'national',
    cityAr: 'جنوب سيناء',
    cityEn: 'South Sinai',
  },
  {
    id: 'ejust',
    nameAr: 'الجامعة المصرية اليابانية (E-JUST)',
    nameEn: 'Egypt-Japan University (E-JUST)',
    category: 'national',
    cityAr: 'برج العرب',
    cityEn: 'New Borg El Arab',
  },
  {
    id: 'nctu',
    nameAr: 'جامعة القاهرة الجديدة التكنولوجية',
    nameEn: 'New Cairo Technological University',
    category: 'national',
    cityAr: 'القاهرة الجديدة',
    cityEn: 'New Cairo',
  },
  // International in Egypt (دولية داخل مصر)
  {
    id: 'tkh',
    nameAr: 'جامعات المعرفة الدولية (TKH - كوفنتري)',
    nameEn: 'The Knowledge Hub (Coventry Egypt)',
    category: 'international',
    cityAr: 'العاصمة الإدارية',
    cityEn: 'New Capital',
  },
  {
    id: 'gaf',
    nameAr: 'مؤسسة الجلوبال (GAF - هيرتفوردشاير)',
    nameEn: 'Global Academic Foundation (Hertfordshire Egypt)',
    category: 'international',
    cityAr: 'العاصمة الإدارية',
    cityEn: 'New Capital',
  },
  {
    id: 'eue',
    nameAr: 'الجامعات الأوروبية في مصر (EUE - لندن)',
    nameEn: 'European Universities in Egypt (EUE)',
    category: 'international',
    cityAr: 'العاصمة الإدارية',
    cityEn: 'New Capital',
  },
  {
    id: 'upei',
    nameAr: 'الجامعة الكندية في مصر (UofCanada / UPEI)',
    nameEn: 'Universities of Canada in Egypt (UPEI)',
    category: 'international',
    cityAr: 'العاصمة الإدارية',
    cityEn: 'New Capital',
  },
  {
    id: 'aastmt',
    nameAr: 'الأكاديمية العربية للعلوم والتكنولوجيا (AASTMT)',
    nameEn: 'Arab Academy for Science & Technology (AASTMT)',
    category: 'international',
    cityAr: 'الإسكندرية والقاهرة',
    cityEn: 'Alexandria & Cairo',
  },
  {
    id: 'eslsca',
    nameAr: 'جامعة إسلسكا مصر (ESLSCA)',
    nameEn: 'ESLSCA University Egypt',
    category: 'international',
    cityAr: 'أكتوبر والعاصمة',
    cityEn: 'October & New Capital',
  },
  // Accredited Institutes in Egypt
  {
    id: 'iti_hti',
    nameAr: 'المعهد العالي للتكنولوجيا (HTI) / معاهد معتمدة بمصر',
    nameEn: 'Higher Technological Institute (HTI) / Accredited Egypt Institute',
    category: 'institute',
    cityAr: 'العاشر من رمضان / مصر',
    cityEn: '10th of Ramadan / Egypt',
  },
];

export const INITIAL_STUDENT_PROFILE: StudentRegistrationProfile = {
  fullName: 'سارة محمود',
  email: 'sara.mahmoud@cu.edu.eg',
  academicStatus: 'student',
  academicOrGradYear: 'الفرقة الثالثة / Year 3',
  universityId: 'cu',
  universityVerified: 'verified_edu_email',
  major: 'هندسة الحاسبات / Computer Engineering',
  governorateAr: 'الجيزة / المعادي',
  governorateEn: 'Giza / Maadi',
  availabilityAr: 'متاحة فوراً (صيف + دوام جزئي)',
  availabilityEn: 'Immediate (Summer + Part-time)',
  gpaOptional: '3.65 / 4.0',
  militaryStatusAr: 'غير مطلوب (طالبة / أنثى)',
  militaryStatusEn: 'N/A (Student)',
};

export const INITIAL_MOBILE_OPPORTUNITIES: MobileSampleOpportunity[] = [
  {
    id: 'opp-1',
    companyDisplayName: 'NileStack Labs',
    titleAr: 'تدريب صيفي تطوير تطبيقات Flutter',
    titleEn: 'Flutter Mobile Engineering Internship',
    field: 'software',
    fieldLabelAr: 'برمجة',
    fieldLabelEn: 'Software',
    opportunityKind: 'company_internship',
    hasReplacementGuarantee: true,
    hrDigestMode: 'daily_digest',
    areaAr: 'المعادي، القاهرة',
    areaEn: 'Maadi, Cairo',
    durationWeeks: 8,
    isPaidTraining: false,
    trainingFeeEgp: null,
    seatsTotal: 15,
    seatsReserved: 11,
    deadline: '2026-07-15',
    recommended: true,
    descriptionAr:
      'بناء واجهات موبايل حقيقية مع فريق هندسي متكامل ومراجعة كود أسبوعية وتقييم عملي في نهاية التدريب.',
    descriptionEn:
      'Build production Flutter interfaces alongside senior mobile engineers with weekly code reviews and a final capstone evaluation.',
    agreedRequirements: {
      voiceNoteRequired: true,
      voiceNotePromptAr:
        'سجّل Voice Note باللغة الإنجليزية (حتى 60 ثانية) تعرّف فيه نفسك وجامعتك وأبرز مشروع Flutter بنيته.',
      voiceNotePromptEn:
        'Record a 60s English Voice Note introducing yourself, your Egyptian university, and your favorite Flutter project.',
      voiceNoteMaxSec: 60,
      portfolioLinkRequired: true,
      customQuestionAr: 'ما أداة إدارة الحالة (State Management) المفضلة لديك ولماذا؟',
      customQuestionEn: 'Which Flutter state management tool do you prefer and why?',
      targetStatus: 'all',
      minYearLabelAr: 'طلاب الفرقة 2–4 أو خريجو 2024–2026',
      minYearLabelEn: 'Students Year 2–4 or Grads 2024–2026',
    },
    privateDetails: {
      branchAr: 'مقر المعادي التكنولوجي - مبنى B',
      branchEn: 'Maadi Tech Campus - Building B',
      addressAr: '14 شارع 254، دجلة، المعادي، القاهرة',
      addressEn: '14 Street 254, Degla, Maadi, Cairo',
      interviewAr: 'المقابلات من 18 إلى 22 يوليو · 11:00 صباحاً',
      interviewEn: 'Interviews July 18–22 · 11:00 AM',
    },
  },
  {
    id: 'opp-2',
    companyDisplayName: 'Kemet Design Academy',
    titleAr: 'معسكر تصميم تجربة المستخدم UI/UX',
    titleEn: 'Product UI/UX Intensive Bootcamp',
    field: 'design',
    fieldLabelAr: 'تصميم',
    fieldLabelEn: 'Design',
    opportunityKind: 'paid_academy',
    hasReplacementGuarantee: false,
    hrDigestMode: 'instant',
    areaAr: 'سموحة، الإسكندرية',
    areaEn: 'Smouha, Alexandria',
    durationWeeks: 6,
    isPaidTraining: true,
    trainingFeeEgp: 1800,
    seatsTotal: 20,
    seatsReserved: 14,
    deadline: '2026-07-20',
    recommended: false,
    descriptionAr:
      'كورس عملي معتمد لبناء ملف أعمال متكامل على Figma. يدفع الطالب الرسوم للمركز المعتمد مباشرة وليس داخل التطبيق.',
    descriptionEn:
      'Hands-on accredited Figma portfolio workshop. Tuition is paid directly to the licensed training provider, never inside the app.',
    agreedRequirements: {
      voiceNoteRequired: false,
      voiceNotePromptAr: '',
      voiceNotePromptEn: '',
      voiceNoteMaxSec: 60,
      portfolioLinkRequired: true,
      customQuestionAr: 'أرسل رابط تصميم Figma أو Behance يعكس شغفك بالـ UI/UX.',
      customQuestionEn: 'Share a Figma or Behance link showcasing your favorite UI case study.',
      targetStatus: 'students_only',
      minYearLabelAr: 'طلاب الجامعات المصرية (الفرقة 1–4)',
      minYearLabelEn: 'Egyptian University Students (Years 1–4)',
    },
    privateDetails: {
      branchAr: 'مركز سموحة الإبداعي - الدور الثالث',
      branchEn: 'Smouha Creative Hub - 3rd Floor',
      addressAr: 'شارع فوزي معاذ، برج الصفوة، الإسكندرية',
      addressEn: 'Fawzy Moaz St, Safwa Tower, Alexandria',
      interviewAr: 'تحديد المستوى أونلاين خلال 48 ساعة من التقديم',
      interviewEn: 'Online placement check within 48h of applying',
    },
  },
  {
    id: 'opp-3',
    companyDisplayName: 'Delta Analytics',
    titleAr: 'تدريب تحليل البيانات والذكاء التجاري',
    titleEn: 'Data & BI Analyst Trainee',
    field: 'data',
    fieldLabelAr: 'بيانات',
    fieldLabelEn: 'Data',
    opportunityKind: 'company_internship',
    hasReplacementGuarantee: true,
    hrDigestMode: 'instant',
    areaAr: 'عن بُعد (مصر)',
    areaEn: 'Remote (Egypt)',
    durationWeeks: 10,
    isPaidTraining: false,
    trainingFeeEgp: null,
    seatsTotal: 10,
    seatsReserved: 7,
    deadline: '2026-07-28',
    recommended: true,
    descriptionAr:
      'تحليل بيانات حقيقية باستخدام SQL ولوحات قياس تفاعلية مع إشراف مباشر ومكافأة للمتميزين.',
    descriptionEn:
      'Analyze real operational datasets using SQL and interactive dashboards with weekly mentorship.',
    agreedRequirements: {
      voiceNoteRequired: true,
      voiceNotePromptAr:
        'سجّل مقطعاً صوتياً بالإنجليزية (45 ثانية) تشرح فيه كيف حللت مجموعة بيانات من قبل.',
      voiceNotePromptEn:
        'Record a 45s English Voice Note explaining one dataset challenge you solved.',
      voiceNoteMaxSec: 45,
      portfolioLinkRequired: false,
      customQuestionAr: 'ما الفرق العملي بين LEFT JOIN و INNER JOIN في SQL؟',
      customQuestionEn: 'Explain a practical use case where LEFT JOIN differs from INNER JOIN.',
      targetStatus: 'all',
      minYearLabelAr: 'طلاب الفرقة 3–4 وخريجو آخر سنتين',
      minYearLabelEn: 'Years 3–4 Students & Recent Graduates',
    },
    privateDetails: {
      branchAr: 'تدريب عن بُعد (مقر الدقي للاجتماع الختامي)',
      branchEn: 'Fully Remote (Dokki Hub for Demo Day)',
      addressAr: 'رابط الاجتماع يرسل بعد تأكيد القبول المبدئي',
      addressEn: 'Video onboarding room shared after shortlisting',
      interviewAr: 'مقابلة تقنية 20 دقيقة عبر Google Meet',
      interviewEn: '20-min technical screen via Google Meet',
    },
  },
];

export const INITIAL_MOBILE_DOCS: MobileSampleDoc[] = [
  {
    id: 'doc-1',
    type: 'transcript',
    titleAr: 'بيان درجات الفرقة الثالثة (بدون الرقم القومي)',
    titleEn: 'Year 3 Academic Transcript (ID Masked)',
    meta: 'PDF · 1.4 MB',
  },
  {
    id: 'doc-2',
    type: 'project',
    titleAr: 'تطبيق متجر إلكتروني — GitHub',
    titleEn: 'E-Commerce Capstone Repo — GitHub',
    meta: 'URL · github.com/student/shop',
  },
  {
    id: 'doc-3',
    type: 'certificate',
    titleAr: 'شهادة أساسيات UI/UX',
    titleEn: 'Google UX Design Certificate',
    meta: 'PNG · 820 KB',
  },
];

export const INITIAL_MOBILE_APPLICATIONS: MobileSampleApplication[] = [
  {
    id: 'app-1',
    oppId: 'opp-3',
    trackingCode: 'TR-4F7K2Q',
    status: 'under_review',
    sharedDocIds: ['doc-1', 'doc-2'],
    appliedAtLabel: 'منذ يومين',
    aiEmailStatus: 'dispatched',
    requirementSubmission: {
      voiceNoteSubmitted: true,
      voiceNoteDurationSec: 38,
      voiceNoteFileName: 'intro_sara_en.m4a',
      customAnswer: 'LEFT JOIN keeps unmatched left rows when auditing missing orders.',
      submittedAtLabel: 'منذ يومين',
    },
  },
];

export const INITIAL_MOBILE_NOTIFICATIONS: MobileSampleNotification[] = [
  {
    id: 'notif-1',
    type: 'interview_scheduled',
    titleAr: 'تمت جدولة مقابلة مع Delta Analytics',
    titleEn: 'Interview Scheduled · Delta Analytics',
    bodyAr: 'تم ترشيح طلبك TR-4F7K2Q لمقابلة تقنية مدتها 20 دقيقة.',
    bodyEn: 'Your application TR-4F7K2Q advanced to a 20-min technical interview.',
    companyMessageAr: 'أعجبنا مشروع لوحة البيانات والـ Voice Note بالإنجليزية — يسعدنا لقاؤك.',
    companyMessageEn: 'Loved your SQL dashboard & crisp English voice intro — see you soon.',
    trackingCode: 'TR-4F7K2Q',
    oppId: 'opp-3',
    read: false,
    timeLabelAr: 'منذ ساعة',
    timeLabelEn: '1h ago',
  },
  {
    id: 'notif-2',
    type: 'new_recommended_opportunity',
    titleAr: 'فرصة جديدة مُرشّحة لك',
    titleEn: 'New Opportunity Recommended for You',
    bodyAr: 'تدريب Flutter الصيفي في NileStack Labs يناسب مهاراتك وجامعتك.',
    bodyEn: 'Flutter Engineering Internship at NileStack Labs matches your profile.',
    oppId: 'opp-1',
    read: false,
    timeLabelAr: 'منذ 3 ساعات',
    timeLabelEn: '3h ago',
  },
  {
    id: 'notif-3',
    type: 'application_received',
    titleAr: 'تم استلام طلبك بنجاح',
    titleEn: 'Application Received',
    bodyAr: 'تم إرسال مستنداتك إلى Delta Analytics بكود المتابعة TR-4F7K2Q.',
    bodyEn: 'Your documents were delivered to Delta Analytics under code TR-4F7K2Q.',
    trackingCode: 'TR-4F7K2Q',
    oppId: 'opp-3',
    read: true,
    timeLabelAr: 'منذ يومين',
    timeLabelEn: '2d ago',
  },
];

export const INITIAL_MOBILE_PROJECTS: MobileSampleProjectCard[] = [
  {
    id: 'proj-1',
    titleAr: 'تطبيق متجر إلكتروني بلغة Flutter و Supabase',
    titleEn: 'Flutter + Supabase E-Commerce App',
    summaryAr:
      'تطبيق تسوق ثنائي اللغة مع سلة مشتريات وبحث فوري وإدارة مخزون على Postgres.',
    summaryEn:
      'Bilingual shopping app featuring real-time search, cart state, and Postgres inventory rules.',
    skills: ['Flutter', 'Dart', 'Supabase RLS', 'REST APIs'],
    followupQuestionsAr: [
      'كيف منعت تعديل الأسعار من جهة العميل قبل الدفع؟',
      'لماذا اخترت Riverpod لإدارة حالة السلة؟',
    ],
    followupQuestionsEn: [
      'How did you prevent client-side price tampering before checkout?',
      'Why did you choose Riverpod for cart state persistence?',
    ],
    visibleToCompanies: true,
  },
];

export const INITIAL_AI_ADAPTATION_LOGS: AiAdaptationLogItem[] = [
  {
    id: 'adapt-1',
    triggerAr: 'تحديث ملف الطالبة (جامعة القاهرة · الفرقة الثالثة) + تفاعل SQL',
    triggerEn: 'Profile signal (Cairo Univ · Year 3) + SQL project match',
    effectAr: 'رفع AI أولوية تدريب Flutter و Data تلقائياً بدون أي Update للتطبيق.',
    effectEn: 'AI silently promoted Flutter & Data seats with zero app update prompt.',
    timestampLabel: 'تلقائي · Realtime',
  },
];
