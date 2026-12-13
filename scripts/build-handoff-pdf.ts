import fs from 'node:fs';
import path from 'node:path';
import {
  COST_COMPARISON_ITEMS,
  DATA_MODEL_SPECS,
  DEFAULT_BRAND_CONFIG,
  HANDOFF_TRACKS,
  QA_CHECKS,
  REQUIRED_SOFTWARE,
  getTeamAllocations,
} from '../src/data/handoffData';
import { renderTrackPrompt } from '../src/utils/promptBuilder';

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const allocations8 = getTeamAllocations(8);

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>CV (strengthen your cv) · built with AURA — Zero-Cost Autonomous AI Handoff v4.0</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: 'Cairo', 'Plus Jakarta Sans', system-ui, sans-serif;
      color: #0F172A;
      background: #FFFFFF;
      margin: 0;
      padding: 0;
      font-size: 11px;
      line-height: 1.65;
    }
    .cover {
      border-bottom: 2px solid #0066FF;
      padding-bottom: 18px;
      margin-bottom: 22px;
    }
    .kicker {
      font-size: 10px;
      font-weight: 700;
      color: #0066FF;
      margin-bottom: 6px;
    }
    h1 {
      font-size: 22px;
      font-weight: 700;
      margin: 0 0 8px 0;
      color: #0F172A;
    }
    .subtitle {
      font-size: 12px;
      color: #475569;
      margin: 0 0 12px 0;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin-top: 12px;
    }
    .summary-box {
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      padding: 8px 10px;
      background: #F8FAFC;
    }
    .summary-box .label { font-size: 9px; color: #64748B; }
    .summary-box .val { font-size: 13px; font-weight: 700; color: #0F172A; margin-top: 2px; }
    h2 {
      font-size: 15px;
      font-weight: 700;
      color: #0F172A;
      border-bottom: 1px solid #CBD5E1;
      padding-bottom: 4px;
      margin: 22px 0 10px 0;
      page-break-after: avoid;
    }
    h3 {
      font-size: 12.5px;
      font-weight: 700;
      color: #0066FF;
      margin: 14px 0 6px 0;
      page-break-after: avoid;
    }
    p { margin: 0 0 8px 0; color: #334155; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 16px 0;
      font-size: 10px;
    }
    th, td {
      border: 1px solid #E2E8F0;
      padding: 6px 8px;
      text-align: right;
      vertical-align: top;
    }
    th {
      background: #F1F5F9;
      font-weight: 700;
      color: #0F172A;
    }
    .mono {
      font-family: 'JetBrains Mono', monospace;
      direction: ltr;
      text-align: left;
      unicode-bidi: embed;
    }
    .track-card {
      border: 1px solid #CBD5E1;
      border-radius: 8px;
      padding: 10px 12px;
      margin-bottom: 12px;
      page-break-inside: avoid;
    }
    .track-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1px solid #E2E8F0;
      padding-bottom: 5px;
      margin-bottom: 6px;
    }
    .track-meta {
      font-size: 9px;
      color: #0066FF;
      font-weight: 700;
    }
    .paths-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin: 6px 0;
      font-size: 9px;
    }
    .path-box {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      padding: 5px 8px;
    }
    .prompt-pre {
      background: #0F172A;
      color: #F8FAFC;
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.1px;
      line-height: 1.42;
      padding: 8px 10px;
      border-radius: 6px;
      white-space: pre-wrap;
      direction: ltr;
      text-align: left;
      margin: 6px 0 0 0;
    }
    .page-break { page-break-before: always; }
    .callout {
      background: #EFF6FF;
      border: 1px solid #BFDBFE;
      border-radius: 6px;
      padding: 10px 12px;
      margin: 10px 0 14px 0;
      font-size: 10.5px;
    }
    ul, ol { margin: 4px 0 8px 0; padding-inline-start: 18px; }
    li { margin-bottom: 3px; }
  </style>
