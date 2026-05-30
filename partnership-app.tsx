import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════
//  LOGO SVG — Riyadh First Health Cluster (Real Brand)
// ═══════════════════════════════════════════════════════
const RFHCLogo = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="98" fill="white" stroke="#1a6faf" strokeWidth="2"/>
    {/* Stylized flower/star petals */}
    {[0,60,120,180,240,300].map((deg,i) => {
      const rad = (deg * Math.PI) / 180;
      const cx = 100 + 42 * Math.cos(rad);
      const cy = 100 + 42 * Math.sin(rad);
      return (
        <ellipse key={i} cx={cx} cy={cy} rx="18" ry="26"
          transform={`rotate(${deg + 90}, ${cx}, ${cy})`}
          fill="#1a8cd8" opacity="0.85"/>
      );
    })}
    {/* Center circle */}
    <circle cx="100" cy="100" r="28" fill="white" stroke="#1a6faf" strokeWidth="2"/>
    {/* Map pin / location icon inside */}
    <circle cx="100" cy="94" r="10" fill="#1a8cd8"/>
    <path d="M100 104 L93 94 Q100 82 107 94 Z" fill="#1a8cd8"/>
    <circle cx="100" cy="94" r="4" fill="white"/>
    {/* Saudi map outline hint */}
    <path d="M96 90 Q100 85 104 90 Q106 94 100 100 Q94 94 96 90Z" fill="#0e5a8a" opacity="0.4"/>
  </svg>
);