</head>
<body>
  <div class="cover">
    <div class="kicker">النسخة المتطورة v4.0 · تطبيق CV من شركة AURA · صفر تكلفة · تحكم وكيل بالجهاز</div>
    <h1>تطبيق CV (strengthen your cv) · built with AURA — وثيقة التسليم والبرومبتات الوكيلة (v4.0)</h1>
    <p class="subtitle">
      CV ("strengthen your cv") under Parent Company AURA (Meta-Style Splash + Quiet Bottom Credit) — Zero-Cost Autonomous AI Handoff, Software Setup, Parallel 8-Track Split &amp; Fluid UX
    </p>
    <div class="summary-grid">
      <div class="summary-box">
        <div class="label">التكلفة أثناء البناء والتجربة</div>
        <div class="val mono">$0.00 / mo</div>
      </div>
      <div class="summary-box">
        <div class="label">العدد المثالي للفريق</div>
        <div class="val">8 أشخاص (6 إلى 10)</div>
      </div>
      <div class="summary-box">
        <div class="label">الهوية والسلوجان</div>
        <div class="val mono">CV · strengthen your cv</div>
      </div>
      <div class="summary-box">
        <div class="label">الشركة الأم (نظام ميتا)</div>
        <div class="val">AURA (التحميل + الأسفل)</div>
      </div>
    </div>
  </div>

  <div class="callout">
    <strong>كيف تعمل هذه الوثيقة (v4.0):</strong>
    كل برومبت مبني من 3 مراحل إلزامية (<strong>Phase A: استجواب المهندس</strong>، <strong>Phase B: تحكم Antigravity الآلي بالجهاز</strong>، <strong>Phase C: نقطة التحقق</strong>) مع تطبيق قواعد الهوية والأنيميشن المعتمدة: تظهر شركة <strong>AURA</strong> في شاشة التحميل الأولى وكسطر كريديت صغير بالأسفل فقط (مثل ميتا)، بينما يعمل التطبيق باسم <strong>CV</strong> وسلوجان <strong>strengthen your cv</strong> مع صفحات مخصصة للحساب والإعدادات وتغيير اللغة وحركات سلسة 60fps.
  </div>

  <h2>1. البرامج والأدوات المجانية المطلوبة على الأجهزة ($0.00)</h2>
  <table>
    <thead>
      <tr>
        <th>البرنامج / الحساب</th>
        <th>التكلفة</th>
        <th>من يحتاجه</th>
        <th>الدور على الجهاز</th>
      </tr>
    </thead>
    <tbody>
      ${REQUIRED_SOFTWARE.map(
        (s) => `
      <tr>
        <td><strong>${escapeHtml(s.name)}</strong><div class="mono" style="font-size:8.5px;color:#64748B;">${escapeHtml(s.installHint)}</div></td>
        <td class="mono">${escapeHtml(s.cost)}</td>
        <td>${escapeHtml(s.requiredForAr)}</td>
        <td>${escapeHtml(s.purposeAr)}</td>
      </tr>`
      ).join('')}
    </tbody>
  </table>

  <h2>2. البدائل المجانية 100% مقارنة بالوثيقة الأصلية</h2>
  <table>
    <thead>
      <tr>
        <th>الطبقة</th>
        <th>الأصل (مدفوع / بطاقة)</th>
        <th>البديل المجاني المعدل ($0)</th>
        <th>السبب</th>
      </tr>
    </thead>
    <tbody>
      ${COST_COMPARISON_ITEMS.map(
        (c) => `
      <tr>
        <td><strong>${escapeHtml(c.layerAr)}</strong></td>
        <td>${escapeHtml(c.originalChoice)}<br/><span style="color:#B45309;">${escapeHtml(c.originalCost)}</span></td>
        <td><strong>${escapeHtml(c.zeroCostChoice)}</strong><br/><span class="mono" style="color:#047857;">${escapeHtml(c.zeroCostPrice)}</span></td>
        <td>${escapeHtml(c.whyAr)}</td>
      </tr>`
      ).join('')}
    </tbody>
  </table>

  <h2>3. عدد الأشخاص وتقسيم المسارات المتوازي (العدد المثالي: 8 أشخاص)</h2>
  <p>يمكن تشغيل المشروع بـ <strong>6 أشخاص</strong> (بدمج T2+T3 و T7+T8)، أو <strong>8 أشخاص (الأمثل)</strong> بدون أي تداخل ملفات، أو حتى <strong>10 أشخاص</strong> عند إضافة مختص QA ومصمم هوية.</p>
  <table>
    <thead>
      <tr>
        <th>العضو</th>
        <th>المسارات</th>
        <th>الأداة</th>
        <th>المهمة</th>
      </tr>
    </thead>
    <tbody>
      ${allocations8
        .map(
          (a) => `
      <tr>
        <td><strong>${escapeHtml(a.personLabelAr)}</strong></td>
        <td class="mono">${escapeHtml(a.tracks.join(', '))}</td>
        <td>${escapeHtml(a.tool)}</td>
        <td>${escapeHtml(a.focusAr)}</td>
      </tr>`
        )
        .join('')}
    </tbody>
  </table>

  <div class="page-break"></div>

  <h2>4. هيكل البيانات (Supabase Postgres + RLS) وقواعد الأمان غير القابلة للتفاوض</h2>
  <ul>
    <li><strong>مصدر البيانات الطالب فقط:</strong> يمنع سحب درجات أو ملفات من أي مصدر غير الطالب.</li>
    <li><strong>موافقة صريحة:</strong> صندوق الموافقة غير محدد افتراضياً، والطالب يختار المستندات في كل طلب تقديم.</li>
    <li><strong>العزل الكامل عبر RLS:</strong> الطالب B لا يرى بيانات أو ملفات الطالب A، وتفاصيل الفرع والمقابلة مقفولة حتى يتم التقديم.</li>
    <li><strong>حماية الإيميلات:</strong> لا تُرفق الملفات أبداً بالإيميل؛ يرسل رابط ينتهي بعد 7 أيام يعطي روابط موقعة صالحة لـ 10 دقائق فقط.</li>
    <li><strong>تقليل البيانات:</strong> لا نجمع الرقم القومي أو عنوان السكن، وننبه الطالب لتغطية الرقم القومي داخل بيان الدرجات.</li>
  </ul>
  <table>
    <thead>
      <tr>
        <th>الجدول</th>
        <th>الحقول</th>
        <th>صلاحيات الوصول (RLS)</th>
      </tr>
    </thead>
    <tbody>
      ${DATA_MODEL_SPECS.map(
        (d) => `
      <tr>
        <td class="mono"><strong>${escapeHtml(d.collection)}</strong></td>
        <td class="mono" style="font-size:8.5px;">${escapeHtml(d.fields)}</td>
        <td>${escapeHtml(d.accessAr)}</td>
      </tr>`
      ).join('')}
    </tbody>
  </table>

  <h2>5. نظام الهوية الأم (AURA) واسم التطبيق (CV) والمظهر الليلي والمقدمة المدمجة</h2>
  <p>يُطبّق التطبيق معمارية العلامة الأم على غرار شركة ميتا بالاعتماد على الوضع الليلي افتراضياً (<span class="mono">Dark-First</span> مع زر للوضع النهاري): عند فتح التطبيق تبدأ الشاشة معتمة بالكامل بمقدمة سينمائية (~4.5 ثانية) يظهر فيها شعار <strong>AURA</strong> المتحرك مدمجاً مباشرة بدون إطار مربع أبيض (<span class="mono">mix-blend</span> ليتماهى مع الخلفية المضيئة أو الليلية) مع عبارة <span class="mono">built with AURA</span> الواضحة (~2.6 ثانية)، ثم ينتقل بـ 60fps إلى شعار تطبيق <strong>CV</strong> الكبير (<span class="mono">strengthen your cv</span>). داخل التطبيق يظهر شعار <strong>CV</strong> نظيفاً بدون تكرار في الهيدر، مع بطاقات Material 3 مرتفعة بلا حدود، أزرار بتدرج لوني، مؤشرات تصفح منزلقة، وشاشة إعدادات شاملة من 6 أقسام مع كريديت <span class="mono">built with AURA</span> الهادئ في الأسفل. جميع الإعدادات تُقرأ مركزياً من <span class="mono">shared/brand_config.json</span>.</p>

  <div class="page-break"></div>

  <h2>6. البرومبتات التنفيذية المفصلة لكل مسار (T1 إلى T9)</h2>
  <p>كل عضو ينسخ البرومبت الخاص بمساره فقط ويلصقه في أداته. يبدأ الـ AI دائماً بسؤال المهندس عن التفاصيل والمخرجات المرجوة (Phase A) قبل التحكم بالجهاز وبناء الأكواد (Phase B) ثم يعرض نقطة التحقق (Phase C).</p>

  ${HANDOFF_TRACKS.map(
    (track) => `
  <div class="track-card">
    <div class="track-header">
      <h3>${escapeHtml(track.code)}: ${escapeHtml(track.titleAr)}</h3>
      <span class="track-meta">${escapeHtml(track.phase)} · ${escapeHtml(track.tool)} · ${escapeHtml(track.roleAr)}</span>
    </div>
    <p>${escapeHtml(track.summaryAr)}</p>
    <div class="paths-row">
      <div class="path-box">
        <strong>المسارات المسموح تعديلها:</strong>
        <div class="mono" style="margin-top:3px;font-size:8.5px;">${escapeHtml(track.ownedPaths.join('  |  '))}</div>
      </div>
      <div class="path-box">
        <strong>ممنوع لمسها:</strong>
        <div class="mono" style="margin-top:3px;font-size:8.5px;">${escapeHtml(track.forbiddenPaths.join('  |  '))}</div>
      </div>
    </div>
    <div class="prompt-pre">${escapeHtml(renderTrackPrompt(track, DEFAULT_BRAND_CONFIG))}</div>
  </div>`
  ).join('')}

  <h2>7. قائمة اختبارات الجودة الـ 11 قبل التسليم التجريبي</h2>
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>الاختبار</th>
        <th>النتيجة المتوقعة</th>
      </tr>
    </thead>
    <tbody>
      ${QA_CHECKS.map(
        (q) => `
      <tr>
        <td class="mono">${q.id}</td>
        <td>${escapeHtml(q.testAr)}</td>
        <td>${escapeHtml(q.expectedAr)}</td>
      </tr>`
      ).join('')}
    </tbody>
  </table>

  <h2>8. دليل التحديثات والتعديلات الآمنة بعد النشر للناس (Post-Launch Updates)</h2>
  <table>
    <thead>
      <tr>
        <th>نوع التعديل</th>
        <th>هل يحتاج تحديث عند المستخدم؟</th>
        <th>خطوات التنفيذ الآمنة</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>إضافة شركة / فرصة / تعديل سعر أو حالة</strong></td>
        <td><strong>لا (فوري $0)</strong></td>
        <td>من لوحة المالك <span class="mono">/admin</span> فقط — يظهر عند جميع الطلاب خلال ثوانٍ بدون أي تحديث للتطبيق.</td>
      </tr>
      <tr>
        <td><strong>تعديل الموقع أو لوحة التحكم أو نسخة iPhone PWA</strong></td>
        <td>تلقائي عند فتح الموقع</td>
        <td>تعديل على فرع في Google Antigravity ثم <span class="mono">git push main</span> ليبني Cloudflare Pages / Vercel تلقائياً.</td>
      </tr>
      <tr>
        <td><strong>تعديل شاشات أو كود أندرويد (Flutter APK)</strong></td>
        <td>تحديث APK جديد مجاني</td>
        <td>رفع رقم الإصدار في <span class="mono">pubspec.yaml</span> ثم <span class="mono">flutter build apk --release</span> ورفعه على GitHub Releases.</td>
      </tr>
      <tr>
        <td><strong>تعديل قاعدة البيانات بعد وجود طلاب</strong></td>
        <td>بدون فقدان أي بيانات</td>
        <td>يُمنع تعديل <span class="mono">001/002</span>؛ يُنشأ ملف هجرة جديد <span class="mono">003_update.sql</span> ثم <span class="mono">npx supabase db push</span>.</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`;

fs.mkdirSync(path.resolve('.playwright-cli'), { recursive: true });
fs.writeFileSync(path.resolve('.playwright-cli/handoff_v4_print.html'), html, 'utf8');
console.log('Generated .playwright-cli/handoff_v4_print.html successfully.');