// ═══════════════════════════════════════════════════════
//  FULL DATABASE — extracted from PDF (all 5 pages)
// ═══════════════════════════════════════════════════════
const INITIAL_PROJECTS = [
  // ── صفحة 1 — إجمالي 304,654,000 ──────────────────
  { id:1,  name:"مبنى الكلى بسعة 15 سرير",      hospital:"مستشفى الحريق",          partner:"سعود بن مشاري الهزاني",                  type:"إنشاء وتجهيز",   value:4000000,   year:2017, duration:"سنتين",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:2,  name:"مبنى الطوارىء",                 hospital:"مستشفى الرين",            partner:"ملهي بن سلامة بن سعيدان",                type:"إنشاء -تجهيز",   value:26000000,  year:2017, duration:"سنتين",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:3,  name:"مبنى الكلى",                    hospital:"مستشفى الرين",            partner:"ملهي بن سلامة بن سعيدان",                type:"إنشاء -تجهيز",   value:2000000,   year:2022, duration:"9أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:4,  name:"الربط الالكتروني",               hospital:"مستشفى الرين",            partner:"ملهي بن سلامة بن سعيدان",                type:"عيني",           value:1000000,   year:2023, duration:"6أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:5,  name:"عيادة الأمومة",                  hospital:"القصر مول",               partner:"شركة دار الأركان",                        type:"انتفاع",         value:2376000,   year:2023, duration:"3سنوات",  status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:6,  name:"تدريب",                          hospital:"نطاق القويعية",           partner:"ملهي بن سلامة بن سعيدان",                type:"تدريب",          value:350000,    year:2023, duration:"6أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:7,  name:"مركز الأحمدية",                  hospital:"نطاق الرياض",             partner:"مؤسسة الأمير أحمد بن عبدالعزيز الخيرية", type:"انتفاع",         value:48000000,  year:2021, duration:"10سنوات", status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:8,  name:"عيادات ومركز للكلى",             hospital:"م. القويعية",             partner:"سلمان بن جماز السحيمي",                  type:"إنشاء وتجهيز",   value:70000000,  year:2021, duration:"سنتين",   status:"قيد الإنجاز",progress:70,  region:"الرياض", notes:"" },
  { id:9,  name:"م.أسنان - كلى",                  hospital:"نطاق الرياض",             partner:"عبدالعزيز بن محمد القاسم",               type:"إنشاء وتجهيز",   value:44000000,  year:2021, duration:"انتفاع",  status:"مكتمل",      progress:100, region:"الرياض", notes:"أبرز المشاريع" },
  { id:10, name:"مركز الربوة",                    hospital:"نطاق الرياض",             partner:"شركة العثيم للاستثمار",                   type:"انتفاع 3سنوات م994", value:11928000, year:2022, duration:"انتفاع+تم التمديد", status:"مكتمل", progress:100, region:"الرياض", notes:"" },
  { id:11, name:"برج الكلى",                      hospital:"مدينة الملك سعود",        partner:"مزنة المطوع",                             type:"إنشاء 100سرير",  value:40000000,  year:2022, duration:"3سنوات",  status:"قيد الإنجاز",progress:12,  region:"الرياض", notes:"" },
  { id:12, name:"مراكز رعاية",                    hospital:"نطاق الرياض",             partner:"صندوق الوقف الصحي",                       type:"تطوير 11مركز",   value:55000000,  year:2022, duration:"سنتين",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },

  // ── صفحة 2 — إجمالي 34,627,678 ──────────────────
  { id:13, name:"تهيئة غرفة الأشعة المقطعية",    hospital:"م.الحريق",                partner:"فاعل خير",                                type:"تطوير",          value:300000,    year:2023, duration:"3أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:14, name:"أرض السليمانية",                 hospital:"م.الدلم",                 partner:"محمد عثمان الخنين",                       type:"أرض 9400م",      value:0,         year:2018, duration:"تم التقالها لملاك الصحة", status:"مكتمل", progress:100, region:"الرياض", notes:"تم التقالها" },
  { id:15, name:"مركز نجعان",                     hospital:"م.الدلم",                 partner:"المهندس عبدالعزيز الدمخ",                 type:"تبرع بتكلفة الإيجار", value:165000, year:2018, duration:"3سنوات",  status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:16, name:"تجهيزات وأعمال مدنية",           hospital:"م.الدلم",                 partner:"مؤسسة عبدالرحمن الهليل",                  type:"تطوير",          value:1000000,   year:2018, duration:"6أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:17, name:"مركز نجعان",                     hospital:"م.الدلم",                 partner:"عبدالله محمدالفملاس",                     type:"إنشاءوتجهيز",    value:3500000,   year:2021, duration:"سنتين",   status:"قيد الإنجاز",progress:75,  region:"الرياض", notes:"" },
  { id:18, name:"مبنى عيادات",                    hospital:"م.وادي الدواسر",          partner:"علي مبارك آل مسن",                        type:"إنشاء",          value:7000000,   year:2024, duration:"سنتين",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:19, name:"مبنى عيادات",                    hospital:"م.الحريق",                partner:"سمو الأميرة شيخة الهزاني",                type:"إنشاء",          value:6825678,   year:2024, duration:"سنتين",   status:"مبكرة",      progress:20,  region:"الرياض", notes:"" },
  { id:20, name:"مبنى الكلى",                     hospital:"م.وادي الدواسر",          partner:"ماجد اللويمي",                            type:"إنشاء",          value:7000000,   year:2023, duration:"3سنوات",  status:"قيد الإنجاز",progress:75,  region:"الرياض", notes:"" },
  { id:21, name:"وحدة الأورام",                   hospital:"م.الملك خالد الخرج",      partner:"خالد الغانم",                             type:"إنشاء 10أسرة",   value:2500000,   year:2021, duration:"سنة",     status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:22, name:"القيادة والتحكم",                 hospital:"م.الملك سلمان",           partner:"خالد الغانم",                             type:"تجهيز",          value:154000,    year:2021, duration:"3أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:23, name:"توسعة بنك الدم",                 hospital:"م.حوطة بني تميم",         partner:"محمد العسكر",                             type:"إنشاء",          value:90000,     year:2024, duration:"6أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:24, name:"تأثيث مناطق الانتظار",           hospital:"م.الملك خالد الخرج",      partner:"مجموعة صالح العسكر",                      type:"تجهيز",          value:147000,    year:2023, duration:"3أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:25, name:"أجهزة كلى",                      hospital:"منشآت التجمع",            partner:"جمعية كلانا",                             type:"66جهاز",         value:4950000,   year:2023, duration:"سنة",     status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:26, name:"الرعاية المتكاملة",              hospital:"منشآت التجمع",            partner:"أحسان- جمعية عناية",                      type:"توفير أجهزة للمرضى", value:1000000, year:2023, duration:"سنة",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },

  // ── صفحة 3 — إجمالي 21,491,600 ──────────────────
  { id:27, name:"أجهزة كلى (8أجهزة وكراسي)",     hospital:"م.الأفلاج",               partner:"الماجد الخيرية -رحماء",                  type:"8أجهزة وكراسي",  value:657000,    year:2023, duration:"3أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:28, name:"أجهزة كلى (8أجهزة)",            hospital:"م.الأفلاج",               partner:"الضحيان",                                 type:"8أجهزة",         value:656000,    year:2023, duration:"3أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:29, name:"تطوير كلى",                      hospital:"م.الدلم",                  partner:"عبدالرحمن الهليل الخيرية",               type:"تطوير الكلى",    value:600000,    year:2023, duration:"6أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:30, name:"الرعاية العاجلة",                hospital:"م.حوطة بني تميم",         partner:"عبداللطيف الششري",                        type:"إعادة ترميم وتأهيل", value:200000, year:2023, duration:"سنة",     status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:31, name:"توفير مستلزمات",                 hospital:"منشآت التجمع",            partner:"مؤسسة الجميع الخيرية",                    type:"مستلزمات 100حالة للعيون", value:115600, year:2023, duration:"سنة", status:"مكتمل",     progress:100, region:"الرياض", notes:"" },
  { id:32, name:"جهاز قارئ أشعة",                hospital:"م.اليمامة بالخرج",        partner:"الوقف الخيري لعائلة آل فواز وآل جمعة",    type:"توفير جهاز",     value:60000,     year:2023, duration:"3أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:33, name:"تطوير قسم الطوارىء والأطفال",   hospital:"م.الولادة والأطفال الخرج",partner:"شركة اهتمام العقارية",                    type:"تطوير",          value:290000,    year:2023, duration:"3أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:34, name:"مبنى الطوارىء والإدارة",         hospital:"م.الدلم",                  partner:"سعد بن غنيم",                             type:"إنشاء وتجهيز",   value:2700000,   year:2018, duration:"3سنوات",  status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:35, name:"رخصة الدفاع المدني",             hospital:"م.الإيمان",               partner:"محمد العسكر",                             type:"أستخراج رخصة للبرج", value:40000,  year:2022, duration:"6أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:36, name:"مبنى كلى",                       hospital:"م.الأفلاج",               partner:"إبراهيم الرشود",                          type:"إنشاني",         value:5125000,   year:2020, duration:"3سنوات",  status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:37, name:"أجهزة كلى (8أجهزة)",            hospital:"م.المزاحمية",              partner:"الضحيان الخيرية",                         type:"8أجهزة كلى",     value:456000,    year:2022, duration:"6أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:38, name:"أستحداث 32 سرير",                hospital:"م.الرعاية المديدة",        partner:"الضحيان الخيرية",                         type:"تمديدات للغازات الطبية", value:1500000, year:2022, duration:"سنة", status:"مكتمل",   progress:100, region:"الرياض", notes:"" },
  { id:39, name:"توفير عربات جولف",               hospital:"منشآت التجمع",            partner:"جمعية كفو",                               type:"6عربات جولف",    value:200000,    year:2021, duration:"3أشهر",   status:"مكتمل",      progress:100, region:"الرياض", notes:"" },
  { id:40, name:"توفير موظفين",                   hospital:"منشآت التجمع",            partner:"جمعية كفو",                               type:"29 موظفة",       value:8352000,   year:2021, duration:"6سنوات",  status:"مكتمل",      progress:100, region:"الرياض", notes:"" },

  // ── صفحة 4 — إجمالي 63,302,600 ──────────────────
  { id:41, name:"مبادرات",                        hospital:"منشآت التجمع",            partner:"جمعية مكارم",                             type:"فعاليات-ضيافة-سقيا-مبادرات وإسكان", value:17311000, year:2021, duration:"6سنوات", status:"مكتمل", progress:100, region:"الرياض", notes:"8,200,000+9,111,000" },
  { id:42, name:"مبنى الكلى",                     hospital:"م.المزاحمية",              partner:"ملهي بن سلامة بن سعيدان",                type:"إنشاء وتجهيز",   value:25000000,  year:0,    duration:"سنتين",   status:"لم يبدأ",    progress:0,   region:"الرياض", notes:"بدون تاريخ بداية" },
  { id:43, name:"مركز صحي المثاة",               hospital:"الرين",                    partner:"ملهي بن سلامة بن سعيدان",                type:"إنشاء وتجهيز",   value:5800000,   year:0,    duration:"سنتين",   status:"لم يبدأ",    progress:0,   region:"الرياض", notes:"بدون تاريخ بداية" },
  { id:44, name:"توسعة طوارئ",                    hospital:"م.وادي الدواسر",           partner:"شركة رست القابضة",                        type:"إنشائي",         value:1500000,   year:2026, duration:"سنة",     status:"لم يبدأ",    progress:0,   region:"الرياض", notes:"" },
  { id:45, name:"توفير تجهيزات طبية",             hospital:"م.وادي الدواسر",           partner:"شركة رست القابضة",                        type:"تجهيزات العيون وأجهزة أخرى", value:2200000, year:2026, duration:"6أشهر", status:"لم يبدأ",   progress:0,   region:"الرياض", notes:"" },

  // ── صفحة 5 — إجمالي 55,700,000 ──────────────────
  { id:46, name:"العيادات الخارجية",               hospital:"مدينة الملك سعود الطبية", partner:"منصة أحسان",                              type:"ترميم العيادات", value:20000000,  year:2026, duration:"9أشهر",   status:"لم يبدأ",    progress:0,   region:"الرياض", notes:"" },
  { id:47, name:"معالجة قوائم الانتظار",           hospital:"مدينة الملك سعود الطبية", partner:"رحماء -منصة أحسان",                       type:"معالجة القوائم", value:4000000,   year:2026, duration:"3أشهر",   status:"لم يبدأ",    progress:0,   region:"الرياض", notes:"" },
  { id:48, name:"العيادات الخارجية",               hospital:"م.حوطة بني تميم",         partner:"زيد بن إبراهيم الخميس",                  type:"إنشاء وتجهيز",   value:11700000,  year:2026, duration:"سنتين",   status:"لم يبدأ",    progress:0,   region:"الرياض", notes:"" },
  { id:49, name:"مركز السكر-توسعة الطوارئ-عيادات أسنان-سيارة إسعاف", hospital:"م.القويعية", partner:"شركة موشيكو عجلان واخوانه للتعدين", type:"إنشاء وتجهيز", value:20000000, year:2026, duration:"3سنوات", status:"لم يبدأ", progress:0, region:"الرياض", notes:"" },

  // ── المشاريع المتعثرة (صفحة 6) ───────────────────
  { id:50, name:"ترميم مبنى المختبر",              hospital:"م.الإيمان",               partner:"شركة القصيبي",                            type:"إعادة تأهيل",    value:2000000,   year:2022, duration:"—",        status:"متعثر",      progress:0,   region:"الرياض", notes:"متعثر من قبل الشركة" },
  { id:51, name:"توسعة مبنى الكلى",               hospital:"م.الروضة",                partner:"محمد المبارك",                            type:"توسعة",          value:8000000,   year:2024, duration:"—",        status:"متعثر",      progress:0,   region:"الرياض", notes:"متعثر لعدم التوقيع مع مكتب هندسي" },
  { id:52, name:"تشغيل مركز صحي البريدة",         hospital:"صحة المجتمع",             partner:"شركة العثيم للاستثمار",                   type:"تشغيل",          value:0,         year:2022, duration:"—",        status:"متعثر",      progress:0,   region:"الرياض", notes:"عدم التشغيل" },
  { id:53, name:"معالجة قوائم الانتظار للعمليات", hospital:"مدينة الملك سعود",        partner:"احسان-رحماء",                             type:"معالجة القوائم", value:4000000,   year:2026, duration:"—",        status:"متعثر",      progress:0,   region:"الرياض", notes:"ينتظر التوجيه للبدء" },
];

const USERS = [
  { id:1, username:"admin",   password:"admin123",   name:"مدير النظام",    role:"admin"   },
  { id:2, username:"manager", password:"manager123", name:"مدير الشراكات",  role:"manager" },
  { id:3, username:"viewer",  password:"viewer123",  name:"مستعرض",         role:"viewer"  },
];

// ═══════════════════════════════════════════════
//  UTILS
// ═══════════════════════════════════════════════
const fmt = (v) => v > 0 ? new Intl.NumberFormat("ar-SA",{maximumFractionDigits:0}).format(v)+" ريال" : "—";
const fmtM = (v) => v >= 1000000 ? (v/1000000).toFixed(1)+"M" : v > 0 ? (v/1000).toFixed(0)+"K" : "—";
const statusColor = (s) => ({
  "مكتمل":"#10b981","قيد الإنجاز":"#f59e0b","متعثر":"#ef4444",
  "لم يبدأ":"#6b7280","مبكرة":"#3b82f6"
}[s]||"#6b7280");
const typeIcon = (t) => ({
  "إنشاء وتجهيز":"🏗️","إنشاءوتجهيز":"🏗️","إنشاء -تجهيز":"🏗️","إنشاء":"🏗️",
  "انتفاع":"🤝","تطوير":"⚙️","تدريب":"🎓","تجهيز":"📦","تشغيل":"▶️"
}[t]||"📋");

// ═══════════════════════════════════════════════
//  CSS
// ═══════════════════════════════════════════════
const css = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --bg:#0b0f19;--s1:#141929;--s2:#1c2236;--s3:#242b42;
    --border:#2a3150;--text:#e8edf5;--muted:#7a86a0;
    --accent:#1a8cd8;--accent2:#06b6d4;--glow:rgba(26,140,216,0.18);
    --ok:#10b981;--warn:#f59e0b;--err:#ef4444;--idle:#6b7280;--early:#3b82f6;
  }
  html,body,#root{font-family:'IBM Plex Sans Arabic',sans-serif;direction:rtl;background:var(--bg);color:var(--text);min-height:100vh;}

  /* ── LOGIN ── */
  .login-bg{min-height:100vh;display:flex;align-items:center;justify-content:center;
    background:radial-gradient(ellipse at 25% 40%,#0d2a4a 0%,transparent 55%),
               radial-gradient(ellipse at 80% 70%,#0a1f3d 0%,transparent 50%),var(--bg);}
  .login-card{background:var(--s1);border:1px solid var(--border);border-radius:20px;padding:44px 40px;width:440px;
    box-shadow:0 0 60px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.05);}
  .login-logo{text-align:center;margin-bottom:32px;}
  .login-logo h1{font-size:20px;font-weight:700;line-height:1.4;margin-top:12px;}
  .login-logo p{font-size:12px;color:var(--muted);margin-top:3px;}
  .login-logo .tagline{font-size:11px;color:var(--accent);opacity:.8;margin-top:2px;}
  .hint-box{background:var(--s2);border:1px solid var(--border);border-radius:10px;padding:14px;font-size:12px;color:var(--muted);margin-top:18px;}
  .hint-box b{color:var(--text);display:block;margin-bottom:6px;}

  /* ── FORMS ── */
  .fg{margin-bottom:16px;}
  .fg label{display:block;font-size:12px;color:var(--muted);margin-bottom:5px;font-weight:600;letter-spacing:.3px;}
  .fg input,.fg select,.fg textarea{
    width:100%;padding:11px 14px;background:var(--s2);border:1px solid var(--border);
    border-radius:10px;color:var(--text);font-size:14px;font-family:inherit;outline:none;transition:border-color .2s;direction:rtl;}
  .fg input:focus,.fg select:focus,.fg textarea:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--glow);}
  .frow{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  .frow .fg{margin-bottom:0;}
  .ffull{grid-column:1/-1;}

  /* ── BUTTONS ── */
  .btn{display:inline-flex;align-items:center;gap:7px;padding:10px 18px;border-radius:10px;
    font-size:13px;font-weight:600;cursor:pointer;border:none;transition:all .18s;font-family:inherit;}
  .btn:disabled{opacity:.45;cursor:not-allowed;}
  .btn-primary{background:var(--accent);color:#fff;}
  .btn-primary:hover:not(:disabled){background:#1679bf;transform:translateY(-1px);box-shadow:0 4px 16px rgba(26,140,216,.35);}
  .btn-ok{background:var(--ok);color:#fff;}
  .btn-ok:hover:not(:disabled){background:#059669;}
  .btn-err{background:var(--err);color:#fff;}
  .btn-err:hover:not(:disabled){background:#dc2626;}
  .btn-ghost{background:var(--s2);color:var(--text);border:1px solid var(--border);}
  .btn-ghost:hover:not(:disabled){background:var(--s3);}
  .btn-full{width:100%;justify-content:center;}
  .btn-xs{padding:5px 10px;font-size:12px;border-radius:7px;}
  .btn-sm{padding:7px 13px;font-size:12px;}

  /* ── LAYOUT ── */
  .app{display:flex;min-height:100vh;}
  .sidebar{width:256px;background:var(--s1);border-left:1px solid var(--border);
    display:flex;flex-direction:column;position:fixed;height:100vh;right:0;top:0;z-index:100;
    box-shadow:4px 0 24px rgba(0,0,0,.3);}
  .sb-head{padding:18px 16px;border-bottom:1px solid var(--border);}
  .sb-brand{display:flex;align-items:center;gap:10px;}
  .sb-brand-text{font-size:13px;font-weight:700;line-height:1.3;}
  .sb-brand-sub{font-size:10px;color:var(--muted);font-weight:400;}
  .sb-brand-powered{font-size:9px;color:var(--accent);opacity:.7;margin-top:1px;}
  .sb-nav{flex:1;padding:10px 8px;overflow-y:auto;}
  .nav-section{font-size:10px;color:var(--muted);font-weight:700;letter-spacing:.8px;padding:14px 10px 6px;text-transform:uppercase;}
  .nav-item{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:9px;
    cursor:pointer;transition:all .15s;color:var(--muted);font-size:13px;margin-bottom:1px;}
  .nav-item:hover{background:var(--s2);color:var(--text);}
  .nav-item.active{background:rgba(26,140,216,.18);color:var(--accent);font-weight:600;}
  .nav-item .ni{font-size:17px;width:22px;text-align:center;flex-shrink:0;}
  .sb-foot{padding:14px 12px;border-top:1px solid var(--border);}
  .u-badge{display:flex;align-items:center;gap:10px;margin-bottom:10px;}
  .u-av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--accent2));
    display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;flex-shrink:0;}
  .u-name{font-size:13px;font-weight:600;}
  .u-role{font-size:11px;color:var(--muted);}

  .main{margin-right:256px;flex:1;padding:26px;}
  .ph{margin-bottom:24px;}
  .ph h2{font-size:24px;font-weight:700;}
  .ph p{color:var(--muted);font-size:13px;margin-top:3px;}

  /* ── STATS ── */
  .sgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:24px;}
  .sc{background:var(--s1);border:1px solid var(--border);border-radius:14px;padding:18px;
    position:relative;overflow:hidden;transition:transform .2s;}
  .sc:hover{transform:translateY(-2px);}
  .sc::before{content:'';position:absolute;top:0;right:0;width:3px;height:100%;background:var(--cc,var(--accent));}
  .sc::after{content:'';position:absolute;top:0;right:0;width:60px;height:100%;
    background:linear-gradient(to left,rgba(255,255,255,.02),transparent);pointer-events:none;}
  .sc-label{font-size:11px;color:var(--muted);margin-bottom:7px;font-weight:600;letter-spacing:.3px;}
  .sc-val{font-size:26px;font-weight:700;line-height:1;}
  .sc-sub{font-size:11px;color:var(--muted);margin-top:5px;}

  /* ── CARD ── */
  .card{background:var(--s1);border:1px solid var(--border);border-radius:14px;}
  .ch{padding:16px 18px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;}
  .ct{font-size:15px;font-weight:600;}
  .cb{padding:18px;}

  /* ── TABLE ── */
  .tw{overflow-x:auto;}
  table{width:100%;border-collapse:collapse;}
  th{padding:10px 13px;text-align:right;font-size:11px;color:var(--muted);font-weight:700;
    border-bottom:1px solid var(--border);white-space:nowrap;letter-spacing:.3px;text-transform:uppercase;}
  td{padding:12px 13px;font-size:13px;border-bottom:1px solid rgba(255,255,255,.03);vertical-align:middle;}
  tr:last-child td{border-bottom:none;}
  tr:hover td{background:rgba(26,140,216,.04);}

  /* ── BADGES / PROGRESS ── */
  .badge{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:700;white-space:nowrap;}
  .pb{height:5px;background:var(--s3);border-radius:3px;overflow:hidden;min-width:70px;}
  .pf{height:100%;border-radius:3px;transition:width .5s ease;}

  /* ── FILTERS ── */
  .fbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:18px;}
  .si{flex:1;min-width:180px;padding:9px 13px;background:var(--s1);border:1px solid var(--border);
    border-radius:10px;color:var(--text);font-size:13px;font-family:inherit;outline:none;}
  .si:focus{border-color:var(--accent);}
  .fs{padding:9px 13px;background:var(--s1);border:1px solid var(--border);border-radius:10px;
    color:var(--text);font-size:12px;font-family:inherit;outline:none;cursor:pointer;}
  .fs:focus{border-color:var(--accent);}

  /* ── MODAL ── */
  .mo{position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:1000;
    display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px);}
  .md{background:var(--s1);border:1px solid var(--border);border-radius:16px;
    width:100%;max-width:660px;max-height:90vh;overflow-y:auto;
    box-shadow:0 40px 80px rgba(0,0,0,.7);}
  .mh{padding:18px 22px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;}
  .mb{padding:22px;}
  .mf{padding:14px 22px;border-bottom:none;border-top:1px solid var(--border);display:flex;gap:10px;justify-content:flex-end;}
  .xbtn{background:none;border:none;color:var(--muted);font-size:22px;cursor:pointer;line-height:1;transition:color .15s;}
  .xbtn:hover{color:var(--text);}

  /* ── ALERTS ── */
  .alert{padding:11px 14px;border-radius:9px;font-size:13px;margin-bottom:14px;}
  .a-err{background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);color:#fca5a5;}
  .a-ok{background:rgba(16,185,129,.1);border:1px solid rgba(16,185,129,.3);color:#6ee7b7;}

  /* ── TOAST ── */
  .toast{position:fixed;top:22px;left:50%;transform:translateX(-50%);z-index:9999;
    background:var(--s1);border:1px solid var(--border);border-radius:10px;padding:12px 20px;
    font-size:13px;font-weight:600;box-shadow:0 8px 32px rgba(0,0,0,.5);
    animation:toastIn .25s ease;}
  @keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(-12px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}

  /* ── AI ── */
  .ai-wrap{background:linear-gradient(135deg,rgba(26,140,216,.08),rgba(6,182,212,.04));
    border:1px solid rgba(26,140,216,.25);border-radius:14px;padding:20px;}
  .ai-msgs{max-height:320px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;margin-bottom:14px;padding-left:4px;}
  .ai-msgs::-webkit-scrollbar{width:4px;}
  .ai-msgs::-webkit-scrollbar-track{background:transparent;}
  .ai-msgs::-webkit-scrollbar-thumb{background:var(--s3);border-radius:4px;}
  .ai-m{padding:11px 14px;border-radius:12px;font-size:14px;line-height:1.65;max-width:88%;}
  .ai-m.user{background:var(--s3);align-self:flex-start;}
  .ai-m.assistant{background:rgba(26,140,216,.14);border:1px solid rgba(26,140,216,.2);align-self:flex-end;}
  .ai-row{display:flex;gap:9px;}
  .ai-inp{flex:1;padding:10px 13px;background:var(--s2);border:1px solid var(--border);
    border-radius:10px;color:var(--text);font-size:14px;font-family:inherit;outline:none;}
  .ai-inp:focus{border-color:var(--accent);}
  .suggestions{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px;}

  /* ── CHARTS ── */
  .bar-wrap{display:flex;align-items:flex-end;gap:7px;height:140px;}
  .bi{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;}
  .bar{width:100%;border-radius:4px 4px 0 0;transition:height .5s ease;min-height:3px;}
  .bl{font-size:10px;color:var(--muted);text-align:center;}
  .bv{font-size:11px;color:var(--text);font-weight:600;}
  .donut-wrap{display:flex;align-items:center;gap:20px;}
  .dl{display:flex;flex-direction:column;gap:8px;}
  .dli{display:flex;align-items:center;gap:8px;font-size:12px;}
  .dd{width:9px;height:9px;border-radius:50%;flex-shrink:0;}

  /* ── EMPTY / RESPONSIVE ── */
  .empty{text-align:center;padding:44px 20px;color:var(--muted);}
  .empty .ei{font-size:44px;display:block;margin-bottom:10px;}

  @media(max-width:900px){
    .sgrid{grid-template-columns:repeat(2,1fr);}
    .sidebar{width:220px;} .main{margin-right:220px;padding:18px;}
    .frow{grid-template-columns:1fr;}
  }
  @media(max-width:600px){
    .sidebar{display:none;} .main{margin-right:0;padding:14px;}
    .sgrid{grid-template-columns:1fr 1fr;}
  }
`;

// ─────────────────────────────────────────
//  LOGIN
// ─────────────────────────────────────────
function Login({ onLogin }) {
  const [f, setF] = useState({ u:"", p:"" });
  const [err, setErr] = useState(""); const [ld, setLd] = useState(false);
  const go = () => {
    setLd(true); setErr("");
    setTimeout(() => {
      const u = USERS.find(x => x.username===f.u && x.password===f.p);
      u ? onLogin(u) : setErr("اسم المستخدم أو كلمة المرور غير صحيحة");
      setLd(false);
    }, 500);
  };
  return (
    <div className="login-bg">
      <div className="login-card">
        <div className="login-logo">
          <RFHCLogo size={72}/>
          <h1>نظام إدارة مشاريع<br/>الشراكة المجتمعية</h1>
          <p>تجمع الرياض الصحي الأول</p>
          <p className="tagline">Empowered by Health Holding co.</p>
        </div>
        {err && <div className="alert a-err">⚠️ {err}</div>}
        <div className="fg"><label>اسم المستخدم</label>
          <input value={f.u} onChange={e=>setF(x=>({...x,u:e.target.value}))} placeholder="أدخل اسم المستخدم" onKeyDown={e=>e.key==='Enter'&&go()}/>
        </div>
        <div className="fg"><label>كلمة المرور</label>
          <input type="password" value={f.p} onChange={e=>setF(x=>({...x,p:e.target.value}))} placeholder="••••••••" onKeyDown={e=>e.key==='Enter'&&go()}/>
        </div>
        <button className="btn btn-primary btn-full" onClick={go} disabled={ld||!f.u||!f.p}>
          {ld?"⏳ جاري التحقق...":"🔐 تسجيل الدخول"}
        </button>
        <div className="hint-box">
          <b>بيانات تجريبية للدخول:</b>
          <div>👑 admin / admin123 — كامل الصلاحيات</div>
          <div>📋 manager / manager123 — إضافة وتعديل</div>
          <div>👁️ viewer / viewer123 — استعراض فقط</div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
//  DASHBOARD
// ─────────────────────────────────────────
function Dashboard({ projects }) {
  const total  = projects.length;
  const comp   = projects.filter(p=>p.status==="مكتمل").length;
  const prog   = projects.filter(p=>p.status==="قيد الإنجاز").length;
  const stuck  = projects.filter(p=>p.status==="متعثر").length;
  const notS   = projects.filter(p=>p.status==="لم يبدأ").length;
  const early  = projects.filter(p=>p.status==="مبكرة").length;
  const totVal = projects.reduce((s,p)=>s+p.value,0);

  const byYear = {};
  projects.filter(p=>p.year>0).forEach(p=>{ byYear[p.year]=(byYear[p.year]||0)+p.value; });
  const years = Object.keys(byYear).sort();
  const maxV = Math.max(...Object.values(byYear),1);

  const statuses = [
    {l:"مكتمل",  n:comp,  c:"#10b981"},
    {l:"قيد الإنجاز",n:prog, c:"#f59e0b"},
    {l:"متعثر",  n:stuck, c:"#ef4444"},
    {l:"لم يبدأ",n:notS,  c:"#6b7280"},
    {l:"مبكرة",  n:early, c:"#3b82f6"},
  ].filter(x=>x.n>0);

  const top5 = [...projects].filter(p=>p.value>0).sort((a,b)=>b.value-a.value).slice(0,5);

  return <div>
    <div className="ph"><h2>📊 لوحة التحكم</h2><p>نظرة شاملة — تجمع الرياض الصحي الأول | Riyadh First Health Cluster</p></div>

    <div className="sgrid">
      {[
        {l:"إجمالي المشاريع",          v:total,                  sub:`منذ 2017`, c:"#1a8cd8"},
        {l:"إجمالي قيمة الشراكات",     v:fmtM(totVal)+" ريال",   sub:"استثمار مجتمعي", c:"#10b981"},
        {l:"نسبة الإنجاز",              v:Math.round(comp/total*100)+"%", sub:`${comp} مشروع مكتمل`, c:"#06b6d4"},
        {l:"مشاريع تحتاج تدخلاً",      v:stuck,                  sub:"متعثرة", c:"#ef4444"},
      ].map((s,i)=>(
        <div key={i} className="sc" style={{"--cc":s.c}}>
          <div className="sc-label">{s.l}</div>
          <div className="sc-val" style={{color:s.c}}>{s.v}</div>
          <div className="sc-sub">{s.sub}</div>
        </div>
      ))}
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:18}}>
      <div className="card">
        <div className="ch"><span className="ct">توزيع المشاريع حسب الحالة</span></div>
        <div className="cb">
          <div className="donut-wrap">
            <svg width="110" height="110" viewBox="0 0 110 110">
              {(()=>{ let off=-90,cx=55,cy=55,r=40;
                return statuses.map((s,i)=>{
                  const a=(s.n/total)*360, sr=(off*Math.PI)/180, er=((off+a)*Math.PI)/180;
                  const x1=cx+r*Math.cos(sr),y1=cy+r*Math.sin(sr),x2=cx+r*Math.cos(er),y2=cy+r*Math.sin(er);
                  const d=`M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${a>180?1:0},1 ${x2},${y2} Z`;
                  off+=a;
                  return <path key={i} d={d} fill={s.c} opacity=".85"/>;
                });
              })()}
              <circle cx="55" cy="55" r="24" fill="var(--s1)"/>
              <text x="55" y="59" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">{total}</text>
            </svg>
            <div className="dl">
              {statuses.map((s,i)=>(
                <div key={i} className="dli">
                  <div className="dd" style={{background:s.c}}/>
                  <span>{s.l}</span>
                  <span style={{marginRight:"auto",fontWeight:700,paddingRight:8}}>{s.n}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="ch"><span className="ct">قيمة الشراكات سنوياً (مليون ريال)</span></div>
        <div className="cb">
          <div className="bar-wrap">
            {years.map(y=>(
              <div key={y} className="bi">
                <span className="bv">{Math.round(byYear[y]/1e6)}</span>
                <div className="bar" style={{height:`${(byYear[y]/maxV)*115}px`,background:"linear-gradient(to top,var(--accent),var(--accent2))"}}/>
                <span className="bl">{y}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    <div className="card">
      <div className="ch"><span className="ct">🏆 أكبر 5 مشاريع قيمةً</span></div>
      <div className="tw">
        <table>
          <thead><tr><th>المشروع</th><th>المستشفى</th><th>الشريك</th><th>القيمة</th><th>الحالة</th><th>الإنجاز</th></tr></thead>
          <tbody>{top5.map(p=>(
            <tr key={p.id}>
              <td><b>{typeIcon(p.type)} {p.name}</b></td>
              <td style={{color:"var(--muted)"}}>{p.hospital}</td>
              <td style={{color:"var(--muted)",fontSize:12}}>{p.partner}</td>
              <td style={{fontWeight:700,color:"var(--accent2)",whiteSpace:"nowrap"}}>{fmt(p.value)}</td>
              <td><span className="badge" style={{background:`${statusColor(p.status)}22`,color:statusColor(p.status)}}>{p.status}</span></td>
              <td><div className="pb"><div className="pf" style={{width:`${p.progress}%`,background:statusColor(p.status)}}/></div><span style={{fontSize:10,color:"var(--muted)"}}>{p.progress}%</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  </div>;
}

// ─────────────────────────────────────────
//  PROJECT FORM MODAL
// ─────────────────────────────────────────
function ProjModal({ project, onSave, onClose }) {
  const isEdit = !!project?.id;
  const [f, setF] = useState(project || {
    name:"",hospital:"",partner:"",type:"إنشاء وتجهيز",value:0,
    year:new Date().getFullYear(),duration:"",status:"لم يبدأ",progress:0,region:"الرياض",notes:""
  });
  const set = (k,v) => setF(x=>({...x,[k]:v}));
  const valid = f.name.trim() && f.hospital.trim() && f.partner.trim();

  return (
    <div className="mo" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="md">
        <div className="mh">
          <h3 style={{fontSize:16,fontWeight:700}}>{isEdit?"✏️ تعديل المشروع":"➕ إضافة مشروع جديد"}</h3>
          <button className="xbtn" onClick={onClose}>×</button>
        </div>
        <div className="mb">
          <div className="frow">
            <div className="fg ffull"><label>اسم المشروع *</label>
              <input value={f.name} onChange={e=>set("name",e.target.value)} placeholder="مثال: مبنى الكلى بسعة 20 سرير"/>
            </div>
            <div className="fg"><label>المستشفى / الموقع *</label>
              <input value={f.hospital} onChange={e=>set("hospital",e.target.value)} placeholder="مستشفى الحريق"/>
            </div>
            <div className="fg"><label>الشريك *</label>
              <input value={f.partner} onChange={e=>set("partner",e.target.value)} placeholder="اسم الشريك أو الجهة"/>
            </div>
            <div className="fg"><label>نوع الشراكة</label>
              <select value={f.type} onChange={e=>set("type",e.target.value)}>
                {["إنشاء وتجهيز","تطوير","انتفاع","تدريب","تجهيز","تشغيل","عيني"].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="fg"><label>القيمة التقديرية (ريال)</label>
              <input type="number" value={f.value} onChange={e=>set("value",Number(e.target.value))} min="0"/>
            </div>
            <div className="fg"><label>سنة البداية</label>
              <input type="number" value={f.year} onChange={e=>set("year",Number(e.target.value))} min="2000" max="2030"/>
            </div>
            <div className="fg"><label>مدة العقد</label>
              <input value={f.duration} onChange={e=>set("duration",e.target.value)} placeholder="مثال: سنتين، 3أشهر"/>
            </div>
            <div className="fg"><label>حالة المشروع</label>
              <select value={f.status} onChange={e=>set("status",e.target.value)}>
                {["مكتمل","قيد الإنجاز","مبكرة","متعثر","لم يبدأ"].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="fg ffull"><label>نسبة الإنجاز: {f.progress}%</label>
              <input type="range" min="0" max="100" value={f.progress} onChange={e=>set("progress",Number(e.target.value))} style={{width:"100%",accentColor:"var(--accent)",height:20}}/>
            </div>
            <div className="fg ffull"><label>ملاحظات</label>
              <textarea value={f.notes} onChange={e=>set("notes",e.target.value)} rows={2} placeholder="أي ملاحظات إضافية..."/>
            </div>
          </div>
        </div>
        <div className="mf">
          <button className="btn btn-ghost" onClick={onClose}>إلغاء</button>
          <button className="btn btn-primary" onClick={()=>onSave(f)} disabled={!valid}>
            {isEdit?"💾 حفظ التعديلات":"✅ إضافة المشروع"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
//  PROJECTS PAGE
// ─────────────────────────────────────────
function Projects({ projects, onAdd, onEdit, onDelete, role }) {
  const [q, setQ] = useState(""); const [fSt, setFSt] = useState("الكل");
  const [fTy, setFTy] = useState("الكل"); const [fYr, setFYr] = useState("الكل");
  const [modal, setModal] = useState(null); const [delC, setDelC] = useState(null);
  const [toast, setToast] = useState("");
  const pop = (msg) => { setToast(msg); setTimeout(()=>setToast(""),3000); };

  const list = projects.filter(p=>{
    const s = q.toLowerCase();
    return (!q || p.name.includes(s)||p.hospital.includes(s)||p.partner.includes(s))
      && (fSt==="الكل"||p.status===fSt)
      && (fTy==="الكل"||p.type.startsWith(fTy))
      && (fYr==="الكل"||p.year===Number(fYr));
  });

  const years = [...new Set(projects.map(p=>p.year).filter(y=>y>0))].sort();
  const pages = Math.ceil(list.length/25); const [pg, setPg] = useState(0);
  const visible = list.slice(pg*25,(pg+1)*25);

  return <div>
    {toast && <div className="toast">{toast}</div>}
    <div className="ph" style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
      <div><h2>📋 المشاريع</h2><p>{list.length} من {projects.length} مشروع</p></div>
      {role!=="viewer"&&<button className="btn btn-primary" onClick={()=>setModal({mode:"add"})}>➕ إضافة مشروع</button>}
    </div>

    <div className="fbar">
      <input className="si" placeholder="🔍 بحث في الاسم، المستشفى، الشريك..." value={q} onChange={e=>{setQ(e.target.value);setPg(0);}}/>
      <select className="fs" value={fSt} onChange={e=>{setFSt(e.target.value);setPg(0);}}>
        {["الكل","مكتمل","قيد الإنجاز","مبكرة","متعثر","لم يبدأ"].map(o=><option key={o}>{o}</option>)}
      </select>
      <select className="fs" value={fTy} onChange={e=>{setFTy(e.target.value);setPg(0);}}>
        {["الكل","إنشاء","تطوير","انتفاع","تدريب","تجهيز","تشغيل"].map(o=><option key={o}>{o}</option>)}
      </select>
      <select className="fs" value={fYr} onChange={e=>{setFYr(e.target.value);setPg(0);}}>
        {["الكل",...years.map(String)].map(o=><option key={o}>{o}</option>)}
      </select>
    </div>

    <div className="card">
      <div className="tw">
        {visible.length===0
          ? <div className="empty"><span className="ei">🔍</span>لا توجد نتائج</div>
          : <table>
              <thead><tr>
                <th>#</th><th>المشروع</th><th>المستشفى</th><th>الشريك</th>
                <th>النوع</th><th>القيمة</th><th>السنة</th><th>المدة</th>
                <th>الحالة</th><th>الإنجاز</th>
                {role!=="viewer"&&<th>إجراءات</th>}
              </tr></thead>
              <tbody>{visible.map((p,i)=>(
                <tr key={p.id}>
                  <td style={{color:"var(--muted)",fontSize:11}}>{pg*25+i+1}</td>
                  <td>
                    <div style={{fontWeight:600,fontSize:13}}>{typeIcon(p.type)} {p.name}</div>
                    {p.notes&&<div style={{fontSize:11,color:"var(--muted)",marginTop:2}}>{p.notes}</div>}
                  </td>
                  <td style={{color:"var(--muted)",fontSize:12}}>{p.hospital}</td>
                  <td style={{color:"var(--muted)",fontSize:12,maxWidth:160}}>{p.partner}</td>
                  <td><span className="badge" style={{background:"var(--s3)",color:"var(--text)",fontSize:10}}>{p.type}</span></td>
                  <td style={{fontWeight:700,color:"var(--accent2)",fontSize:12,whiteSpace:"nowrap"}}>{fmt(p.value)}</td>
                  <td style={{color:"var(--muted)",fontSize:12}}>{p.year>0?p.year:"—"}</td>
                  <td style={{color:"var(--muted)",fontSize:11}}>{p.duration||"—"}</td>
                  <td><span className="badge" style={{background:`${statusColor(p.status)}22`,color:statusColor(p.status)}}>{p.status}</span></td>
                  <td>
                    <div className="pb"><div className="pf" style={{width:`${p.progress}%`,background:statusColor(p.status)}}/></div>
                    <span style={{fontSize:10,color:"var(--muted)"}}>{p.progress}%</span>
                  </td>
                  {role!=="viewer"&&<td>
                    <div style={{display:"flex",gap:5}}>
                      <button className="btn btn-ghost btn-xs" onClick={()=>setModal({mode:"edit",project:{...p}})}>✏️</button>
                      {role==="admin"&&<button className="btn btn-err btn-xs" onClick={()=>setDelC(p)}>🗑️</button>}
                    </div>
                  </td>}
                </tr>
              ))}</tbody>
            </table>
        }
      </div>
      {pages>1&&<div style={{padding:"12px 18px",borderTop:"1px solid var(--border)",display:"flex",gap:8,justifyContent:"center"}}>
        <button className="btn btn-ghost btn-xs" onClick={()=>setPg(p=>Math.max(0,p-1))} disabled={pg===0}>→ السابق</button>
        <span style={{fontSize:13,color:"var(--muted)",alignSelf:"center"}}>{pg+1} / {pages}</span>
        <button className="btn btn-ghost btn-xs" onClick={()=>setPg(p=>Math.min(pages-1,p+1))} disabled={pg===pages-1}>التالي ←</button>
      </div>}
    </div>

    {modal&&<ProjModal
      project={modal.mode==="edit"?modal.project:null}
      onClose={()=>setModal(null)}
      onSave={d=>{
        if(modal.mode==="add"){onAdd(d);pop("✅ تم إضافة المشروع بنجاح");}
        else{onEdit(d);pop("💾 تم حفظ التعديلات بنجاح");}
        setModal(null);
      }}
    />}

    {delC&&<div className="mo">
      <div className="md" style={{maxWidth:380}}>
        <div className="mh"><h3>⚠️ تأكيد الحذف</h3><button className="xbtn" onClick={()=>setDelC(null)}>×</button></div>
        <div className="mb"><p style={{fontSize:14,lineHeight:1.7}}>هل تريد حذف مشروع <b>"{delC.name}"</b>؟ لا يمكن التراجع.</p></div>
        <div className="mf">
          <button className="btn btn-ghost" onClick={()=>setDelC(null)}>إلغاء</button>
          <button className="btn btn-err" onClick={()=>{onDelete(delC.id);pop("🗑️ تم الحذف");setDelC(null);}}>تأكيد الحذف</button>
        </div>
      </div>
    </div>}
  </div>;
}

// ─────────────────────────────────────────
//  REPORTS
// ─────────────────────────────────────────
function Reports({ projects }) {
  const byType={}, bySt={};
  projects.forEach(p=>{
    const t = p.type.startsWith("إنشاء")?"إنشاء وتجهيز":p.type;
    byType[t]=(byType[t]||{n:0,v:0}); byType[t].n++; byType[t].v+=p.value;
    bySt[p.status]=(bySt[p.status]||{n:0,v:0}); bySt[p.status].n++; bySt[p.status].v+=p.value;
  });
  const stuck  = projects.filter(p=>p.status==="متعثر");
  const notYet = projects.filter(p=>p.status==="لم يبدأ");
  const total  = projects.length;

  return <div>
    <div className="ph"><h2>📈 التقارير والإحصاءات</h2><p>تحليل شامل لجميع مشاريع الشراكة</p></div>

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:18}}>
      <div className="card">
        <div className="ch"><span className="ct">توزيع حسب نوع الشراكة</span></div>
        <div className="cb">
          {Object.entries(byType).sort((a,b)=>b[1].n-a[1].n).map(([t,d])=>(
            <div key={t} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:13}}>
                <span style={{fontWeight:600}}>{typeIcon(t)} {t}</span>
                <span style={{color:"var(--muted)",fontSize:12}}>{d.n} مشروع · {fmtM(d.v)} ريال</span>
              </div>
              <div className="pb" style={{height:7}}>
                <div className="pf" style={{width:`${(d.n/total)*100}%`,background:"var(--accent)"}}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="ch"><span className="ct">توزيع حسب الحالة</span></div>
        <div className="cb">
          {Object.entries(bySt).sort((a,b)=>b[1].n-a[1].n).map(([s,d])=>(
            <div key={s} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                <span className="badge" style={{background:`${statusColor(s)}22`,color:statusColor(s)}}>{s}</span>
                <span style={{color:"var(--muted)",fontSize:12}}>{d.n} مشروع · {fmtM(d.v)} ريال</span>
              </div>
              <div className="pb" style={{height:7}}>
                <div className="pf" style={{width:`${(d.n/total)*100}%`,background:statusColor(s)}}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {stuck.length>0&&<div className="card" style={{marginBottom:18,borderColor:"rgba(239,68,68,.3)"}}>
      <div className="ch">
        <span className="ct" style={{color:"var(--err)"}}>⚠️ المشاريع المتعثرة — تحتاج قراراً من القيادة</span>
        <span className="badge" style={{background:"rgba(239,68,68,.2)",color:"var(--err)"}}>{stuck.length}</span>
      </div>
      <div className="tw"><table>
        <thead><tr><th>المشروع</th><th>الموقع</th><th>الشريك</th><th>سبب التعثر</th></tr></thead>
        <tbody>{stuck.map(p=>(
          <tr key={p.id}>
            <td style={{fontWeight:600}}>{p.name}</td>
            <td style={{color:"var(--muted)"}}>{p.hospital}</td>
            <td style={{color:"var(--muted)",fontSize:12}}>{p.partner}</td>
            <td style={{color:"var(--err)",fontSize:12}}>{p.notes||"—"}</td>
          </tr>
        ))}</tbody>
      </table></div>
    </div>}

    <div className="card">
      <div className="ch">
        <span className="ct">🚀 مشاريع 2026 — لم تبدأ بعد</span>
        <span className="badge" style={{background:"rgba(107,114,128,.2)",color:"var(--muted)"}}>{notYet.length}</span>
      </div>
      <div className="tw"><table>
        <thead><tr><th>المشروع</th><th>المستشفى</th><th>الشريك</th><th>القيمة</th><th>المدة</th></tr></thead>
        <tbody>{notYet.map(p=>(
          <tr key={p.id}>
            <td style={{fontWeight:600}}>⏳ {p.name}</td>
            <td style={{color:"var(--muted)"}}>{p.hospital}</td>
            <td style={{color:"var(--muted)",fontSize:12}}>{p.partner}</td>
            <td style={{fontWeight:700,color:"var(--accent2)"}}>{fmt(p.value)}</td>
            <td style={{color:"var(--muted)",fontSize:12}}>{p.duration||"—"}</td>
          </tr>
        ))}</tbody>
      </table></div>
    </div>
  </div>;
}

// ─────────────────────────────────────────
//  AI ASSISTANT
// ─────────────────────────────────────────
function AI({ projects }) {
  const [msgs, setMsgs] = useState([{role:"assistant",text:"مرحباً! أنا مساعدك الذكي لتحليل مشاريع الشراكة المجتمعية لتجمع الرياض الصحي الأول 🏥\n\nيمكنني الإجابة على أسئلتك حول المشاريع، الإحصاءات، المتعثرة، الشركاء، وأي تحليل تحتاجه."}]);
  const [inp, setInp] = useState(""); const [ld, setLd] = useState(false);
  const endR = useRef(null);
  useEffect(()=>endR.current?.scrollIntoView({behavior:"smooth"}),[msgs]);

  const ctx = `بيانات مشاريع الشراكة المجتمعية — تجمع الرياض الصحي الأول:
إجمالي المشاريع: ${projects.length}
إجمالي القيمة: ${projects.reduce((s,p)=>s+p.value,0).toLocaleString()} ريال
المكتملة: ${projects.filter(p=>p.status==="مكتمل").length}
قيد الإنجاز: ${projects.filter(p=>p.status==="قيد الإنجاز").length}
المتعثرة: ${projects.filter(p=>p.status==="متعثر").length} — ${projects.filter(p=>p.status==="متعثر").map(p=>`${p.name}(${p.partner}:${p.notes})`).join(", ")}
لم تبدأ: ${projects.filter(p=>p.status==="لم يبدأ").length}
أكبر 5 مشاريع: ${[...projects].sort((a,b)=>b.value-a.value).slice(0,5).map(p=>`${p.name}=${p.value.toLocaleString()}`).join(", ")}
قائمة كاملة: ${JSON.stringify(projects.map(p=>({n:p.name,h:p.hospital,p:p.partner,t:p.type,v:p.value,y:p.year,s:p.status,pr:p.progress})))}`;

  const send = async () => {
    if(!inp.trim()||ld) return;
    const um = inp.trim(); setInp("");
    setMsgs(m=>[...m,{role:"user",text:um}]); setLd(true);
    try {
      const conv = msgs.slice(-10).map(m=>({role:m.role,content:m.text}));
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",max_tokens:1000,
          system:`أنت مساعد ذكي متخصص في تحليل مشاريع الشراكة المجتمعية الصحية لتجمع الرياض الصحي الأول.
أجب باللغة العربية بأسلوب واضح ومنظم. استخدم الأرقام والإحصاءات من البيانات المتاحة.
البيانات الحالية:\n${ctx}`,
          messages:[...conv,{role:"user",content:um}]
        })
      });
      const d = await res.json();
      const t = d.content?.map(c=>c.text||"").join("")||"عذراً، حدث خطأ.";
      setMsgs(m=>[...m,{role:"assistant",text:t}]);
    } catch {
      setMsgs(m=>[...m,{role:"assistant",text:"⚠️ تعذر الاتصال."}]);
    }
    setLd(false);
  };

  const sugs = ["ما المشاريع المتعثرة وأسبابها؟","ملخص الإنجازات الكلية","أكبر 3 مشاريع قيمةً","إجمالي مشاريع 2026","أي شريك لديه أكثر المشاريع؟","مقارنة مشاريع الكلى"];

  return <div>
    <div className="ph"><h2>🤖 المساعد الذكي</h2><p>اسألني أي شيء عن مشاريع الشراكة المجتمعية</p></div>
    <div className="ai-wrap">
      <div className="ai-msgs">
        {msgs.map((m,i)=>(
          <div key={i} className={`ai-m ${m.role}`}>
            {m.role==="assistant"&&<span style={{fontSize:16,display:"block",marginBottom:5}}>🤖</span>}
            <div style={{whiteSpace:"pre-wrap"}}>{m.text}</div>
          </div>
        ))}
        {ld&&<div className="ai-m assistant">⏳ جاري التحليل...</div>}
        <div ref={endR}/>
      </div>
      <div className="suggestions">
        {sugs.map((s,i)=><button key={i} className="btn btn-ghost btn-xs" onClick={()=>setInp(s)}>{s}</button>)}
      </div>
      <div className="ai-row">
        <input className="ai-inp" value={inp} onChange={e=>setInp(e.target.value)} placeholder="اكتب سؤالك..." onKeyDown={e=>e.key==='Enter'&&send()}/>
        <button className="btn btn-primary" onClick={send} disabled={ld||!inp.trim()}>إرسال ✈️</button>
      </div>
    </div>
  </div>;
}

// ─────────────────────────────────────────
//  APP SHELL
// ─────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [nid, setNid] = useState(200);

  if(!user) return <><style>{css}</style><Login onLogin={setUser}/></>;

  const add  = d => { setProjects(ps=>[...ps,{...d,id:nid}]); setNid(n=>n+1); };
  const edit = d => setProjects(ps=>ps.map(p=>p.id===d.id?d:p));
  const del  = id=> setProjects(ps=>ps.filter(p=>p.id!==id));

  const nav = [
    {id:"dashboard", icon:"📊", label:"لوحة التحكم"},
    {id:"projects",  icon:"📋", label:"المشاريع"},
    {id:"reports",   icon:"📈", label:"التقارير"},
    {id:"ai",        icon:"🤖", label:"المساعد الذكي"},
  ];

  return <>
    <style>{css}</style>
    <div className="app">
      <aside className="sidebar">
        <div className="sb-head">
          <div className="sb-brand">
            <RFHCLogo size={42}/>
            <div>
              <div className="sb-brand-text">إدارة الشراكات<br/>المجتمعية</div>
              <div className="sb-brand-sub">تجمع الرياض الصحي الأول</div>
              <div className="sb-brand-powered">Empowered by Health Holding co.</div>
            </div>
          </div>
        </div>
        <nav className="sb-nav">
          <div className="nav-section">القائمة الرئيسية</div>
          {nav.map(n=>(
            <div key={n.id} className={`nav-item${page===n.id?" active":""}`} onClick={()=>setPage(n.id)}>
              <span className="ni">{n.icon}</span><span>{n.label}</span>
            </div>
          ))}
          <div className="nav-section" style={{marginTop:8}}>إحصاءات سريعة</div>
          {[
            {label:"مكتمل",     count:projects.filter(p=>p.status==="مكتمل").length,      color:"#10b981"},
            {label:"قيد الإنجاز",count:projects.filter(p=>p.status==="قيد الإنجاز").length,color:"#f59e0b"},
            {label:"متعثر",     count:projects.filter(p=>p.status==="متعثر").length,       color:"#ef4444"},
          ].map((s,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 12px",fontSize:12,color:"var(--muted)"}}>
              <span>{s.label}</span>
              <span style={{fontWeight:700,color:s.color}}>{s.count}</span>
            </div>
          ))}
        </nav>
        <div className="sb-foot">
          <div className="u-badge">
            <div className="u-av">{user.name[0]}</div>
            <div>
              <div className="u-name">{user.name}</div>
              <div className="u-role">{user.role==="admin"?"👑 مدير":user.role==="manager"?"📋 مدير شراكات":"👁️ مستعرض"}</div>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm btn-full" onClick={()=>setUser(null)}>🚪 تسجيل الخروج</button>
        </div>
      </aside>

      <main className="main">
        {page==="dashboard" && <Dashboard projects={projects}/>}
        {page==="projects"  && <Projects  projects={projects} onAdd={add} onEdit={edit} onDelete={del} role={user.role}/>}
        {page==="reports"   && <Reports   projects={projects}/>}
        {page==="ai"        && <AI        projects={projects}/>}
      </main>
    </div>
  </>;
}
