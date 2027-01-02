// <bedside-dark>
// --- Dark theme layer ---
// The UI is written in light-mode Tailwind classes. Rather than add a dark:
// variant to every class, this remaps each colour utility the app uses when
// <html> has class "dark". Anything inside .light-lock (the PNG export cards)
// is excluded so exported images stay light.
(() => {
  const tints = { // Tailwind 300 / 400 / 500 as "r,g,b"
    amber: ['252,211,77', '251,191,36', '245,158,11'], blue: ['147,197,253', '96,165,250', '59,130,246'],
    cyan: ['103,232,249', '34,211,238', '6,182,212'], emerald: ['110,231,183', '52,211,153', '16,185,129'],
    fuchsia: ['240,171,252', '232,121,249', '217,70,239'], green: ['134,239,172', '74,222,128', '34,197,94'],
    indigo: ['165,180,252', '129,140,248', '99,102,241'], lime: ['190,242,100', '163,230,53', '132,204,22'],
    orange: ['253,186,116', '251,146,60', '249,115,22'], pink: ['249,168,212', '244,114,182', '236,72,153'],
    purple: ['216,180,254', '192,132,252', '168,85,247'], red: ['252,165,165', '248,113,113', '239,68,68'],
    rose: ['253,164,175', '251,113,133', '244,63,94'], sky: ['125,211,252', '56,189,248', '14,165,233'],
    stone: ['214,211,209', '168,162,158', '120,113,108'], teal: ['94,234,212', '45,212,191', '20,184,166'],
    violet: ['196,181,253', '167,139,250', '139,92,246'],
    yellow: ['253,224,71', '250,204,21', '234,179,8'],
  };
  const neutrals = {
    'bg-white': 'background-color:#151f32', 'bg-slate-50': 'background-color:#101a2b',
    'bg-slate-50/50': 'background-color:rgba(16,26,43,.5)', 'bg-slate-100': 'background-color:#0b1220',
    'bg-slate-100/95': 'background-color:rgba(11,18,32,.95)', 'bg-slate-200': 'background-color:#24324a',
    'text-slate-900': 'color:#f1f5f9', 'text-slate-800': 'color:#e2e8f0', 'text-slate-700': 'color:#cbd5e1',
    'text-slate-600': 'color:#a8b4c6', 'text-slate-500': 'color:#94a3b8', 'text-slate-500': 'color:#7d8ba1',
    'text-slate-300': 'color:#4a5a73', 'text-slate-200': 'color:#33425a',
    'border-slate-100': 'border-color:#1d2940', 'border-slate-200': 'border-color:#263449',
    'border-slate-200/50': 'border-color:rgba(38,52,73,.5)', 'border-slate-300': 'border-color:#33435c',
  };
  const hoverNeutrals = {
    'hover:bg-white': 'background-color:#1b2740', 'hover:bg-slate-50': 'background-color:#1b2740',
    'hover:bg-slate-100': 'background-color:#1f2c45', 'hover:bg-slate-300': 'background-color:#2f3e58',
    'hover:text-slate-600': 'color:#cbd5e1', 'hover:text-slate-700': 'color:#e2e8f0',
  };
  const esc = (c) => c.replace(/[:/]/g, (m) => '\\' + m);
  const rules = [];
  const add = (cls, decl, hover) => rules.push(`html.dark .${esc(cls)}${hover ? ':hover' : ''}:not(.light-lock *){${decl}}`);
  Object.entries(neutrals).forEach(([c, d]) => add(c, d));
  Object.entries(hoverNeutrals).forEach(([c, d]) => add(c, d, true));
  Object.entries(tints).forEach(([f, [c300, c400, c500]]) => {
    [['50', 0.12], ['100', 0.2]].forEach(([shade, a]) => {
      add(`bg-${f}-${shade}`, `background-color:rgba(${c500},${a})`);
      [10, 50, 80].forEach((o) => add(`bg-${f}-${shade}/${o}`, `background-color:rgba(${c500},${(a * o / 100).toFixed(3)})`));
      add(`hover:bg-${f}-${shade}`, `background-color:rgba(${c500},${a + 0.06})`, true);
    });
    ['500', '600'].forEach((s) => add(`text-${f}-${s}`, `color:rgb(${c400})`));
    ['700', '800', '900'].forEach((s) => add(`text-${f}-${s}`, `color:rgb(${c300})`));
    ['500', '600'].forEach((s) => add(`hover:text-${f}-${s}`, `color:rgb(${c300})`, true));
    [['100', 0.28], ['200', 0.35], ['300', 0.45]].forEach(([s, a]) => {
      add(`border-${f}-${s}`, `border-color:rgba(${c500},${a})`);
      add(`hover:border-${f}-${s}`, `border-color:rgba(${c500},.6)`, true);
    });
  });
  const style = document.createElement('style');
  style.id = 'dark-theme-layer';
  style.textContent = rules.join('\n');
  document.head.appendChild(style);
})();
// </bedside-dark>
// <tb-dark-extra>
// Classes this app uses that the shared dark layer above does not remap: -950 text, other tint opacities,
// bg-white/NN, light hover backgrounds and the dim bullet colour. Without them these show dark text on a dark
// ground or a pale box with light text.
(() => {
  const tints = { // Tailwind 300 / 500 as "r,g,b"
    amber: ['252,211,77', '245,158,11'], blue: ['147,197,253', '59,130,246'], cyan: ['103,232,249', '6,182,212'],
    emerald: ['110,231,183', '16,185,129'], fuchsia: ['240,171,252', '217,70,239'], green: ['134,239,172', '34,197,94'],
    indigo: ['165,180,252', '99,102,241'], lime: ['190,242,100', '132,204,22'], orange: ['253,186,116', '249,115,22'],
    pink: ['249,168,212', '236,72,153'], purple: ['216,180,254', '168,85,247'], red: ['252,165,165', '239,68,68'],
    rose: ['253,164,175', '244,63,94'], sky: ['125,211,252', '14,165,233'], teal: ['94,234,212', '20,184,166'],
    violet: ['196,181,253', '139,92,246'], yellow: ['253,224,71', '234,179,8']
  };
  const esc = (c) => c.replace(/[:/]/g, (m) => '\\' + m);
  const rules = [];
  const add = (cls, decl, hover) => rules.push('html.dark .' + esc(cls) + (hover ? ':hover' : '') + ':not(.light-lock *){' + decl + '}');
  Object.entries(tints).forEach(([f, [c300, c500]]) => {
    [['50', 0.12], ['100', 0.2]].forEach(([shade, a]) => {
      [20, 30, 40, 60, 70, 90].forEach((o) => add('bg-' + f + '-' + shade + '/' + o, 'background-color:rgba(' + c500 + ',' + (a * o / 100).toFixed(3) + ')'));
    });
    add('text-' + f + '-950', 'color:rgb(' + c300 + ')');
  });
  [40, 50, 60, 70, 80, 90].forEach((o) => add('bg-white/' + o, 'background-color:rgba(21,31,50,' + (o / 100) + ')'));
  add('hover:bg-slate-200', 'background-color:#2f3e58', true);
  add('hover:text-slate-800', 'color:#e2e8f0', true);
  add('hover:text-slate-900', 'color:#f1f5f9', true);
  add('text-slate-300', 'color:#7d8ba1');
  const style = document.createElement('style');
  style.id = 'tb-dark-extra';
  style.textContent = rules.join('\n');
  document.head.appendChild(style);
})();
// </tb-dark-extra>

// Adult TB Regimen Guide - Main Application
// Design UI inspired by Bronchodilator Device Guide
// Conforming to Thailand NTP 2021 Guidelines

const { useState, useEffect, useMemo, useRef } = React;

// Newest first; the header badge reads changelogData[0].version. One entry per day.
// <donate>
// Bedside UI donation button + PromptPay QR pop-up (source: shared/donate/Donate.jsx; installed by shared/donate/install.js).
// Self-contained: own open state, own Escape handling (it closes only itself), pop-up rendered in a portal so no parent
// stacking context can hide it. Needs React hooks (useState, useEffect) and ReactDOM in scope. Usage: <DonateButton isTh={lang === 'th'} />
const DONATE = {
  qr: 'data:image/jpeg;base64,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n/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8qOK/4U98Pv8AoSPDn/gqh/8AiaP+FPfD7/oSPDn/AIKof/ia7Wij2tT+Z/eHsqf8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',
  en: {
    btn: 'Donate', title: 'Support this guide', close: 'Close', alt: 'PromptPay QR code for donations',
    intro: 'This guide is free to use. If it helps your practice, you can support its development by scanning this PromptPay QR code with your banking app.',
    scan: 'Scan with a Thai banking app (PromptPay / Thai QR Payment).',
    note: 'Donations are voluntary and do not change the content of the guide.',
  },
  th: {
    btn: 'สนับสนุน', title: 'สนับสนุนคู่มือนี้', close: 'ปิด', alt: 'QR พร้อมเพย์สำหรับสนับสนุนผู้พัฒนา',
    intro: 'คู่มือนี้ใช้ได้ฟรี หากเป็นประโยชน์ต่อการทำงาน สามารถสนับสนุนการพัฒนาได้โดยสแกน QR พร้อมเพย์นี้ด้วยแอปธนาคาร',
    scan: 'สแกนด้วยแอปธนาคารของไทย (พร้อมเพย์ / Thai QR Payment)',
    note: 'การสนับสนุนเป็นความสมัครใจ และไม่มีผลต่อเนื้อหาของคู่มือ',
  },
};
const DonateButton = ({ isTh = false, className = '' }) => {
  const [open, setOpen] = useState(false);
  const d = DONATE[isTh ? 'th' : 'en'];
  useEffect(() => {
    if (!open) return;
    // capture phase: the page's own Escape handler never sees this key press, so only this pop-up closes
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} title={d.title} aria-label={d.title} aria-haspopup="dialog" data-donate-btn
        className={`text-[10px] md:text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-[#151f32] shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 dark:border-[#263449] flex items-center gap-1.5 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-300 hover:border-rose-200 dark:hover:border-rose-400/30 transition-all cursor-pointer ${className}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 text-rose-500" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
        <span className="hidden sm:inline">{d.btn}</span>
      </button>
      {open && ReactDOM.createPortal(
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }} data-donate-modal>
          <div className="bg-white dark:bg-[#151f32] dark:border dark:border-[#263449] w-full max-w-sm rounded-2xl shadow-2xl flex flex-col max-h-[95vh] animate-in fade-in zoom-in-95 duration-200" role="dialog" aria-modal="true" aria-label={d.title}>
            <div className="flex items-center justify-between gap-3 p-4 border-b border-slate-100 dark:border-[#263449] bg-slate-50 dark:bg-[#101a2b] rounded-t-2xl shrink-0">
              <h2 className="text-base font-extrabold text-slate-800 dark:text-slate-100 leading-tight flex items-center gap-2 min-w-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
                <span className="break-words min-w-0">{d.title}</span>
              </h2>
              <button type="button" onClick={() => setOpen(false)} className="p-2 -m-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-100 hover:bg-white dark:hover:bg-[#151f32] rounded-full transition-colors shrink-0" aria-label={d.close}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-4 flex-grow overflow-y-auto flex flex-col items-center gap-3 bg-white dark:bg-[#151f32]">
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-center">{d.intro}</p>
              {/* the QR keeps a white card in dark mode so it scans reliably */}
              <div className="light-lock rounded-xl border border-slate-200 bg-white p-1.5 max-w-full">
                <img src={DONATE.qr} alt={d.alt} className="block mx-auto w-auto max-w-full rounded-lg" style={{ maxHeight: '52vh' }} data-donate-qr />
              </div>
              <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 text-center">{d.scan}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-500 leading-snug text-center">{d.note}</p>
            </div>
            <div className="flex items-center justify-end p-3 border-t border-slate-100 dark:border-[#263449] shrink-0">
              <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 dark:bg-indigo-600 text-white hover:bg-slate-700 dark:hover:bg-indigo-500 transition-colors">{d.close}</button>
            </div>
          </div>
        </div>, document.body)}
    </>
  );
};
// </donate>

const changelogData = [
  {version:"1.3.6",date:"January 1, 2027",dateTh:"1 มกราคม 2570",features:["The title header now has a soft colour for the app’s topic."],featuresTh:["หัวข้อแอปมีพื้นสีอ่อนตามหมวดของแอปแล้ว"]},
{
    version: "1.3.5",
    date: "December 24, 2026",
    dateTh: "24 ธันวาคม 2569",
    features: [
      "Phones: larger text and buttons, as in the Bronchodilator Guide.",
      "The version number is now at the bottom of the page, as on the MED Library home page. Tap it to open this update log."
    ],
    featuresTh: [
      "บนโทรศัพท์: ตัวอักษรและปุ่มใหญ่ขึ้น เหมือน Bronchodilator Guide",
      "เลขเวอร์ชันย้ายไปอยู่ด้านล่างของหน้า เหมือนหน้าแรกของ MED Library แตะเพื่อเปิดประวัติการอัปเดตนี้"
    ]
  },
  {
    version: "1.3.4",
    date: "December 13, 2026",
    dateTh: "13 ธันวาคม 2569",
    features: [
      "Special populations window checked against the NTP and made bilingual (the kidney, liver, pregnancy, HIV and extrapulmonary tabs were Thai only). HIV: added the length of treatment with HIV (Table 8.1), the full rifampicin and ART lists (Table 5.8), co-trimoxazole and urine LAM, and the IRIS description; protease inhibitors now read 'not recommended' as in the NTP, not 'never'; dolutegravir 50 mg twice a day is sourced to the US label. Extrapulmonary TB: the steroid schedule now follows the NTP (prednisolone 40-60 mg for 2-4 weeks, then 30, 15 and 5 mg), and the notes that the NTP does not support (children's dose, 'steroids for severe disseminated TB', meningitis in 50% of children) were removed",
      "Source gaps closed with the official documents: mechanism of action for 16 drugs, administration for 9, monitoring for 6, interactions for 9, adverse effects and children's dose for amikacin and streptomycin. Sources: NTP Tables 6.6, 6.7, 6.9, 7.1, US FDA labels on DailyMed and the EMA Deltyba SmPC. Statements the documents do not support were removed or reworded (for example gene names, 'higher potency' claims, warfarin and antacid interactions for isoniazid, the '30-60 minutes before the carbapenem' clavulanate timing, 'contraindicated' for meropenem with valproate, which the label calls generally not recommended). Still without a source: mechanism of ethambutol, ethionamide and PAS; administration of ethionamide and PAS; monitoring of rifapentine"
    ],
    featuresTh: [
      "ตรวจหน้าต่างกลุ่มผู้ป่วยพิเศษกับ NTP และทำให้เป็นสองภาษา (แท็บโรคไต ตับ ตั้งครรภ์ HIV และวัณโรคนอกปอดเดิมเป็นภาษาไทยอย่างเดียว) HIV: เพิ่มระยะเวลารักษาวัณโรคในผู้ติดเชื้อเอชไอวี (ตาราง 8.1) รายการยาต้านเอชไอวีที่ไม่แนะนำและต้องปรับขนาดกับ rifampicin ครบ (ตาราง 5.8) co-trimoxazole และ urine LAM และคำอธิบาย IRIS protease inhibitors เปลี่ยนเป็น \"ไม่แนะนำ\" ตาม NTP แทน \"ห้ามเด็ดขาด\" dolutegravir 50 มก. วันละ 2 ครั้ง อ้างอิงเอกสารกำกับยาของสหรัฐฯ วัณโรคนอกปอด: ตารางการให้ steroid ตาม NTP (prednisolone 40-60 มก. นาน 2-4 สัปดาห์ แล้วลดเป็น 30, 15 และ 5 มก.) และตัดหมายเหตุที่ NTP ไม่รองรับ (ขนาดยาเด็ก การให้ steroid ในวัณโรคแพร่กระจายรุนแรง เยื่อหุ้มสมอง 50% ในเด็ก)",
      "เติมแหล่งอ้างอิงที่ยังขาดด้วยเอกสารทางการ: กลไกการออกฤทธิ์ 16 ยา การบริหารยา 9 ยา การตรวจติดตาม 6 ยา อันตรกิริยา 9 ยา อาการไม่พึงประสงค์และขนาดยาเด็กของ amikacin และ streptomycin แหล่งที่ใช้: NTP ตาราง 6.6, 6.7, 6.9, 7.1 เอกสารกำกับยา US FDA บน DailyMed และ EMA Deltyba SmPC ข้อความที่เอกสารไม่รองรับถูกตัดหรือแก้ให้ตรงกับเอกสาร (เช่น ชื่อยีน คำว่า potency สูงกว่า อันตรกิริยา warfarin และยาลดกรดของ isoniazid เวลาให้ clavulanate 30-60 นาทีก่อน carbapenem และคำว่าห้ามใช้ meropenem กับ valproate ซึ่งเอกสารกำกับยาระบุว่าโดยทั่วไปไม่แนะนำ) ที่ยังไม่มีแหล่งอ้างอิง: กลไกของ ethambutol, ethionamide และ PAS การบริหารยา ethionamide และ PAS และการตรวจติดตาม rifapentine"
    ]
  },
  {
    version: "1.3.3",
    date: "December 12, 2026",
    dateTh: "12 ธันวาคม 2569",
    features: [
      "Dose audit against NTP Tables 5.1, 5.9, 6.3 and 6.6 (Table 6.6 read from the page image). Fixed: levofloxacin 1,000 mg from 46 kg and linezolid 30-45 kg (longer regimen), cycloserine, ethionamide, amikacin and PAS by the NTP weight bands, meropenem / imipenem-cilastatin / clavulanate doses; maximum doses for adults replace the children's values for linezolid, cycloserine and PAS; amikacin, streptomycin and delamanid maximum added. Calculator: under 35 kg now dosed by body weight, and the shorter-regimen weight band no longer skips weights like 35.5 or 45.5 kg",
      "Print treatment plan (Regimens window, adults, DS-TB and Hr-TB): one A4 page with the patient's weight, age, creatinine clearance, daily doses, plain-language advice from NTP Table 5.2 (when to stop and see the doctor, mild effects) and the DS-TB check schedule",
      "Follow-up & Monitoring guide: what to check and when. DS-TB schedule (NTP Table 5.3, start and months 1-6), the shorter Bdq regimen (Table 6.8, week 1 to 24 months after treatment) and the longer regimen (Table 6.9), what to do at every visit, decision points at month 2 and month 5, and the treatment outcome definitions (section 5.5); Tables 5.3, 6.8 and 6.9 are rotated in the PDF, so their columns were read from the text layout",
      "New card: pretomanid (Dovprela, 200 mg tablet) in its own BPaL only group: 200 mg once daily for 26 weeks with bedaquiline and linezolid, NLEM ex, monitoring, interactions, kidney, liver and pregnancy notes with sources; the Thai FDA register has no pretomanid or Dovprela record (12 December 2026), and NTP 2021 says pretomanid is used only as part of BPaL",
      "New card: Forecox-Trac, the 4-drug fixed-dose tablet (R 150 + H 75 + Z 400 + E 275 mg) with its own dose by weight (30-39 kg 2 tablets, 40-54 kg 3, 55-70 kg 4, over 70 kg 5), forms, NLEM b, Thai FDA registration and sources; it is contraindicated below CrCl 30 mL/min and the calculator's kidney box lists it for DS-TB",
      "The calculator's FDC tablet counts now carry a source (MIMS Thailand product information; NTP 2021 p. 60 advises FDC at the correct weight-based dose)",
      "Checked the whole MIMS Thailand Anti-TB class (76 entries): only Forecox-Trac (4-drug) and Rifampyzid (3-drug children tablet) combinations are current; Rifafour, Rifater, Rifinah, Rimactazid, Rimcure, Rimstar and Myrin are off-market"
    ],
    featuresTh: [
      "ตรวจสอบขนาดยากับ NTP ตาราง 5.1, 5.9, 6.3 และ 6.6 (อ่านตาราง 6.6 จากภาพหน้ากระดาษ) แก้ไข: levofloxacin 1,000 มก. ตั้งแต่ 46 กก. และ linezolid ที่ 30-45 กก. (สูตรระยะยาว) cycloserine ethionamide amikacin และ PAS ตามช่วงน้ำหนักของ NTP ขนาด meropenem / imipenem-cilastatin / clavulanate ขนาดสูงสุดในผู้ใหญ่แทนค่าของเด็กใน linezolid cycloserine และ PAS เพิ่มขนาดสูงสุดของ amikacin streptomycin และ delamanid ตัวคำนวณ: น้ำหนักต่ำกว่า 35 กก. คำนวณตามน้ำหนักตัว และช่วงน้ำหนักสูตรระยะสั้นไม่ข้ามน้ำหนัก เช่น 35.5 หรือ 45.5 กก.",
      "พิมพ์แผนการรักษา (หน้าต่างสูตรยา ผู้ใหญ่ DS-TB และ Hr-TB): กระดาษ A4 หนึ่งหน้า มีน้ำหนัก อายุ CrCl ขนาดยาต่อวัน คำแนะนำผู้ป่วยจากตาราง 5.2 ของ NTP (เมื่อใดต้องหยุดยาและพบแพทย์ อาการไม่รุนแรง) และตารางตรวจของ DS-TB",
      "คู่มือการติดตามผลการรักษา: ตรวจอะไรและเมื่อใด ตาราง DS-TB (ตาราง 5.3 ก่อนรักษาถึงเดือนที่ 6) สูตรระยะสั้น Bdq (ตาราง 6.8 สัปดาห์ที่ 1 ถึง 24 เดือนหลังรักษา) และสูตรระยะยาว (ตาราง 6.9) สิ่งที่ต้องทำทุกครั้งที่มาพบ จุดตัดสินใจที่เดือนที่ 2 และ 5 และนิยามผลการรักษา (หัวข้อ 5.5) ตาราง 5.3, 6.8 และ 6.9 ในไฟล์ PDF หมุนด้านข้าง จึงอ่านคอลัมน์จากตำแหน่งข้อความ",
      "การ์ดใหม่: pretomanid (Dovprela เม็ด 200 มก.) ในกลุ่มเฉพาะสูตร BPaL: 200 มก. วันละครั้ง นาน 26 สัปดาห์ ร่วมกับ bedaquiline และ linezolid บัญชียาหลัก ex การติดตาม ปฏิกิริยาระหว่างยา ข้อมูลโรคไต โรคตับ และการตั้งครรภ์ พร้อมแหล่งอ้างอิง ไม่พบทะเบียน pretomanid หรือ Dovprela ในระบบค้นหาของ อย. (12 ธันวาคม 2569) และ NTP 2021 ระบุว่าใช้เฉพาะเป็นส่วนหนึ่งของ BPaL",
      "การ์ดใหม่: Forecox-Trac ยาเม็ดรวม 4 ชนิด (R 150 + H 75 + Z 400 + E 275 มก.) มีขนาดตามน้ำหนัก (30-39 กก. 2 เม็ด, 40-54 กก. 3 เม็ด, 55-70 กก. 4 เม็ด, มากกว่า 70 กก. 5 เม็ด) รูปแบบยา บัญชียาหลัก b ทะเบียน อย. และแหล่งอ้างอิง ห้ามใช้เมื่อ CrCl ต่ำกว่า 30 มล./นาที และกล่องการทำงานของไตในเครื่องคำนวณแสดงยานี้ในโรค DS-TB",
      "จำนวนเม็ดยารวม (FDC) ในเครื่องคำนวณมีแหล่งอ้างอิงแล้ว (เอกสารยา MIMS Thailand; NTP 2021 หน้า 60 แนะนำใช้ FDC ตามน้ำหนักตัว)",
      "ตรวจกลุ่มยาต้านวัณโรคทั้งหมดใน MIMS Thailand (76 รายการ): ยาเม็ดรวมที่ยังมีจำหน่ายคือ Forecox-Trac (4 ชนิด) และ Rifampyzid (3 ชนิด สำหรับเด็ก) ส่วน Rifafour, Rifater, Rifinah, Rimactazid, Rimcure, Rimstar และ Myrin ไม่มีจำหน่ายแล้ว"
    ],
    bugs: [],
    bugsTh: []
  },
  {
    version: "1.3.2",
    date: "December 11, 2026",
    dateTh: "11 ธันวาคม 2569",
    features: [
      "Strengths that showed N/A now come from the Thai FDA register product records: clofazimine (Lamcoin) 50 mg capsule, streptomycin (Strepto) 1 g powder for injection, linezolid (Zyvox) infusion 2 mg/mL in 100, 200 and 300 mL bags; GPO rifampicin capsules confirmed as 300 mg and 450 mg, GPO pyrazinamide as 500 mg",
      "Formulations and brands checked against the Thai FDA drug product register (active registrations, 10-11 December 2026): restored levofloxacin 100 and 250 mg tablets, moxifloxacin 400 mg tablet and 400 mg/250 mL infusion, bedaquiline 100 mg, rifapentine 300 mg and 150 mg dispersible tablets, linezolid injection, cycloserine 250 mg; confirmed that no isoniazid 300 mg tablet, isoniazid or rifampicin syrup, pyrazinamide 400 mg tablet, protionamide, Lamprene or Priftin is currently registered in Thailand"
    ],
    featuresTh: [
      "ความแรงที่เคยแสดง N/A ได้จากข้อมูลทะเบียนตำรับยาของ อย.: clofazimine (Lamcoin) แคปซูล 50 มก., streptomycin (Strepto) ผงสำหรับฉีด 1 กรัม, linezolid (Zyvox) ยาหยด 2 มก./มล. ถุง 100, 200 และ 300 มล.; ยืนยัน rifampicin แคปซูลขององค์การเภสัชกรรม 300 มก. และ 450 มก. และ pyrazinamide ขององค์การเภสัชกรรม 500 มก.",
      "ตรวจรูปแบบยาและชื่อการค้ากับระบบค้นหาข้อมูลผลิตภัณฑ์ยาของ อย. (ทะเบียนที่คงอยู่ 10-11 ธันวาคม 2569): เพิ่ม levofloxacin เม็ด 100 และ 250 มก., moxifloxacin เม็ด 400 มก. และยาหยด 400 มก./250 มล., bedaquiline 100 มก., rifapentine เม็ด 300 มก. และเม็ดละลายน้ำ 150 มก., linezolid ชนิดฉีด, cycloserine 250 มก.; ยืนยันว่าปัจจุบันไม่มีทะเบียน isoniazid เม็ด 300 มก., isoniazid หรือ rifampicin น้ำเชื่อม, pyrazinamide เม็ด 400 มก., protionamide, Lamprene และ Priftin ในประเทศไทย"
    ],
    bugs: [],
    bugsTh: []
  },
  {
    version: "1.3.1",
    date: "December 10, 2026",
    dateTh: "10 ธันวาคม 2569",
    features: [
      "Regimens window calculator: creatinine clearance (Cockcroft-Gault) from sex and serum creatinine, with the renal dose of each drug in the chosen regimen; doses to change are highlighted when CrCl < 30 mL/min (NTP 2021 Table 5.9)",
      "Second-line renal doses now follow the 2019 ATS/CDC/ERS/IDSA drug-resistant TB guideline, Table 9 (levofloxacin 750-1,000 mg 3 times a week; amikacin and streptomycin 15 mg/kg 2-3 times a week; cycloserine start 250 mg daily with drug levels; no change for moxifloxacin, bedaquiline, linezolid, clofazimine, ethionamide / prothionamide and PAS; carbapenems may reduce frequency; dialysis: consult a nephrologist). PAS no longer carries the Renal Adjust flag",
      "Liver and pregnancy notes for 12 drugs now have sources (US FDA labels, the Deltyba EU SmPC, ATS/CDC/ERS/IDSA 2019) and say only what those sources say. Corrections: delamanid is not recommended in moderate (not only severe) liver impairment and is not recommended in pregnancy; clofazimine should be avoided in any liver impairment unless benefit outweighs risk; meropenem pregnancy wording no longer implies routine use; unsourced claims were removed (for example ethionamide animal teratogenicity, rifapentine LTBI preference)",
      "Rifapentine in kidney disease now follows its US FDA label (PRIFTIN, February 2026, section 12.3): not studied in renal impairment and no renal dose adjustment given; it previously said no adjustment was required, without a source",
      "Brands and formulations checked against MIMS Thailand (10 December 2026) and NLEM 2569: brands that MIMS does not list in Thailand or marks off-market were removed (for example Myambutol, Rimifon, Rimactane, Rifadin, Lamprene, Seromycin, Trecator, Amikin, Paser), current Thai brands added (for example Lambutol, Tobutol, Rifam, Isoniazid Atlantic, Lineaz, Ethomid, Akicin, Siamik); strengths not confirmed by MIMS or NLEM were removed and show strength N/A; PAS is now EC tab 1 g (no granules on MIMS or NLEM); source lines added",
      "Guide buttons: Allergy now sits third (after DILI) and Missed Dose fifth",
      "NLEM 2569 (Thai National List of Essential Medicines, 12 February 2026): an NLEM b / s / ex badge on every drug card and list row, an NLEM block in the drug window with the listed forms and conditions, an NLEM list-type filter (Basic b, Supplemental s, Exclusive ex) as in the Bronchodilator guide, and an entry in the Key and References",
      "MDR-TB and DS-TB guides combined into one TB Regimens window with a selector: DS-TB, Mono-H resistant (Hr-TB), Mono-R resistant (RR-TB) and MDR-TB. The weight-based dose calculator sits at the top and follows the selector (TPT doses moved into the TPT window)",
      "Regimens window: a Definition block above the calculator for the chosen type (DS-TB, Hr-TB, RR-TB, MDR / pre-XDR / XDR-TB) with the next test to send, from NTP 2021 p. 75 and p. 51",
      "Mono-H and Mono-R resistant TB: definitions and regimens from NTP 2021 Table 6.2; Hr-TB doses for R, Z, E and the fluoroquinolone in the calculator",
      "Drug cards: WHO group chip, drug name and brands sit beside the drug badge; each formulation (tablet, syrup, part of 4-FDC) is on its own line",
      "Drug cards: toxicity flags (for example Ocular, Hepatotoxic) now sit in the Side effects line, before the common side effects; the Dose line shows the main dose, then the bracketed details on a second line, then the Renal Adjust flag on a third line",
      "Thai transliteration of drug names removed from cards, list, table, monograph and comparison (it repeated the English name)",
      "Forecox-Trac named as the brand of the 4-FDC (RHZE 150/75/400/275 mg; name as listed on MIMS Thailand) on the H, R, Z and E cards, in the DS-TB guide and in the dose calculator",
      "Drug cards and list rows now follow the Bronchodilator guide: Select and Details buttons at the top right, a larger drug badge, safety flags, and details in this order: formulations and strengths (for example rifampicin capsule 300 mg, 450 mg), dose, maximum dose (from NTP 2021 Tables 5.1, 6.3, 7.1 and 9.2; N/A where the guideline gives none) and common side effects as chips"
    ],
    featuresTh: [
      "เครื่องคำนวณในหน้าต่างสูตรยา: คำนวณค่าการกรองครีเอตินิน (Cockcroft-Gault) จากเพศและครีเอตินินในเลือด พร้อมขนาดยาในโรคไตของยาแต่ละตัวในสูตรที่เลือก ไฮไลต์ยาที่ต้องปรับเมื่อ CrCl < 30 มล./นาที (ตาราง 5.9 ของ NTP 2021)",
      "ขนาดยาในโรคไตของยาแนวที่สองตามแนวทาง ATS/CDC/ERS/IDSA 2019 สำหรับวัณโรคดื้อยา ตารางที่ 9 (levofloxacin 750-1,000 มก. สัปดาห์ละ 3 ครั้ง; amikacin และ streptomycin 15 มก./กก. สัปดาห์ละ 2-3 ครั้ง; cycloserine เริ่ม 250 มก./วัน และตรวจระดับยา; ไม่ต้องปรับ moxifloxacin, bedaquiline, linezolid, clofazimine, ethionamide / prothionamide และ PAS; carbapenem อาจลดความถี่; ฟอกไต: ปรึกษาอายุรแพทย์โรคไต) และเอาป้ายปรับยาในโรคไตออกจาก PAS",
      "ข้อมูลเรื่องตับและการตั้งครรภ์ของยา 12 ตัวมีแหล่งอ้างอิงแล้ว (เอกสารกำกับยา US FDA, SmPC ของ Deltyba จากยุโรป, ATS/CDC/ERS/IDSA 2019) และระบุเฉพาะสิ่งที่แหล่งอ้างอิงกล่าวไว้ แก้ไข: delamanid ไม่แนะนำในตับบกพร่องปานกลาง (ไม่ใช่เฉพาะรุนแรง) และไม่แนะนำในหญิงตั้งครรภ์; clofazimine ควรหลีกเลี่ยงในตับบกพร่องทุกระดับยกเว้นประโยชน์มากกว่าความเสี่ยง; ข้อความ meropenem ในการตั้งครรภ์ไม่สื่อว่าใช้ได้ตามปกติ; เอาข้อความที่ไม่มีแหล่งอ้างอิงออก (เช่น ethionamide ก่อความพิการในสัตว์ และการเลือกสูตร LTBI ของ rifapentine)",
      "rifapentine ในโรคไตตามเอกสารกำกับยาของ US FDA (PRIFTIN กุมภาพันธ์ 2026 หัวข้อ 12.3): ยังไม่มีการศึกษาในผู้ป่วยไตบกพร่องและไม่ได้ระบุการปรับขนาดยา เดิมระบุว่าไม่ต้องปรับยาโดยไม่มีแหล่งอ้างอิง",
      "ตรวจชื่อการค้าและรูปแบบยากับ MIMS Thailand (10 ธันวาคม 2569) และบัญชียาหลัก 2569: เอาชื่อการค้าที่ MIMS ไม่มีในไทยหรือระบุว่าอาจไม่มีจำหน่ายออก (เช่น Myambutol, Rimifon, Rimactane, Rifadin, Lamprene, Seromycin, Trecator, Amikin, Paser) เพิ่มชื่อการค้าที่มีในไทย (เช่น Lambutol, Tobutol, Rifam, Isoniazid Atlantic, Lineaz, Ethomid, Akicin, Siamik) ความแรงที่ MIMS หรือบัญชียาหลักไม่ยืนยันถูกเอาออกและแสดงเป็น strength N/A PAS เป็น EC tab 1 g (ไม่มีแบบผงใน MIMS และบัญชียาหลัก) และเพิ่มบรรทัดแหล่งอ้างอิง",
      "ปุ่มแนวทาง: ปุ่มแพ้ยาอยู่ลำดับที่สาม (ถัดจากตับอักเสบ) และปุ่มขาดยาอยู่ลำดับที่ห้า",
      "บัญชียาหลักแห่งชาติ พ.ศ. 2569 (12 กุมภาพันธ์ 2569): ป้าย NLEM b / s / ex บนการ์ดและแถวรายการยาทุกตัว กล่องบัญชียาหลักในหน้าข้อมูลยาพร้อมรูปแบบยาที่อยู่ในบัญชีและเงื่อนไข ตัวกรองประเภทบัญชี (พื้นฐาน b ทางเลือก s เฉพาะ ex) เหมือนคู่มือยาพ่นขยายหลอดลม และเพิ่มในคำอธิบายสัญลักษณ์และเอกสารอ้างอิง",
      "รวมแนวทาง MDR-TB และสูตรมาตรฐาน D เป็นหน้าต่างสูตรยารักษาวัณโรคเดียว มีตัวเลือก DS-TB, ดื้อยา H ขนานเดียว (Hr-TB), ดื้อยา R ขนานเดียว (RR-TB) และ MDR-TB โดยเครื่องคำนวณขนาดยาตามน้ำหนักอยู่ด้านบนและเปลี่ยนตามสูตรที่เลือก (ขนาดยา TPT ย้ายไปอยู่ในหน้าต่าง TPT)",
      "หน้าต่างสูตรยา: เพิ่มกล่องคำจำกัดความเหนือเครื่องคำนวณตามประเภทที่เลือก (DS-TB, Hr-TB, RR-TB, MDR / pre-XDR / XDR-TB) พร้อมการตรวจต่อที่ควรส่ง จาก NTP 2021 หน้า 75 และ 51",
      "วัณโรคดื้อยา H และ R ขนานเดียว: คำจำกัดความและสูตรยาจากตาราง 6.2 ของ NTP 2021 พร้อมขนาดยา R, Z, E และยากลุ่ม FQ สำหรับ Hr-TB ในเครื่องคำนวณ",
      "การ์ดยา: ป้ายกลุ่มยา WHO ชื่อยา และชื่อการค้าอยู่ข้างสัญลักษณ์ยา และรูปแบบยาแต่ละแบบ (เม็ด น้ำเชื่อม ส่วนหนึ่งของ 4-FDC) แยกบรรทัด",
      "การ์ดยา: ป้ายพิษของยา (เช่น ตรวจตา พิษต่อตับ) ย้ายไปอยู่ในบรรทัดอาการข้างเคียง ก่อนอาการข้างเคียงที่พบบ่อย และบรรทัดขนาดยาแสดงขนาดหลัก ตามด้วยรายละเอียดในวงเล็บในบรรทัดที่สอง และป้ายปรับยาในโรคไตในบรรทัดที่สาม",
      "เอาชื่อยาที่ถอดเป็นภาษาไทยออกจากการ์ด รายการ ตาราง ข้อมูลยา และหน้าเปรียบเทียบ (ซ้ำกับชื่อภาษาอังกฤษ)",
      "ระบุ Forecox-Trac (ชื่อตาม MIMS Thailand) เป็นชื่อการค้าของยาเม็ดรวม 4-FDC (RHZE 150/75/400/275 มก.) บนการ์ด H, R, Z, E ในแนวทางสูตรมาตรฐาน และในเครื่องคำนวณขนาดยา",
      "การ์ดยาและแถวรายการยาเหมือนคู่มือยาพ่นขยายหลอดลม: ปุ่มเลือกและรายละเอียดมุมขวาบน ป้ายรหัสยาใหญ่ขึ้น ป้ายข้อควรระวัง และข้อมูลเรียงตามลำดับ: รูปแบบยาและความแรง (เช่น rifampicin แคปซูล 300 มก., 450 มก.) ขนาดยา ขนาดสูงสุด (จากตาราง 5.1, 6.3, 7.1 และ 9.2 ของ NTP 2021; N/A เมื่อแนวทางไม่ได้ระบุ) และอาการข้างเคียงที่พบบ่อยเป็นป้าย"
    ],
    bugs: [
      "Dark theme: text that was dark on a dark ground or light on a pale box (missed-dose results, special populations, BPaL, dose calculator tiles) is readable again",
      "Drug code badges use dark text where white did not read (PAS, Mpm/Ipm, Eto/Pto, Lzd and others); the moxifloxacin blue is a little darker",
      "Light theme: small grey labels and notes are darker so they read on white and on the page background",
      "Dose calculator: phase labels, tablet counts, weight band, child advice and TPT dose lines were Thai only; they now follow the language switch",
      "Donate button and pop-up follow the app's light / dark switch (they followed the device setting, so the button showed dark in the light theme)"
    ],
    bugsTh: [
      "ธีมมืด: ข้อความสีเข้มบนพื้นเข้ม หรือสีอ่อนบนกล่องสีซีด (ผลการขาดยา กลุ่มพิเศษ BPaL ช่องเครื่องคำนวณขนาดยา) อ่านได้ชัดแล้ว",
      "ป้ายรหัสยาใช้ตัวอักษรสีเข้มเมื่อสีขาวอ่านไม่ชัด (PAS, Mpm/Ipm, Eto/Pto, Lzd และอื่น ๆ) และสีฟ้าของ moxifloxacin เข้มขึ้นเล็กน้อย",
      "ธีมสว่าง: ป้ายและหมายเหตุสีเทาตัวเล็กเข้มขึ้น อ่านได้ทั้งบนพื้นขาวและพื้นหน้าเว็บ",
      "เครื่องคำนวณขนาดยา: ชื่อระยะการรักษา จำนวนเม็ด ช่วงน้ำหนัก คำแนะนำในเด็ก และบรรทัดขนาดยา TPT เดิมเป็นภาษาไทยอย่างเดียว ตอนนี้เปลี่ยนตามภาษาที่เลือก",
      "ปุ่มสนับสนุนและหน้าต่าง QR เปลี่ยนตามปุ่มธีมของแอป (เดิมตามการตั้งค่าของเครื่อง ปุ่มจึงเป็นสีเข้มในธีมสว่าง)"
    ]
  },
  {
    version: "1.3.0",
    date: "December 9, 2026",
    dateTh: "9 ธันวาคม 2569",
    features: [
      "Header, guide tiles and toolbar now match the Bronchodilator guide: soft-tinted guide tiles, version / language / theme buttons, and a Search button on phones that opens across the row",
      "New Table View with the medicine column pinned: class, adult and pediatric dose, renal, liver, pregnancy and safety flags side by side (tap a row for the full monograph)",
      "Filters are grouped chips in a panel pinned under the search row (closed on phones, open on larger screens), with active-filter chips and a Clear button",
      "Key to symbols explains every chip and mark in the lists",
      "Indigo marks anything switched on (filters, selected drugs, Compare); drug cards and rows open the monograph when tapped",
      "Donate button (heart) in the header opens a PromptPay QR pop-up",
      "References moved from a guide tile to a collapsible list at the bottom of the page, numbered, with what each reference is used for",
      "New Drug Allergy & Rash guide: which reactions mean stop the drug (Table 5.2), what to do for each kind of skin reaction, how to restart drugs one at a time, what to do about allergy in drug-resistant regimens, and drug rechallenge and oral desensitization protocols (rifampin, ethambutol, isoniazid, general) with dose tables. The rapid 5-day desensitization (all four first-line drugs, immediate-type reactions) is from a 2024 peer-reviewed study (World Allergy Organ J) and the single-drug protocols and rechallenge table from a 1998 US TB clinic guideline; neither is the Thai guideline and each is labelled as such; every block has a page source",
      "Sources button in every guide window and drug monograph shows where each block's facts come from: the table, chart or section and page of the NTP 2021 guideline, read from the PDF. A fact the guideline does not state says \"No source recorded\"; second-line doses from Table 6.6 are marked as not text-checked",
      "The guide opens in English and Thai is one tap away (the choice is remembered); Esc or a tap outside closes a window; windows and icon buttons are labelled for screen readers"
    ],
    featuresTh: [
      "ส่วนหัว ปุ่มคู่มือ และแถบเครื่องมือเหมือนคู่มือยาพ่นขยายหลอดลม: ปุ่มคู่มือสีอ่อน ปุ่มเวอร์ชัน/ภาษา/ธีม และปุ่มค้นหาบนมือถือที่ขยายเต็มแถวเมื่อแตะ",
      "มุมมองแบบตารางใหม่ คอลัมน์ชื่อยาอยู่กับที่: กลุ่มยา ขนาดผู้ใหญ่และเด็ก ไต ตับ การตั้งครรภ์ และข้อควรระวังเรียงเทียบกัน (แตะแถวเพื่อดูข้อมูลฉบับเต็ม)",
      "ตัวกรองเป็นกลุ่มปุ่มในแผงที่ปักไว้ใต้แถวค้นหา (ปิดไว้บนมือถือ เปิดไว้บนจอใหญ่) พร้อมป้ายตัวกรองที่ใช้อยู่และปุ่มล้าง",
      "คำอธิบายสัญลักษณ์ อธิบายทุกป้ายและเครื่องหมายในรายการยา",
      "สีคราม (indigo) แทนสิ่งที่เปิดใช้งาน (ตัวกรอง ยาที่เลือก เปรียบเทียบ) แตะการ์ดหรือแถวยาเพื่อเปิดข้อมูลฉบับเต็ม",
      "ปุ่มสนับสนุน (รูปหัวใจ) ที่ส่วนหัวเปิดหน้าต่าง QR PromptPay",
      "เอกสารอ้างอิงย้ายจากปุ่มคู่มือไปเป็นรายการพับได้ท้ายหน้า มีเลขลำดับและบอกว่าใช้สำหรับอะไร",
      "คู่มือใหม่ การแพ้ยา & ผื่น: ปฏิกิริยาแบบใดต้องหยุดยา (ตาราง 5.2) การดูแลผื่นแต่ละแบบ การเริ่มยาใหม่ทีละตัว และการแพ้ยาในสูตรวัณโรคดื้อยา และขั้นตอนทดสอบยาซ้ำและ oral desensitization (rifampin, ethambutol, isoniazid และแบบทั่วไป) พร้อมตารางขนาดยา desensitization แบบเร็ว 5 วัน (ยาแนวที่หนึ่งครบ 4 ขนาน ปฏิกิริยาแบบ immediate) มาจากการศึกษาที่ตีพิมพ์ปี 2024 (World Allergy Organ J) ส่วนโปรโตคอลทีละยาและตารางทดสอบยาซ้ำมาจากแนวทางของคลินิกวัณโรคในสหรัฐฯ ปี 1998 ทั้งสองไม่ใช่แนวทางของไทย และระบุไว้ชัดเจน ทุกกล่องมีแหล่งอ้างอิงเลขหน้า",
      "ปุ่มแหล่งอ้างอิงในทุกหน้าต่างแนวทางและข้อมูลยา แสดงที่มาของข้อมูลแต่ละกล่อง: ตาราง แผนภูมิ หรือข้อ และเลขหน้าของแนวทาง NTP 2021 ที่อ่านเทียบกับไฟล์ PDF ข้อมูลที่แนวทางไม่ได้ระบุจะแสดงว่า ยังไม่มีแหล่งอ้างอิงที่บันทึกไว้ และขนาดยาแนวที่สองจากตาราง 6.6 ระบุว่ายังไม่ได้ตรวจตัวเลข",
      "เปิดมาเป็นภาษาอังกฤษและสลับเป็นภาษาไทยได้ทันที (จำค่าที่เลือกไว้) กด Esc หรือแตะนอกหน้าต่างเพื่อปิด และหน้าต่างกับปุ่มไอคอนมีชื่อสำหรับโปรแกรมอ่านหน้าจอ"
    ]
  },
  {
    version: "1.1.0",
    date: "October 19, 2026",
    dateTh: "19 ตุลาคม 2569",
    features: [
      "Guide windows and drug monographs are split into colour-coded blocks that fold (tap a header); fold state is remembered",
      "Collapse all / Expand all button in each guide window header",
      "Result banners (stop drugs, restart regimen, regimen eligibility) always stay visible"
    ],
    featuresTh: [
      "หน้าต่างแนวทางและข้อมูลยาแบ่งเป็นกล่องแยกสีที่ย่อ/ขยายได้ (แตะหัวกล่อง) และจำสถานะไว้",
      "ปุ่มย่อทั้งหมด / ขยายทั้งหมด ที่หัวหน้าต่างแนวทางแต่ละอัน",
      "กล่องผลลัพธ์ (หยุดยา เริ่มรักษาใหม่ ความเหมาะสมของสูตรยา) แสดงตลอด ไม่ถูกย่อ"
    ],
    bugs: [
      "Phone: the search box gets its own full-width row (it was squeezed to a sliver beside sort, view and filter)",
      "Long drug codes (Eto/Pto, Mpm/Ipm) stack on two lines and stay inside their badge",
      "Version badge now opens this changelog",
      "Phone list view: dose and Thai names stay inside the row (dose shows two lines, full text in the monograph)",
      "Dark theme: lightly tinted boxes (weight bands, dose tiles, severe reactions) no longer stay pale behind light text",
      "Header names the source guideline as 'Based on'; wider side margin on phones"
    ],
    bugsTh: [
      "มือถือ: ช่องค้นหาอยู่แถวเต็มความกว้างของตัวเอง (เดิมถูกบีบจนแคบมากข้างปุ่มเรียง มุมมอง และตัวกรอง)",
      "รหัสยาที่ยาว (Eto/Pto, Mpm/Ipm) แสดงเป็นสองบรรทัด ไม่ล้นกรอบ",
      "ปุ่มเวอร์ชันเปิดบันทึกการเปลี่ยนแปลงนี้",
      "มุมมองรายการบนมือถือ: ขนาดยาและชื่อภาษาไทยไม่ล้นแถว (ขนาดยาแสดงสองบรรทัด ข้อความเต็มดูได้ในข้อมูลฉบับเต็ม)",
      "ธีมมืด: กล่องสีอ่อน (ช่วงน้ำหนัก ขนาดยา อาการรุนแรง) ไม่ซีดจนอ่านตัวอักษรไม่ออก",
      "ส่วนหัวระบุแนวทางที่ใช้อ้างอิงชัดเจน (อ้างอิงจาก) และขอบด้านข้างบนมือถือกว้างขึ้น"
    ]
  },
  {
    version: "1.0.0",
    date: "October 15, 2026",
    dateTh: "15 ตุลาคม 2569",
    features: [
      "Drug cards and list for 17 TB drugs (NTP 2021) with full monographs and side-by-side compare",
      "Guides: MDR/RR-TB regimen wizard, DS-TB standard regimen, DILI management, dose calculator, missed doses, special populations, TB preventive therapy, references",
      "Thai / English, light / dark theme"
    ],
    featuresTh: [
      "การ์ดและรายการยาวัณโรค 17 ชนิด (NTP 2564) พร้อมข้อมูลยาฉบับเต็มและการเปรียบเทียบยา",
      "แนวทาง: ตัวช่วยเลือกสูตร MDR/RR-TB, สูตรมาตรฐาน DS-TB, การจัดการตับอักเสบจากยา, คำนวณขนาดยา, การขาดยา, กลุ่มพิเศษ, การรักษาวัณโรคระยะแฝง, แนวทางอ้างอิง",
      "ภาษาไทย / อังกฤษ, ธีมสว่าง / มืด"
    ]
  }
];

function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('tb-guide-lang');
      if (saved === 'en' || saved === 'th') return saved;
    } catch (e) {}
    return 'en'; // English is the main language; Thai is the switchable second language
  });

  const toggleLang = () => {
    const next = lang === 'th' ? 'en' : 'th';
    setLang(next);
    try { localStorage.setItem('tb-guide-lang', next); } catch (e) {}
  };

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('tb-guide-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    const stamped = document.documentElement.getAttribute('data-theme');
    if (stamped === 'light' || stamped === 'dark') return stamped;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem('tb-guide-theme', theme); } catch (e) {}
  }, [theme]);

  const toggleTheme = () => {
    const root = document.documentElement;
    root.classList.add('theme-fade');
    setTimeout(() => root.classList.remove('theme-fade'), 350); // colours cross-fade only while switching
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const t = TRANSLATIONS[lang];
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  // Search & Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroups, setSelectedGroups] = useState([]); // FLD, Group A, Group B, Group C, TPT
  const [selectedToxicities, setSelectedToxicities] = useState([]); // hepatotoxic, qt-prolong, etc.
  const [renalOnly, setRenalOnly] = useState(false);
  const [nlemLists, setNlemLists] = useState([]); // NLEM 2569 list types: b, s, ex
  const [sortOrder, setSortOrder] = useState('group');
  // Phone width (below 640 px): list view, short labels, filter panel closed
  const [narrow, setNarrow] = useState(() => window.innerWidth < 640);
  useEffect(() => {
    const on = () => setNarrow(window.innerWidth < 640);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const [viewMode, setViewMode] = useState(() => (window.innerWidth < 640 ? 'list' : 'grid')); // grid | list | table
  const [filtersOpen, setFiltersOpen] = useState(() => window.innerWidth >= 640);
  const [fbOpening, setFbOpening] = useState(false); // first 300 ms after the panel opens, so it can grow smoothly
  React.useLayoutEffect(() => { if (!fbOpening) return; const el = document.getElementById('filter-bar'); if (el) el.style.setProperty('--fbh', el.scrollHeight + 'px'); }, [fbOpening]);
  // Phones: the search box is a magnifier button until tapped; it closes again when focus leaves it (the text stays)
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef(null);
  useEffect(() => {
    if (!searchOpen) return;
    if (searchRef.current) searchRef.current.focus();
    const outside = (e) => { if (!e.target.closest('[data-search-box]')) setSearchOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [searchOpen]);
  // The pinned bar (guides + search row) changes height with width and language; the filter panel pins under it
  const barRef = useRef(null);
  const [barH, setBarH] = useState(96);
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const measure = () => setBarH(Math.round(el.getBoundingClientRect().height));
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Selection / Compare State
  const [compareList, setCompareList] = useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  // Modals State
  const [detailDrug, setDetailDrug] = useState(null);
  const [isRegimenOpen, setIsRegimenOpen] = useState(false);
  const [isFollowupOpen, setIsFollowupOpen] = useState(false);
  const [isDiliModalOpen, setIsDiliModalOpen] = useState(false);
  const [isMissedModalOpen, setIsMissedModalOpen] = useState(false);
  const [isSpecialModalOpen, setIsSpecialModalOpen] = useState(false);
  const [isTptModalOpen, setIsTptModalOpen] = useState(false);
  const [isAllergyModalOpen, setIsAllergyModalOpen] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);
  const [isLegendOpen, setIsLegendOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg, ms = 3500) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), ms);
  };

  // Escape closes the topmost open overlay
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (detailDrug) setDetailDrug(null);
      else if (isLegendOpen) setIsLegendOpen(false);
      else if (isCompareModalOpen) setIsCompareModalOpen(false);
      else if (isChangelogOpen) setIsChangelogOpen(false);
      else if (isDisclaimerOpen) setIsDisclaimerOpen(false);
      else if (isRegimenOpen) setIsRegimenOpen(false);
      else if (isFollowupOpen) setIsFollowupOpen(false);
      else if (isDiliModalOpen) setIsDiliModalOpen(false);
      else if (isMissedModalOpen) setIsMissedModalOpen(false);
      else if (isSpecialModalOpen) setIsSpecialModalOpen(false);
      else if (isTptModalOpen) setIsTptModalOpen(false);
      else if (isAllergyModalOpen) setIsAllergyModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailDrug, isLegendOpen, isCompareModalOpen, isChangelogOpen, isDisclaimerOpen, isRegimenOpen, isFollowupOpen, isDiliModalOpen, isMissedModalOpen, isSpecialModalOpen, isTptModalOpen, isAllergyModalOpen]);

  // Compare toggling
  const toggleCompare = (drug) => {
    if (compareList.some(d => d.id === drug.id)) {
      setCompareList(compareList.filter(d => d.id !== drug.id));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, drug]);
    } else {
      showToast(lang === 'th' ? 'สามารถเปรียบเทียบได้สูงสุด 3 ขนานพร้อมกัน' : 'You can compare up to 3 drugs at once');
    }
  };

  // Filter count
  const activeFilterCount = (selectedGroups.length > 0 ? 1 : 0) +
    (selectedToxicities.length > 0 ? 1 : 0) +
    (renalOnly ? 1 : 0) +
    (nlemLists.length > 0 ? 1 : 0);

  const clearAllFilters = () => {
    setSelectedGroups([]);
    setSelectedToxicities([]);
    setRenalOnly(false);
    setNlemLists([]);
    setSearchTerm('');
  };

  // Filtered & Sorted Drugs
  const filteredDrugs = useMemo(() => {
    let list = [...DRUGS_DATA];

    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.nameTh.toLowerCase().includes(q) ||
        d.brandNamesTh.toLowerCase().includes(q) ||
        d.mechanism.toLowerCase().includes(q) ||
        (d.mechanismTh && d.mechanismTh.toLowerCase().includes(q)) ||
        d.adverseReactions.common.some(r => r.toLowerCase().includes(q)) ||
        d.adverseReactions.severe.some(r => r.toLowerCase().includes(q)) ||
        (d.adverseReactions.commonTh && d.adverseReactions.commonTh.some(r => r.toLowerCase().includes(q))) ||
        (d.adverseReactions.severeTh && d.adverseReactions.severeTh.some(r => r.toLowerCase().includes(q)))
      );
    }

    if (selectedGroups.length > 0) {
      list = list.filter(d => selectedGroups.includes(d.whoGroup));
    }

    if (selectedToxicities.length > 0) {
      list = list.filter(d => selectedToxicities.every(tag => d.tags.includes(tag)));
    }

    if (renalOnly) {
      list = list.filter(d => d.tags.includes('renal-adjust'));
    }

    if (nlemLists.length > 0) {
      list = list.filter(d => NLEM[d.id] && nlemLists.includes(NLEM[d.id].list));
    }

    // Sorting
    list.sort((a, b) => {
      if (sortOrder === 'nameAsc') return a.name.localeCompare(b.name);
      if (sortOrder === 'nameDesc') return b.name.localeCompare(a.name);
      if (sortOrder === 'hepato') {
        const aH = a.tags.includes('hepatotoxic') ? 1 : 0;
        const bH = b.tags.includes('hepatotoxic') ? 1 : 0;
        return bH - aH;
      }
      if (sortOrder === 'qt') {
        const aQ = a.tags.includes('qt-prolong') ? 1 : 0;
        const bQ = b.tags.includes('qt-prolong') ? 1 : 0;
        return bQ - aQ;
      }
      // default: group order (FLD -> Group A -> Group B -> Group C -> TPT)
      const groupRank = { 'FLD': 1, 'Group A': 2, 'Group B': 3, 'Group C': 4, 'BPaL': 5, 'TPT': 6 };
      const rankDiff = (groupRank[a.whoGroup] || 99) - (groupRank[b.whoGroup] || 99);
      if (rankDiff !== 0) return rankDiff;
      return a.name.localeCompare(b.name);
    });

    return list;
  }, [searchTerm, selectedGroups, selectedToxicities, renalOnly, nlemLists, sortOrder]);

  const activeChips = [
    ...selectedGroups.map(g => ({ key: 'g-' + g, label: t[GROUP_FILTERS.find(x => x.id === g).key].split(' (')[0], clear: () => setSelectedGroups(prev => prev.filter(x => x !== g)) })),
    ...selectedToxicities.map(tag => ({ key: 't-' + tag, label: t[TOX_FILTERS.find(x => x.tag === tag).key], clear: () => setSelectedToxicities(prev => prev.filter(x => x !== tag)) })),
    ...(renalOnly ? [{ key: 'renal', label: t.filterRenalYes, clear: () => setRenalOnly(false) }] : []),
    ...nlemLists.map(l => ({ key: 'n-' + l, label: 'NLEM ' + l, clear: () => setNlemLists(prev => prev.filter(x => x !== l)) }))
  ];

  return (
    <LangCtx.Provider value={lang}>
    <div id="main-app-container" className="min-h-screen bg-slate-100 p-2 sm:p-4 md:p-8 font-sans text-slate-900 pb-36 text-sm md:text-base w-full relative">

      {/* Custom Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[100] w-max max-w-[calc(100vw-1rem)] animate-in fade-in slide-in-from-top-5">
          <div className="bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700">
            <span className="font-bold text-sm min-w-0 break-words">{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="text-slate-500 hover:text-white transition-colors shrink-0">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Compare Floating Banner */}
      {compareList.length > 0 && (
        <div style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom, 0px))", paddingLeft: "max(0.5rem, env(safe-area-inset-left, 0px))", paddingRight: "max(0.5rem, env(safe-area-inset-right, 0px))" }} className="fixed bottom-0 left-0 right-0 p-2 z-40 flex justify-center animate-in slide-in-from-bottom-5 print:hidden">
          <div className="bg-slate-900 text-white px-3 py-2.5 rounded-2xl shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-2.5 w-full max-w-4xl border border-slate-700">
            <div className="flex items-center gap-2 min-w-0 w-full sm:w-auto">
              <div className="p-1.5 bg-indigo-500/20 text-indigo-300 rounded-lg shrink-0">
                <CompareIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-xs text-white">{compareList.length} / 3</span>
                  <span className="text-[11px] text-slate-300 font-medium truncate">
                    {compareList.map(m => m.code).join(' + ')}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  {compareList.map(m => m.name).join(', ')}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 w-full sm:w-auto justify-end">
              <button
                onClick={() => setCompareList([])}
                className="text-slate-400 hover:text-white px-2 py-1 text-xs font-semibold transition-colors"
              >
                {t.clearSelection}
              </button>
              <button
                onClick={() => setIsCompareModalOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-1.5 rounded-xl font-bold transition-all shadow-sm text-xs flex items-center gap-1.5 active:scale-95 cursor-pointer"
              >
                <CompareIcon className="w-3.5 h-3.5" />
                <span>{t.compareBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="max-w-6xl mx-auto relative pt-10 md:pt-0">

        {/* Top Right Controls: same order and look as the Bronchodilator guide (version, language, theme) */}
        <div className="absolute top-0 right-0 flex items-center gap-1.5 md:gap-2 z-20 print:hidden" data-top-controls>
          <button
            onClick={() => setIsChangelogOpen(true)}
            title={t.changelogTitle}
            aria-label={`${t.changelogTitle} v${changelogData[0].version}`}
            className="text-[10px] font-bold text-slate-500 bg-white shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 flex items-center gap-1.5 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200 transition-all cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            v{changelogData[0].version}
          </button>
          <DonateButton isTh={lang === 'th'} />
          <button
            onClick={toggleLang}
            className="text-[10px] md:text-xs font-bold text-slate-700 bg-white shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 flex items-center gap-1.5 hover:bg-slate-50 transition-all cursor-pointer"
          >
            {t.langToggle}
          </button>
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.themeLight : t.themeDark}
            title={theme === 'dark' ? t.themeLight : t.themeDark}
            className="w-7 h-7 text-slate-600 bg-white shadow-sm rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:text-slate-700 transition-all cursor-pointer"
          >
            {theme === 'dark' ? <SunIcon className="w-3.5 h-3.5" /> : <MoonIcon className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* App Header: one-line title on phones, credit and disclaimer link below */}
        <header className="mb-3 md:mb-4">
          <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-800 mb-1 md:mb-2 leading-tight sm:pr-32 md:pr-48">
            {t.appTitle}
          </h1>
          <p className="hidden sm:block text-xs md:text-sm text-slate-600">{t.appSubtitle}</p>
          <p className="text-[10px] md:text-xs font-medium text-slate-600 sm:mt-1">{t.basedOn} {narrow ? t.guidelineShort : t.guidelineCitation}</p>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 sm:block">
            <p className="text-[10px] md:text-xs font-semibold text-indigo-600 sm:mt-1">Made by Warodom Phaenthong, M.D.</p>
            <button
              onClick={() => setIsDisclaimerOpen(true)}
              aria-haspopup="dialog"
              className="block sm:mt-1 text-[11px] md:text-xs font-semibold text-amber-700 hover:underline print:hidden cursor-pointer"
            >
              {t.disclaimerBtn}
            </button>
          </div>
        </header>

        {/* Guides and search row: always pinned */}
        <div ref={barRef} style={{ top: "env(safe-area-inset-top, 0px)" }} className="sticky z-30 pt-2 pb-2 md:pt-3 md:pb-2.5 -mt-2 md:-mt-3 bg-slate-100/95 backdrop-blur-md print:hidden" data-search-bar>
          {/* Guides: soft-tint tiles; icon tiles with short names on phones */}
          <div className="grid grid-cols-3 gap-1 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:gap-2 print:hidden w-full mb-2" data-guide-buttons>
            {[
              { id: 'regimen', label: t.guideRegimen, short: t.guideRegimenShort, tone: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700', icon: ShieldCheck, action: () => setIsRegimenOpen(true) },
              { id: 'followup', label: t.guideFollowup, short: t.guideFollowupShort, tone: 'bg-cyan-50 hover:bg-cyan-100 border-cyan-200 text-cyan-700', icon: CalendarCheck, action: () => setIsFollowupOpen(true) },
              { id: 'dili', label: t.guideDili, short: t.guideDiliShort, tone: 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-700', icon: AlertTriangle, action: () => setIsDiliModalOpen(true) },
              { id: 'allergy', label: t.guideAllergy, short: t.guideAllergyShort, tone: 'bg-pink-50 hover:bg-pink-100 border-pink-200 text-pink-700', icon: Stethoscope, action: () => setIsAllergyModalOpen(true) },
              { id: 'special', label: t.guideSpecial, short: t.guideSpecialShort, tone: 'bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-700', icon: UserCheck, action: () => setIsSpecialModalOpen(true) },
              { id: 'missed', label: t.guideMissed, short: t.guideMissedShort, tone: 'bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-700', icon: RefreshCw, action: () => setIsMissedModalOpen(true) },
              { id: 'tpt', label: t.guideTpt, short: t.guideTptShort, tone: 'bg-teal-50 hover:bg-teal-100 border-teal-200 text-teal-700', icon: PillIcon, action: () => setIsTptModalOpen(true) }
            ].map(item => (
              <button
                key={item.id}
                onClick={item.action}
                data-guide={item.id}
                aria-label={item.label}
                title={item.label}
                className={`flex flex-col sm:flex-row min-w-0 sm:flex-grow-0 items-center justify-center gap-0.5 sm:gap-1.5 md:gap-2 ${item.tone} border px-0.5 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-lg font-bold shadow-sm transition-all active:scale-95 text-xs md:text-sm cursor-pointer`}
              >
                <item.icon className="w-4 h-4 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 shrink-0" />
                <span className="text-[10px] leading-[1.15] text-center sm:text-[length:inherit] sm:leading-normal sm:whitespace-nowrap min-w-0 max-w-full break-words">
                  {narrow ? item.short : item.label}
                </span>
              </button>
            ))}
          </div>

          {/* Search + Sort + View Mode + Filters. Phones: the search is a magnifier button until tapped */}
          <div className="flex gap-2 md:gap-3 w-full h-9 md:h-10">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label={t.searchOpen}
              title={t.searchOpen}
              aria-expanded={searchOpen}
              data-search-open
              className={`${searchOpen ? 'hidden' : 'flex sm:hidden'} shrink-0 h-full w-9 items-center justify-center rounded-lg border shadow-sm transition-colors cursor-pointer ${searchTerm !== '' ? 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-500' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              <Search className="w-4 h-4" />
            </button>
            <div className={`${searchOpen ? 'block flex-1' : 'hidden sm:block'} relative min-w-0 sm:flex-none sm:w-[45%] md:w-[35%] lg:w-1/3 h-full`} data-search-box>
              <input
                ref={searchRef}
                type="text"
                aria-label={t.searchOpen}
                placeholder={narrow ? t.searchPlaceholderShort : t.searchPlaceholder}
                className="w-full h-full pl-3 pr-9 md:pl-4 md:pr-10 rounded-lg border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-base sm:text-xs md:text-sm transition-shadow"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onBlur={() => setSearchOpen(false)}
                onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
              />
              <Search className="hidden sm:block absolute right-2.5 md:right-3 top-1/2 -translate-y-1/2 text-slate-500 w-3.5 h-3.5 md:w-4 md:h-4 pointer-events-none" />
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => { setSearchTerm(''); setSearchOpen(false); if (searchRef.current) searchRef.current.blur(); }}
                aria-label={t.searchClose}
                title={t.searchClose}
                data-search-close
                className="flex sm:hidden absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Sort */}
            <div className={`${searchOpen ? 'hidden sm:block' : 'block'} relative flex-1 min-w-0 sm:basis-auto h-full`} data-sort>
              <div className="absolute inset-y-0 left-0 pl-2 sm:pl-2.5 flex items-center pointer-events-none">
                <SortIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-slate-500" />
              </div>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                aria-label={t.sortLabel}
                className="w-full h-full pl-6 pr-1 sm:pl-8 sm:pr-6 rounded-lg border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-slate-600 text-[11px] md:text-xs font-bold appearance-none cursor-pointer"
              >
                <option value="group">{t.sortGroup}</option>
                <option value="nameAsc">{t.sortNameAsc}</option>
                <option value="nameDesc">{t.sortNameDesc}</option>
                <option value="hepato">{t.sortHepato}</option>
                <option value="qt">{t.sortQt}</option>
              </select>
            </div>

            {/* View Mode: grid, list, table; the one in use shows its name */}
            <div className={`${searchOpen ? 'hidden sm:flex' : 'flex'} bg-white rounded-lg border border-slate-200 p-0.5 shadow-sm shrink-0 items-center h-full`}>
              {[
                ['grid', t.gridView, LayoutGrid],
                ['list', t.listView, ListIcon],
                ['table', t.tableView, TableIcon]
              ].map(([mode, label, Icon]) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`h-full px-2 md:px-2.5 rounded-md transition-colors flex items-center justify-center cursor-pointer ${viewMode === mode ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-600'}`}
                  aria-label={label}
                  title={label}
                  aria-pressed={viewMode === mode}
                  data-view={mode}
                >
                  <Icon className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  {viewMode === mode && <span className="hidden sm:inline ml-1.5 text-[10px] font-bold whitespace-nowrap">{label}</span>}
                </button>
              ))}
            </div>

            {/* Filters: indigo while any filter is on, so a closed panel still says filters apply */}
            <button
              onClick={() => { if (!filtersOpen) { setFbOpening(true); setTimeout(() => setFbOpening(false), 300); } setFiltersOpen(v => !v); }}
              aria-expanded={filtersOpen}
              aria-controls="filter-bar"
              aria-label={t.filtersBtn}
              title={t.filtersBtn}
              data-filters-toggle
              className={`shrink-0 h-full px-2 md:px-3 rounded-lg border shadow-sm flex items-center gap-1 md:gap-1.5 text-[10px] md:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${activeFilterCount > 0 ? 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-500' : filtersOpen ? 'bg-slate-100 border-slate-300 text-slate-900' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 md:w-3.5 md:h-3.5" aria-hidden="true"><path d="M3 5h18l-7 8.5V19l-4 2v-7.5z" /></svg>
              <span className="max-[359px]:hidden">{t.filtersBtn}</span>
              {activeFilterCount > 0 && <span className="tabular-nums" data-filter-count>{activeFilterCount}</span>}
            </button>
          </div>
        </div>

        {/* Filter panel: pinned under the search row. Open by default on tablet and desktop, closed on phones; on phones it scrolls inside if tall */}
        <div
          id="filter-bar"
          className={`${filtersOpen ? 'flex' : 'hidden'} ${fbOpening ? 'fb-opening' : ''} sticky z-20 max-h-[70vh] overflow-y-auto sm:max-h-none sm:overflow-visible pb-2 md:pb-3 mb-3 md:mb-4 bg-slate-100/95 backdrop-blur-md border-b border-slate-200/50 print:hidden flex-col gap-2 md:gap-2.5`}
          style={{ top: `calc(${barH - 1}px + env(safe-area-inset-top, 0px))` }}
          data-filter-bar
        >
          {/* Row 1: drug class / line */}
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2 w-full min-w-0" data-filter-row="class">
            <div className="flex flex-wrap bg-white rounded-md border border-slate-200 p-0.5 shadow-sm items-center gap-0.5 min-w-0" role="group" aria-label={t.filterLine}>
              <span className="pl-1 pr-0.5 text-[10px] font-bold text-slate-500 whitespace-nowrap">{t.filterLine}:</span>
              {GROUP_FILTERS.map(g => {
                const on = selectedGroups.includes(g.id);
                const label = t[g.key];
                return (
                  <button
                    key={g.id}
                    onClick={() => setSelectedGroups(prev => on ? prev.filter(x => x !== g.id) : [...prev, g.id])}
                    aria-pressed={on}
                    title={label}
                    className={`h-6 md:h-6 px-1.5 md:px-2 rounded flex items-center justify-center text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${on ? 'bg-indigo-600 text-white shadow-sm' : g.off}`}
                  >
                    {label.split(' (')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* NLEM 2569 list type, beside the class filter (as in the Bronchodilator guide) */}
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2 w-full min-w-0" data-filter-row="nlem">
            <div className="flex flex-wrap bg-white rounded-md border border-slate-200 p-0.5 shadow-sm items-center gap-0.5 min-w-0" role="group" aria-label={t.nlemTitle} title={t.nlemTitle} data-nlem-group>
              <span className="pl-1 pr-0.5 text-[10px] font-bold text-slate-500 whitespace-nowrap">{t.nlemFilter}:</span>
              {['b', 's', 'ex'].map(l => {
                const on = nlemLists.includes(l);
                return (
                  <button key={l} onClick={() => setNlemLists(prev => on ? prev.filter(x => x !== l) : [...prev, l])} aria-pressed={on} title={t.nlemLabel[l]}
                    className={`h-6 px-1.5 md:px-2 rounded flex items-center justify-center gap-1 text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${on ? 'bg-indigo-600 text-white shadow-sm' : l === 'b' ? 'text-emerald-700 hover:bg-emerald-50' : l === 's' ? 'text-sky-700 hover:bg-sky-50' : 'text-amber-700 hover:bg-amber-50'}`}>
                    {on && <Check className="w-2.5 h-2.5 md:w-3 md:h-3" />}<span>{l} · {t.nlemShort[l]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: organ toxicity and kidney */}
          <div className="flex flex-wrap items-center gap-1.5 md:gap-2 w-full min-w-0" data-filter-row="safety">
            <div className="flex flex-wrap bg-white rounded-md border border-slate-200 p-0.5 shadow-sm items-center gap-0.5 min-w-0" role="group" aria-label={t.filterToxicity}>
              <span className="pl-1 pr-0.5 text-[10px] font-bold text-slate-500 whitespace-nowrap">{t.filterToxicity}:</span>
              {TOX_FILTERS.map(tox => {
                const on = selectedToxicities.includes(tox.tag);
                return (
                  <button
                    key={tox.tag}
                    onClick={() => setSelectedToxicities(prev => on ? prev.filter(x => x !== tox.tag) : [...prev, tox.tag])}
                    aria-pressed={on}
                    className={`h-6 px-1.5 md:px-2 rounded flex items-center justify-center gap-1 text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${on ? 'bg-indigo-600 text-white shadow-sm' : tox.off}`}
                  >
                    <tox.icon className="w-2.5 h-2.5 md:w-3 md:h-3" />
                    <span>{t[tox.key]}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex bg-white rounded-md border border-slate-200 p-0.5 shadow-sm shrink-0 items-center gap-0.5">
              <button
                onClick={() => setRenalOnly(!renalOnly)}
                aria-pressed={renalOnly}
                className={`h-6 px-1.5 md:px-2 rounded flex items-center justify-center gap-1 text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${renalOnly ? 'bg-indigo-600 text-white shadow-sm' : 'text-cyan-700 hover:bg-cyan-50'}`}
              >
                <ActivityIcon className="w-2.5 h-2.5 md:w-3 md:h-3" />
                <span>{t.filterRenalYes}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results: active-filter chips, count and the Key button */}
        <div className="mb-3 flex flex-col gap-2 print:hidden">
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-1.5" data-active-filters>
              {activeChips.map(c => (
                <button
                  key={c.key}
                  onClick={c.clear}
                  aria-label={`${t.removeFilter}: ${c.label}`}
                  className="inline-flex items-center gap-1 rounded border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-[10px] font-bold px-1.5 py-0.5 cursor-pointer"
                >
                  <span className="break-words min-w-0">{c.label}</span><X className="w-3 h-3 shrink-0 opacity-60" />
                </button>
              ))}
              <button onClick={clearAllFilters} className="text-[11px] font-bold text-indigo-600 hover:underline px-1 cursor-pointer">{t.filtersClear}</button>
            </div>
          )}
          <div className="flex items-start justify-between gap-2">
            <div className="text-[11px] md:text-xs text-slate-600 min-w-0 pt-0.5" aria-live="polite">
              {lang === 'th' ? (
                <span>แสดงยา <span className="font-bold text-slate-800 tabular-nums">{filteredDrugs.length}</span> จากทั้งหมด {DRUGS_DATA.length} ขนาน</span>
              ) : (
                <span>Showing <span className="font-bold text-slate-800 tabular-nums">{filteredDrugs.length}</span> of {DRUGS_DATA.length} medicines</span>
              )}
              {compareList.length > 0 && (
                <span className="text-slate-600"> · {compareList.length} / 3 {t.selectedCount}</span>
              )}
            </div>
            <button
              onClick={() => setIsLegendOpen(true)}
              data-legend-btn
              title={t.legendTitle}
              aria-haspopup="dialog"
              className="shrink-0 inline-flex items-center gap-1 h-6 md:h-7 px-2 rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 shadow-sm text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3" aria-hidden="true"><circle cx="12" cy="12" r="9.5" /><path d="M9.3 9.2a2.8 2.8 0 1 1 4 2.6c-.8.5-1.3 1-1.3 2" /><path d="M12 17.2h.01" /></svg>
              {t.legendBtn}
            </button>
          </div>
        </div>

        {/* Drug Listing: grid, list or table */}
        {filteredDrugs.length === 0 ? (
          <div className="py-12 md:py-16 text-center text-slate-500 bg-white rounded-xl md:rounded-2xl border border-slate-200 border-dashed print:hidden">
            <PillIcon className="w-8 h-8 md:w-10 md:h-10 text-slate-300 mx-auto mb-3 md:mb-4" />
            <p className="text-base md:text-lg font-medium">
              {lang === 'th' ? 'ไม่พบข้อมูลยาที่ตรงกับการค้นหาหรือตัวกรอง' : 'No anti-TB medicines found'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {lang === 'th' ? 'ลองเปลี่ยนคำค้นหา หรือกดล้างตัวกรองทั้งหมด' : 'Try clearing filters or searching another keyword'}
            </p>
            <button onClick={clearAllFilters} className="mt-3 px-4 py-2 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold cursor-pointer">
              {t.filtersClear}
            </button>
          </div>
        ) : viewMode === 'table' ? (
          <div data-view-area="table">
            <p className="text-[11px] text-slate-600 mb-2 print:hidden">{t.tableHint}</p>
            <DrugTable
              drugs={filteredDrugs}
              lang={lang}
              t={t}
              compareList={compareList}
              onToggleSelect={toggleCompare}
              onOpen={(d) => setDetailDrug(d)}
            />
          </div>
        ) : (
          <div data-view-area={viewMode} className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5' : 'flex flex-col gap-2 md:gap-3'}>
            {filteredDrugs.map(drug => {
              const Item = viewMode === 'grid' ? DrugCard : DrugListRow;
              return (
                <Item
                  key={drug.id}
                  drug={drug}
                  lang={lang}
                  t={t}
                  isSelected={compareList.some(d => d.id === drug.id)}
                  onToggleSelect={() => toggleCompare(drug)}
                  onOpenMonograph={() => setDetailDrug(drug)}
                />
              );
            })}
          </div>
        )}

        <ReferencesSection lang={lang} t={t} />

      </div>

      {/* --- ALL CLINICAL MODALS --- */}

      {/* 1. Drug Monograph Modal */}
      {detailDrug && (
        <DrugMonographModal
          drug={detailDrug}
          lang={lang}
          t={t}
          onClose={() => setDetailDrug(null)}
          isSelected={compareList.some(d => d.id === detailDrug.id)}
          onToggleSelect={() => toggleCompare(detailDrug)}
        />
      )}

      {/* 2. Drug Compare Modal */}
      {isCompareModalOpen && (
        <DrugCompareModal
          list={compareList}
          lang={lang}
          t={t}
          onClose={() => setIsCompareModalOpen(false)}
          onRemove={(id) => setCompareList(prev => prev.filter(x => x.id !== id))}
        />
      )}

      {/* 3. TB Regimens: DS-TB / MDR-TB + dose calculator */}
      {isRegimenOpen && (
        <RegimenModal
          lang={lang}
          t={t}
          onClose={() => setIsRegimenOpen(false)}
        />
      )}

      {isFollowupOpen && (
        <FollowUpModal
          lang={lang}
          t={t}
          onClose={() => setIsFollowupOpen(false)}
        />
      )}

      {/* 5. DILI & Re-challenge Calculator Modal */}
      {isDiliModalOpen && (
        <DiliModal
          lang={lang}
          t={t}
          onClose={() => setIsDiliModalOpen(false)}
        />
      )}

      {/* 7. Treatment Interruption / Defaulters Modal (Plan 5.1) */}
      {isMissedModalOpen && (
        <MissedDoseModal
          lang={lang}
          t={t}
          onClose={() => setIsMissedModalOpen(false)}
        />
      )}

      {/* 8. Special Clinical Populations Modal (Renal, Liver, Pregnancy, HIV) */}
      {isSpecialModalOpen && (
        <SpecialPopModal
          lang={lang}
          t={t}
          onClose={() => setIsSpecialModalOpen(false)}
        />
      )}

      {/* 9. LTBI / TPT Regimen Guide Modal */}
      {isTptModalOpen && (
        <TptModal
          lang={lang}
          t={t}
          onClose={() => setIsTptModalOpen(false)}
        />
      )}

      {/* 10. Guidelines & References Modal */}
      {isAllergyModalOpen && <AllergyModal lang={lang} t={t} onClose={() => setIsAllergyModalOpen(false)} />}

      {/* 11. Clinical Practice Disclaimer Modal */}
      {isLegendOpen && <LegendModal lang={lang} t={t} onClose={() => setIsLegendOpen(false)} />}

      {isChangelogOpen && (
        <ChangelogModal lang={lang} t={t} onClose={() => setIsChangelogOpen(false)} />
      )}

      {isDisclaimerOpen && (
        <DisclaimerModal
          lang={lang}
          t={t}
          onClose={() => setIsDisclaimerOpen(false)}
        />
      )}

    </div>
    </LangCtx.Provider>
  );
}

// Text colour for a drug badge: white when it reads on the badge colour, near-black when it does not
function badgeFg(hex) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  const L = 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  return 1.05 / (L + 0.05) >= 4.5 ? '#ffffff' : '#0f172a';
}

// --- Shared look for the drug list: class chips, filter definitions, safety flags (Bedside UI soft tints) ---
const WHO_STYLE = {
  'FLD': 'bg-blue-100 text-blue-800 border-blue-200',
  'Group A': 'bg-rose-100 text-rose-800 border-rose-200',
  'Group B': 'bg-pink-100 text-pink-800 border-pink-200',
  'Group C': 'bg-amber-100 text-amber-800 border-amber-200',
  'TPT': 'bg-teal-100 text-teal-800 border-teal-200',
  'BPaL': 'bg-slate-200 text-slate-800 border-slate-300'
};
const GROUP_FILTERS = [
  { id: 'FLD', key: 'filterFld', off: 'text-blue-700 hover:bg-blue-50' },
  { id: 'Group A', key: 'filterGroupA', off: 'text-rose-700 hover:bg-rose-50' },
  { id: 'Group B', key: 'filterGroupB', off: 'text-pink-700 hover:bg-pink-50' },
  { id: 'Group C', key: 'filterGroupC', off: 'text-amber-700 hover:bg-amber-50' },
  { id: 'TPT', key: 'filterTpt', off: 'text-teal-700 hover:bg-teal-50' },
  { id: 'BPaL', key: 'filterBpal', off: 'text-slate-700 hover:bg-slate-100' }
];
const TOX_FILTERS = [
  { tag: 'hepatotoxic', key: 'filterHepato', icon: Droplet, off: 'text-amber-700 hover:bg-amber-50', chip: 'bg-amber-50 text-amber-700 border-amber-200', en: 'Hepatotoxic', th: 'พิษต่อตับ', noteEn: 'Can injure the liver. Check AST / ALT.', noteTh: 'อาจทำลายตับ ตรวจ AST / ALT' },
  { tag: 'qt-prolong', key: 'filterQt', icon: HeartPulse, off: 'text-rose-700 hover:bg-rose-50', chip: 'bg-rose-50 text-rose-700 border-rose-200', en: 'QT Risk', th: 'QT ยาวขึ้น', noteEn: 'Can prolong the QT interval. Check ECG and K+ / Mg2+.', noteTh: 'อาจทำให้ QT ยาวขึ้น ตรวจ ECG และ K+ / Mg2+' },
  { tag: 'ototoxic', key: 'filterOtoNephro', icon: EarIcon, off: 'text-purple-700 hover:bg-purple-50', chip: 'bg-purple-50 text-purple-700 border-purple-200', en: 'Ototoxic', th: 'พิษต่อหู', noteEn: 'Can damage hearing and balance. Audiometry and kidney tests.', noteTh: 'อาจทำลายการได้ยินและการทรงตัว ตรวจการได้ยินและไต' },
  { tag: 'neurotoxic', key: 'filterNeuro', icon: ActivityIcon, off: 'text-violet-700 hover:bg-violet-50', chip: 'bg-violet-50 text-violet-700 border-violet-200', en: 'Neuro', th: 'พิษต่อประสาท', noteEn: 'Nerve or mental-state effects. Ask about numbness, mood and seizures.', noteTh: 'ผลต่อระบบประสาทหรือจิตใจ ถามอาการชา อารมณ์ และอาการชัก' },
  { tag: 'myelosuppression', key: 'filterMyelo', icon: ShieldAlert, off: 'text-orange-700 hover:bg-orange-50', chip: 'bg-orange-50 text-orange-700 border-orange-200', en: 'Bone Marrow', th: 'กดไขกระดูก', noteEn: 'Can lower blood counts. Check CBC.', noteTh: 'อาจทำให้เม็ดเลือดต่ำ ตรวจ CBC' },
  { tag: 'ocular', key: 'filterOcular', icon: EyeIcon, off: 'text-teal-700 hover:bg-teal-50', chip: 'bg-teal-50 text-teal-700 border-teal-200', en: 'Ocular', th: 'ตรวจตา', noteEn: 'Can harm the optic nerve. Check vision and colour vision.', noteTh: 'อาจทำลายประสาทตา ตรวจการมองเห็นและการแยกสี' }
];
const RENAL_CHIP = 'bg-cyan-50 text-cyan-700 border-cyan-200';

// --- DrugTable: every drug in one comparable grid. The medicine column stays pinned; the table scrolls inside its own box ---
function DrugTable({ drugs, lang, t, compareList, onToggleSelect, onOpen }) {
  const th = lang === 'th';
  const heads = th
    ? ['ยา', 'กลุ่ม', 'ขนาดผู้ใหญ่', 'ขนาดเด็ก', 'ไต (CrCl < 30 / ฟอกไต)', 'ตับ', 'ตั้งครรภ์', 'ข้อควรระวัง', 'เปรียบเทียบ']
    : ['Medicine', 'Class', 'Adult dose', 'Pediatric dose', 'Renal (CrCl < 30 / HD)', 'Liver', 'Pregnancy', 'Flags', 'Compare'];
  const cell = 'px-2.5 py-2 align-top border-b border-slate-100';
  const clamp = (txt) => <span className="line-clamp-3 break-words" title={txt}>{txt}</span>;
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm" data-table-box>
      <table className="w-full min-w-[1000px] text-left text-xs border-separate border-spacing-0">
        <thead>
          <tr className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
            {heads.map((h, i) => (
              <th key={i} scope="col" className={`bg-slate-50 px-2.5 py-2 border-b border-slate-200 whitespace-nowrap ${i === 0 ? 'sticky left-0 z-10 min-w-[11rem]' : ''} ${i === 2 || i === 3 ? 'min-w-[12rem]' : ''}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {drugs.map((d) => {
            const selected = compareList.some(x => x.id === d.id);
            return (
              <tr
                key={d.id}
                onClick={(e) => { if (e.target.closest('button')) return; onOpen(d); }}
                className="cursor-pointer hover:bg-slate-50"
              >
                <td className={`${cell} sticky left-0 z-10 bg-white min-w-[11rem]`}>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-white text-xs shadow-sm shrink-0" style={{ backgroundColor: d.color, color: badgeFg(d.color) }}>
                      <DrugCode code={d.code} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-slate-900 leading-tight break-words">{d.name}</div>
                    </div>
                  </div>
                </td>
                <td className={cell}>
                  <span className={`text-[10px] font-bold rounded border px-1.5 py-px leading-none whitespace-nowrap ${WHO_STYLE[d.whoGroup] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>{d.whoGroup}</span>
                </td>
                <td className={`${cell} font-semibold text-slate-800`}>{th ? d.adultDoseTh : d.adultDose}</td>
                <td className={`${cell} text-slate-700`}>{clamp(th ? d.pedDoseTh : d.pedDose)}</td>
                <td className={`${cell} text-slate-700`}>{clamp(th ? d.renalDoseTh : d.renalDose)}</td>
                <td className={`${cell} text-slate-700`}>{clamp(th ? d.hepaticNoteTh : d.hepaticNote)}</td>
                <td className={`${cell} text-slate-700`}>{clamp(th ? d.pregnancyTh : d.pregnancy)}</td>
                <td className={cell}>
                  <div className="flex flex-wrap gap-1">
                    {TOX_FILTERS.filter(f => d.tags.includes(f.tag)).map(f => (
                      <span key={f.tag} className={`inline-flex items-center gap-1 text-[10px] font-bold rounded border px-1 py-px leading-none whitespace-nowrap ${f.chip}`}>
                        <f.icon className="w-2.5 h-2.5" />{th ? f.th : f.en}
                      </span>
                    ))}
                    {d.tags.includes('renal-adjust') && (
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold rounded border px-1 py-px leading-none whitespace-nowrap ${RENAL_CHIP}`}>
                        <ActivityIcon className="w-2.5 h-2.5" />{th ? 'ปรับยาในโรคไต' : 'Renal Adjust'}
                      </span>
                    )}
                  </div>
                </td>
                <td className={cell}>
                  <button
                    onClick={() => onToggleSelect(d)}
                    aria-label={selected ? (th ? 'ยกเลิกการเลือก' : 'Remove from compare') : (th ? 'เลือกเปรียบเทียบ' : 'Select to compare')}
                    aria-pressed={selected}
                    title={selected ? (th ? 'ยกเลิกการเลือก' : 'Remove from compare') : (th ? 'เลือกเปรียบเทียบ' : 'Select to compare')}
                    className={`w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer ${selected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-200 hover:border-slate-400 text-slate-500 bg-slate-50'}`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// --- LegendModal: Key to symbols (one row per chip, mark and colour used in the lists) ---
function LegendModal({ lang, t, onClose }) {
  const th = lang === 'th';
  const section = (title, rows) => (
    <section className="rounded-xl border border-slate-200 bg-white p-3">
      <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">{title}</h3>
      <div className="divide-y divide-slate-100">{rows}</div>
    </section>
  );
  const row = (sample, text, key) => (
    <div key={key} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5">
      <span className="shrink-0 inline-flex items-center gap-1 min-w-[84px]">{sample}</span>
      <span className="text-xs text-slate-600 font-medium leading-snug break-words min-w-0 flex-1 basis-40">{text}</span>
    </div>
  );
  const chip = (cls, text) => <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 leading-none whitespace-nowrap ${cls}`}>{text}</span>;
  const groups = th
    ? { 'FLD': 'ยาแนวที่หนึ่ง สูตรมาตรฐาน 2HRZE/4HR', 'Group A': 'ยาหลักของสูตรวัณโรคดื้อยา: Lfx, Mfx, Bdq, Lzd', 'Group B': 'ยาเสริมในสูตรวัณโรคดื้อยา: Cfz, Cs', 'Group C': 'ยาสำรอง ใช้เมื่อสูตรยังไม่ครบ', 'TPT': 'ยาป้องกันวัณโรคระยะแฝง', 'BPaL': 'Pretomanid: ใช้เฉพาะร่วมกับ bedaquiline และ linezolid (BPaL)' }
    : { 'FLD': 'First-line drugs, standard 2HRZE/4HR', 'Group A': 'Core drugs for drug-resistant TB: Lfx, Mfx, Bdq, Lzd', 'Group B': 'Add-on drugs for drug-resistant TB: Cfz, Cs', 'Group C': 'Reserve drugs, used to complete a regimen', 'TPT': 'TB preventive therapy', 'BPaL': 'Pretomanid: used only with bedaquiline and linezolid (BPaL)' };
  return (
    <div role="dialog" aria-modal="true" aria-label={t.legendTitle} className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl flex flex-col max-h-[95vh] animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between gap-3 p-4 sm:p-5 border-b border-slate-100 bg-slate-50 rounded-t-2xl shrink-0">
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold text-slate-800 leading-tight">{t.legendTitle}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.legendSub}</p>
          </div>
          <button onClick={onClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full transition-colors shrink-0 cursor-pointer" aria-label={t.closeBtn} title={t.closeBtn}><X className="w-5 h-5" /></button>
        </div>
        <div className="p-3 sm:p-5 flex-grow overflow-y-auto flex flex-col gap-3 bg-white">
          {section(th ? 'กลุ่มยา' : 'Drug class', Object.keys(groups).map(g => row(chip(WHO_STYLE[g], g), groups[g], g)))}
          {section(th ? 'ข้อควรระวัง' : 'Safety flags', [
            ...TOX_FILTERS.map(f => row(<span className={`inline-flex items-center gap-1 text-[10px] font-bold rounded border px-1 py-px leading-none whitespace-nowrap ${f.chip}`}><f.icon className="w-2.5 h-2.5" />{th ? f.th : f.en}</span>, th ? f.noteTh : f.noteEn, f.tag)),
            row(<span className={`inline-flex items-center gap-1 text-[10px] font-bold rounded border px-1 py-px leading-none whitespace-nowrap ${RENAL_CHIP}`}><ActivityIcon className="w-2.5 h-2.5" />{th ? 'ปรับยาในโรคไต' : 'Renal Adjust'}</span>, th ? 'ต้องปรับขนาดหรือความถี่เมื่อ CrCl < 30 มล./นาที หรือฟอกไต' : 'Dose or interval changes when CrCl < 30 mL/min or on dialysis.', 'renal')
          ])}
          {section(th ? 'บัญชียาหลักแห่งชาติ พ.ศ. 2569' : 'Thai NLEM 2569', ['b', 's', 'ex'].map(l => row(<span className={`inline-block text-[10px] font-bold px-1.5 py-0.5 rounded border leading-none whitespace-nowrap ${NLEM_STYLE[l]}`}>NLEM {l}</span>, th ? { b: 'พื้นฐาน: ใช้ได้ทั่วไป เช่น ยาวัณโรคแนวที่หนึ่ง', s: 'ทางเลือก: ใช้ตามเงื่อนไข เช่น วัณโรคดื้อยาหรือทนยาหลักไม่ได้', ex: 'เฉพาะ: ใช้ตามเงื่อนไขเฉพาะ เช่น MDR-TB' }[l] : { b: 'Basic: general use, e.g. first-line TB drugs.', s: 'Supplemental: used under a condition, e.g. drug-resistant TB or first-line intolerance.', ex: 'Exclusive: used only under a specific condition, e.g. MDR-TB.' }[l], 'nlem-' + l)))}
          {section(th ? 'เครื่องหมาย' : 'Marks', [
            row(<span className="w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-white text-xs bg-indigo-600">H</span>, th ? 'รหัสย่อของยา สีประจำตัวของยาแต่ละตัว' : 'Short drug code; each drug keeps its own colour.', 'code'),
            row(<span className="w-7 h-7 rounded-lg border border-indigo-600 bg-indigo-600 text-white flex items-center justify-center"><Check className="w-3.5 h-3.5" /></span>, th ? 'เลือกไว้เปรียบเทียบ (สูงสุด 3 ขนาน) สีคราม = เปิดใช้งาน' : 'Selected for comparison (up to 3). Indigo always means switched on.', 'sel')
          ])}
        </div>
        <div className="flex items-center justify-end gap-2 p-3 sm:p-4 border-t border-slate-100 shrink-0">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700 transition-colors cursor-pointer">{t.closeBtn}</button>
        </div>
      </div>
    </div>
  );
}

// --- DrugCard Component (Grid View) ---
// Long codes (Eto/Pto, Mpm/Ipm) stack on two small lines so they stay inside the square badge
function DrugCode({ code }) {
  if (code.length <= 3) return code;
  const parts = code.includes("/") ? code.split("/") : [code];
  return (
    <span className="flex flex-col items-center leading-none text-[10px] tracking-tight">
      {parts.map((p, i) => <span key={i}>{p}{i < parts.length - 1 ? "/" : ""}</span>)}
    </span>
  );
}

// Safety flag chips shared by the card and the list row (same chips as the table and the Key)
function SafetyChips({ drug, th, className = '' }) {
  if (!drug.tags.includes('renal-adjust')) return null;
  return (
    <span className={`inline-flex flex-wrap gap-1 align-middle ${className}`} data-safety-chips>
      {(
        <span className={`inline-flex items-center gap-1 text-[10px] font-bold rounded border px-1 py-px leading-none whitespace-nowrap ${RENAL_CHIP}`}>
          <ActivityIcon className="w-2.5 h-2.5" />{th ? 'ปรับยาในโรคไต' : 'Renal Adjust'}
        </span>
      )}
    </span>
  );
}

// NLEM badge, colours as in the Bronchodilator guide
const NLEM_STYLE = { b: 'border-emerald-200 bg-emerald-50 text-emerald-700', s: 'border-sky-200 bg-sky-50 text-sky-700', ex: 'border-amber-200 bg-amber-50 text-amber-700', none: 'border-slate-200 bg-slate-50 text-slate-600' };
function NlemBadge({ drug, t }) {
  const st = NLEM[drug.id];
  const key = st ? st.list : 'none';
  return <span title={t.nlemLabel[key]} className={`inline-block text-[10px] font-bold px-1.5 py-0.5 rounded border leading-none whitespace-nowrap ${NLEM_STYLE[key]}`} data-nlem={key}>{st ? 'NLEM ' + st.list : t.nlemLabel.none}</span>;
}

// Select and Details buttons, in the Bronchodilator guide's style (icon-only on phones in the list)
function CardActions({ th, isSelected, onToggleSelect, onOpenMonograph, compact }) {
  const selLabel = isSelected ? (th ? 'เลือกแล้ว' : 'Selected') : (th ? 'เลือก' : 'Select');
  const detLabel = th ? 'รายละเอียด' : 'Details';
  const base = 'flex items-center justify-center gap-1 rounded-md text-[10px] font-bold tracking-wider uppercase transition-colors border cursor-pointer';
  const size = compact ? 'w-7 h-7 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5' : 'px-2 md:px-2.5 py-1';
  return (
    <>
      <button
        onClick={onToggleSelect}
        aria-pressed={isSelected}
        aria-label={selLabel}
        title={isSelected ? (th ? 'ยกเลิกการเลือก' : 'Remove from compare') : (th ? 'เลือกเปรียบเทียบ' : 'Select to compare')}
        className={`${base} ${size} ${isSelected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300 hover:text-indigo-500 hover:bg-indigo-50 shadow-sm'}`}
      >
        {isSelected ? <Check className={compact ? 'w-4 h-4 sm:w-3 sm:h-3' : 'w-3 h-3'} /> : <CompareIcon className={compact ? 'w-4 h-4 sm:w-3 sm:h-3' : 'w-3 h-3'} />}
        <span className={compact ? 'hidden sm:inline sm:ml-0.5' : 'hidden sm:inline'}>{selLabel}</span>
      </button>
      <button
        onClick={onOpenMonograph}
        aria-label={detLabel}
        title={detLabel}
        data-details
        className={`${base} ${size} border-indigo-100 bg-indigo-50 text-indigo-700 hover:bg-indigo-100`}
      >
        {compact && <InfoIcon className="w-4 h-4 sm:hidden" />}
        <span className={compact ? 'hidden sm:inline' : ''}>{detLabel} <span aria-hidden="true">›</span></span>
      </button>
    </>
  );
}

// Common side effects as chips (short names: the part before any bracket)
function SideEffectChips({ drug, th, n = 3 }) {
  const list = (th ? drug.adverseReactions.commonTh : drug.adverseReactions.common).slice(0, n);
  const flags = TOX_FILTERS.filter(f => drug.tags.includes(f.tag));
  return (
    <span className="inline-flex flex-wrap gap-1" data-adr-chips>
      {flags.map(f => (
        <span key={f.tag} className={`inline-flex items-center gap-1 text-[10px] font-bold rounded border px-1.5 py-0.5 leading-tight ${f.chip}`} data-tox-chip>
          <f.icon className="w-2.5 h-2.5 shrink-0" />{th ? f.th : f.en}
        </span>
      ))}
      {list.map((x, i) => <span key={i} className="text-[10px] font-bold rounded border px-1.5 py-0.5 leading-tight bg-slate-100 text-slate-700 border-slate-200">{x.split(' (')[0]}</span>)}
    </span>
  );
}
// Formulations, one per line
const FormLines = ({ forms, label = null }) => (forms || '').split(/;s*/).filter(Boolean).map((x, i) => <span key={i} className="block">{i === 0 ? label : null}{x}</span>);
// Dose text split at the first bracket: [main, bracket part or '']
const splitDose = (str) => { const i = (str || '').indexOf(' ('); return i > 0 ? [str.slice(0, i), str.slice(i + 1)] : [str || '', '']; };
function DoseLines({ drug, th, align = '', label = null }) {
  const [main, more] = splitDose(th ? drug.adultDoseTh : drug.adultDose);
  return (
    <>
      <span className="block">{label}{main}</span>
      {more && <span className="block font-medium text-slate-600">{more}</span>}
      <SafetyChips drug={drug} th={th} className={`flex mt-1 ${align}`} />
    </>
  );
}
// Maximum dose text, or N/A when the guideline gives none
const maxDoseText = (drug, th) => { const m = MAX_DOSE[drug.id]; return m ? (th ? m.th : m.en) : 'N/A'; };
const maxDoseTitle = (drug, th) => { const m = MAX_DOSE[drug.id]; return m ? fmtSrcList(m.src, th) : (th ? 'แนวทาง NTP 2021 ไม่ได้ระบุขนาดสูงสุดที่อ่านได้' : 'NTP 2021 gives no readable maximum'); };

// One label / value line of the facts panel
const FactRow = ({ label, children, data }) => (
  <div className="flex justify-between items-start gap-2 border-b border-slate-200 last:border-b-0 pb-1.5 pt-1 min-w-0" data-fact={data}>
    <span className="text-slate-500 font-medium shrink-0">{label}</span>
    <span className="font-bold text-slate-700 text-right break-words min-w-0 max-w-[68%]">{children}</span>
  </div>
);

function DrugCard({ drug, lang, t, isSelected, onToggleSelect, onOpenMonograph }) {
  const th = lang === 'th';
  return (
    <div
      onClick={(e) => { if (e.target.closest('button, a, input, select')) return; onOpenMonograph(); }}
      className={`cursor-pointer h-full rounded-xl md:rounded-2xl border ${isSelected ? 'border-indigo-500 ring-1 ring-indigo-500 bg-indigo-50/10' : 'border-slate-200 bg-white hover:shadow-md'} p-3.5 md:p-5 flex flex-col shadow-sm transition-all relative`}
    >
      <div className="absolute top-3 right-3 md:top-4 md:right-4 print:hidden flex flex-col items-end gap-1.5" data-card-actions>
        <CardActions th={th} isSelected={isSelected} onToggleSelect={onToggleSelect} onOpenMonograph={onOpenMonograph} />
      </div>
      <div className="flex items-start gap-3 pt-1 pr-24" data-card-head>
        <div
          className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-lg md:rounded-xl flex items-center justify-center font-extrabold text-lg md:text-xl shadow-sm"
          style={{ backgroundColor: drug.color, color: badgeFg(drug.color) }}
        >
          <DrugCode code={drug.code} />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1"><span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${WHO_STYLE[drug.whoGroup] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>{drug.whoGroup}</span><NlemBadge drug={drug} t={t} /></div>
          <h3 className="text-lg font-extrabold text-slate-800 leading-tight mt-1 break-words">{drug.name}</h3>
          <p className="text-[11px] text-slate-600 mt-0.5 leading-snug"><span className="font-semibold text-slate-700">{th ? 'ชื่อการค้า:' : 'Brands:'}</span> {drug.brandNamesTh}</p>
        </div>
      </div>
      <div className="flex-grow">
        <div className="space-y-1.5 text-xs bg-slate-50 p-3 rounded-lg border border-slate-100 mt-3 md:mt-4" data-card-facts>
          <FactRow label={th ? 'รูปแบบยา' : 'Forms'} data="forms"><FormLines forms={drug.forms} /></FactRow>
          <FactRow label={th ? 'ขนาดยา' : 'Dose'} data="dose"><DoseLines drug={drug} th={th} align="justify-end" /></FactRow>
          <FactRow label={th ? 'ขนาดสูงสุด' : 'Max dose'} data="max"><span title={maxDoseTitle(drug, th)}>{maxDoseText(drug, th)}</span></FactRow>
          <div className="pt-1 min-w-0" data-fact="adr">
            <span className="text-slate-500 font-medium block mb-1">{th ? 'อาการข้างเคียง' : 'Side effects'}</span>
            <SideEffectChips drug={drug} th={th} />
          </div>
        </div>
      </div>
    </div>
  );
}

// --- DrugListRow Component (List View) ---
function DrugListRow({ drug, lang, t, isSelected, onToggleSelect, onOpenMonograph }) {
  const th = lang === 'th';
  return (
    <div
      onClick={(e) => { if (e.target.closest('button, a, input, select')) return; onOpenMonograph(); }}
      className={`cursor-pointer rounded-xl border ${isSelected ? 'border-indigo-500 ring-1 ring-indigo-500 bg-indigo-50/10' : 'border-slate-200 bg-white hover:shadow-md'} p-3 md:p-4 flex flex-col sm:flex-row gap-3 shadow-sm transition-all relative`}
    >
      <div className="absolute z-10 top-3 right-3 sm:relative sm:top-0 sm:right-0 print:hidden shrink-0 order-first sm:order-last flex flex-col items-end sm:items-stretch gap-1.5" data-list-select>
        <CardActions th={th} isSelected={isSelected} onToggleSelect={onToggleSelect} onOpenMonograph={onOpenMonograph} compact />
      </div>
      <div className="flex items-start gap-3 min-w-0 flex-1 pr-9 sm:pr-0">
        <div
          className="w-11 h-11 rounded-lg flex items-center justify-center font-extrabold text-base shadow-sm shrink-0"
          style={{ backgroundColor: drug.color, color: badgeFg(drug.color) }}
        >
          <DrugCode code={drug.code} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-extrabold text-base text-slate-800 leading-tight">{drug.name}</h3>
            <span className={`text-[10px] font-bold rounded border px-1.5 py-px leading-none whitespace-nowrap ${WHO_STYLE[drug.whoGroup] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>{drug.whoGroup}</span>
            <NlemBadge drug={drug} t={t} />
          </div>
          <div className="mt-1.5 space-y-0.5 text-[11px] text-slate-600 leading-snug">
            <div data-forms><FormLines forms={drug.forms} label={<span className="font-semibold text-slate-700">{th ? 'รูปแบบยา: ' : 'Forms: '}</span>} /></div>
            <div data-dose><DoseLines drug={drug} th={th} label={<span className="font-semibold text-slate-700">{th ? 'ขนาดยา: ' : 'Dose: '}</span>} /></div>
            <p title={maxDoseTitle(drug, th)}><span className="font-semibold text-slate-700">{th ? 'ขนาดสูงสุด:' : 'Max dose:'}</span> {maxDoseText(drug, th)}</p>
            <div className="flex flex-wrap items-center gap-1 pt-0.5"><span className="font-semibold text-slate-700">{th ? 'อาการข้างเคียง:' : 'Side effects:'}</span> <SideEffectChips drug={drug} th={th} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Sources: every block can show where its facts come from (sourcesData.js) ---
const LangCtx = React.createContext('en');
const readShowSrc = () => { try { return localStorage.getItem('tb-show-src') === '1'; } catch (e) { return false; } };
let SHOW_SRC = readShowSrc();
function useShowSources() {
  const [show, setShow] = useState(SHOW_SRC);
  useEffect(() => {
    const on = () => setShow(SHOW_SRC);
    window.addEventListener('tb-src-change', on);
    return () => window.removeEventListener('tb-src-change', on);
  }, []);
  const toggle = () => {
    SHOW_SRC = !SHOW_SRC;
    try { localStorage.setItem('tb-show-src', SHOW_SRC ? '1' : '0'); } catch (e) {}
    window.dispatchEvent(new Event('tb-src-change'));
  };
  return [show, toggle];
}
const REF_SHORT = { pretlabel: 'FDA label pretomanid', thfda: 'Thai FDA register', fdalabels: 'US FDA label', deltyba: 'Deltyba SmPC (EMA)', priftin: 'FDA label PRIFTIN 2026', atsdr: 'ATS/CDC/ERS/IDSA 2019', cg: 'Cockcroft & Gault 1976', mims: 'MIMS Thailand', nlem: 'NLEM 2569', ntp: 'NTP 2021', phila: 'Philadelphia TB Control Program 1998', waoj: 'Koycu Buhari 2024 (World Allergy Organ J)' };
function fmtSrcList(items, th) {
  const groups = [];
  items.forEach((it) => {
    const k = it.ref || 'ntp';
    let g = groups[groups.length - 1];
    if (!g || g.k !== k) { g = { k, parts: [] }; groups.push(g); }
    g.parts.push(fmtSrcItem(it, th));
  });
  return groups.map(g => REF_SHORT[g.k] + ' ' + g.parts.join(' \u00b7 ')).join(' \u00b7 ');
}
function fmtSrcItem(it, th) {
  let s;
  if (it.k === 'P') s = (th ? 'หน้า ' : 'p. ') + it.p;
  else {
    const head = (it.k === 'S' && /^[A-Za-z]/.test(it.n)) ? '' : it.k === 'T' ? (th ? 'ตารางที่ ' : 'Table ') : it.k === 'C' ? (th ? 'แผนภูมิที่ ' : 'Chart ') : (th ? 'ข้อ ' : '\u00a7');
    s = head + it.n + (it.p ? (th ? ' หน้า ' : ', p. ') + it.p : '');
  }
  const note = th ? (it.noteTh || it.note) : it.note;
  if (note) s += ' (' + note + ')';
  if (it.nc) s += th ? ' (ยังไม่ได้ตรวจตัวเลขกับต้นฉบับ)' : ' (figures not text-checked)';
  return s;
}
// lines: [{ label?: {en, th}, items: [...] }]; an empty list says so instead of showing nothing
function SourceLine({ lines }) {
  const th = React.useContext(LangCtx) === 'th';
  const [show] = useShowSources();
  if (!show) return null;
  return (
    <div data-source className="mt-2 pt-2 border-t border-slate-100 space-y-0.5">
      {lines.map((ln, i) => (
        <p key={i} className="text-[10px] leading-snug text-slate-500 break-words">
          <span className="font-bold">{th ? 'แหล่งอ้างอิง' : 'Source'}{ln.label ? ' (' + (th ? ln.label.th : ln.label.en) + ')' : ''}: </span>
          {ln.items && ln.items.length
            ? fmtSrcList(ln.items, th)
            : (th ? 'ยังไม่มีแหล่งอ้างอิงที่บันทึกไว้' : 'No source recorded')}
        </p>
      ))}
    </div>
  );
}
function BlockSource({ id, src }) {
  let lines = src;
  if (!lines) {
    if (id in WINDOW_SOURCES) lines = WINDOW_SOURCES[id] ? [{ items: WINDOW_SOURCES[id] }] : null;
    else lines = [{ items: [] }];
  }
  return lines ? <SourceLine lines={lines} /> : null;
}
// Source lines of a drug monograph block: fields = [[field, label?], ...]
const dsrc = (id, fields) => fields.map(([f, label]) => ({ label, items: (DRUG_SOURCES[id] && DRUG_SOURCES[id][f]) || [] }));
function SourcesToggle({ lang }) {
  const th = lang === 'th';
  const [show, toggle] = useShowSources();
  const label = th ? 'แหล่งอ้างอิง' : 'Sources';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={show}
      title={th ? 'แสดงหรือซ่อนแหล่งอ้างอิงของแต่ละข้อมูล' : 'Show or hide where each fact comes from'}
      data-sources-toggle
      className={`shrink-0 px-2.5 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer whitespace-nowrap ${show ? 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-500' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}
    >
      {label}
    </button>
  );
}
// Collapse all / Expand all + Sources, shown in every window header
function ModalTools({ lang }) {
  return (
    <>
      <FoldAllButton lang={lang} />
      <SourcesToggle lang={lang} />
    </>
  );
}

// --- Colour-coded, foldable blocks used inside the guide windows ---
// Fold state is remembered per block id (localStorage "tb-fold:<id>", o/c).
const BLOCK_TONES = {
  slate: ['bg-slate-50 text-slate-800', 'border-l-slate-400'],
  indigo: ['bg-indigo-50 text-indigo-800', 'border-l-indigo-500'],
  teal: ['bg-teal-50 text-teal-800', 'border-l-teal-500'],
  emerald: ['bg-emerald-50 text-emerald-800', 'border-l-emerald-500'],
  amber: ['bg-amber-50 text-amber-800', 'border-l-amber-500'],
  rose: ['bg-rose-50 text-rose-800', 'border-l-rose-500'],
  violet: ['bg-violet-50 text-violet-800', 'border-l-violet-500'],
  cyan: ['bg-cyan-50 text-cyan-800', 'border-l-cyan-500'],
  purple: ['bg-purple-50 text-purple-800', 'border-l-purple-500']
};

function readFold(id, def) {
  try {
    const v = localStorage.getItem('tb-fold:' + id);
    if (v === 'o') return true;
    if (v === 'c') return false;
  } catch (e) {}
  return def;
}

function Block({ id, title, icon: Icon, tone = 'slate', defaultOpen = false, className = '', src, children }) {
  const [open, setOpen] = useState(() => readFold(id, defaultOpen));
  const set = (v) => {
    setOpen(v);
    try { localStorage.setItem('tb-fold:' + id, v ? 'o' : 'c'); } catch (e) {}
    setTimeout(() => window.dispatchEvent(new Event('tb-fold-change')), 0);
  };
  useEffect(() => {
    const onAll = (e) => set(e.detail);
    window.addEventListener('tb-fold-all', onAll);
    return () => window.removeEventListener('tb-fold-all', onAll);
  }, [id]);
  const [head, edge] = BLOCK_TONES[tone] || BLOCK_TONES.slate;
  return (
    <section data-fold className={`rounded-xl border border-slate-200 border-l-4 ${edge} bg-white overflow-hidden`}>
      <button
        type="button"
        onClick={() => set(!open)}
        aria-expanded={open}
        className={`w-full flex items-center gap-2 px-3.5 py-2.5 text-left font-extrabold text-sm leading-snug cursor-pointer ${head}`}
      >
        {Icon && <Icon className="w-4 h-4 shrink-0" />}
        <span className="flex-1 min-w-0">{title}</span>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div hidden={!open} className={`p-3.5 sm:p-4 tb-fold-body ${className}`}>{children}<BlockSource id={id} src={src} /></div>
    </section>
  );
}

// "Collapse all / Expand all" for the blocks in the open window
function FoldAllButton({ lang }) {
  const ref = useRef(null);
  const [anyOpen, setAnyOpen] = useState(true);
  useEffect(() => {
    const read = () => {
      const box = ref.current && ref.current.closest('.fixed');
      if (box) setAnyOpen(!!box.querySelector('section[data-fold] > button[aria-expanded="true"]'));
    };
    read();
    window.addEventListener('tb-fold-change', read);
    return () => window.removeEventListener('tb-fold-change', read);
  }, []);
  const label = anyOpen ? (lang === 'th' ? 'ย่อทั้งหมด' : 'Collapse all') : (lang === 'th' ? 'ขยายทั้งหมด' : 'Expand all');
  return (
    <button
      ref={ref}
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent('tb-fold-all', { detail: !anyOpen }))}
      className="shrink-0 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-[11px] font-bold cursor-pointer whitespace-nowrap"
    >
      {label}
    </button>
  );
}

// --- 1. DrugMonographModal ---
function DrugMonographModal({ drug, lang, t, onClose, isSelected, onToggleSelect }) {
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-white text-xl shadow-md shrink-0"
              style={{ backgroundColor: drug.color, color: badgeFg(drug.color) }}
            >
              <DrugCode code={drug.code} />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <h2 className="text-xl font-extrabold text-slate-900 leading-tight">{drug.name}</h2>
                <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-slate-200 text-slate-800">
                  {drug.whoGroup}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">{drug.groupLabel}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 text-xs sm:text-sm">
          {/* Formulations & Brands */}
          <Block id="mono-forms" src={dsrc(drug.id, [['forms', { en: 'Formulations', th: 'รูปแบบยา' }], ['brands', { en: 'Brands', th: 'ชื่อการค้า' }]])} tone="slate" icon={BookOpen} defaultOpen title={lang === 'th' ? 'รูปแบบยาและชื่อการค้า' : 'Formulations & brands'}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">
                  {lang === 'th' ? 'รูปแบบยาที่มีจำหน่าย' : 'Available Formulations'}
                </span>
                <p className="font-semibold text-slate-800"><FormLines forms={drug.forms} /></p>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">
                  {t.brandNames}
                </span>
                <p className="font-semibold text-slate-800">{drug.brandNamesTh}</p>
              </div>
            </div>
          </Block>

          <Block id="mono-nlem" src={[{ items: NLEM[drug.id] ? NLEM_SRC(NLEM[drug.id].sec || '5.1.9') : [] }]} tone="emerald" icon={Check} defaultOpen title={t.nlemBlock}>
            <div className="space-y-2 text-xs sm:text-sm" data-nlem-block>
              <div><NlemBadge drug={drug} t={t} /> <span className="font-semibold text-slate-700 ml-1">{t.nlemLabel[NLEM[drug.id] ? NLEM[drug.id].list : 'none']}</span></div>
              {NLEM[drug.id] && <p className="text-slate-700"><span className="font-bold text-slate-800">{t.nlemForms}:</span> {NLEM[drug.id].forms}</p>}
              {NLEM[drug.id] && <p className="text-slate-700"><span className="font-bold text-slate-800">{t.nlemCond}:</span> {NLEM[drug.id].en ? (lang === 'th' ? NLEM[drug.id].th : NLEM[drug.id].en) : (lang === 'th' ? 'ไม่มีเงื่อนไข' : 'None')}</p>}
            </div>
          </Block>

          {/* Adult & Weight Bands */}
          <Block id="mono-adult" src={dsrc(drug.id, [['adultDose']])} tone="indigo" icon={PillIcon} defaultOpen title={t.adultStandardDose}>
            <p className="font-extrabold text-slate-800 text-sm mb-2">
              {lang === 'th' ? drug.adultDoseTh : drug.adultDose}
            </p>
            {drug.weightBands && drug.weightBands.rows && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-indigo-50/50 p-2.5 rounded-lg border border-indigo-100 text-xs" data-weight-rows>
                {drug.weightBands.rows.map(([k, v]) => (
                  <div key={k}>
                    <span className="text-[10px] font-bold text-slate-600 block">{k}</span>
                    <span className="font-bold text-indigo-900">{v}</span>
                  </div>
                ))}
              </div>
            )}
            {drug.weightBands && !drug.weightBands.rows && (
              <div className="grid grid-cols-3 gap-2 bg-indigo-50/50 p-2.5 rounded-lg border border-indigo-100 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-600 block">35-49 kg</span>
                  <span className="font-bold text-indigo-900">{drug.weightBands.w35_49}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-600 block">50-69 kg</span>
                  <span className="font-bold text-indigo-900">{drug.weightBands.w50_69}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-600 block">&ge; 70 kg</span>
                  <span className="font-bold text-indigo-900">{drug.weightBands.w70plus}</span>
                </div>
              </div>
            )}
            {drug.weightBands?.note && (
              <p className="text-[11px] text-slate-500 mt-2 italic">{drug.weightBands.note}</p>
            )}
          </Block>

          {/* Pediatric Dose */}
          <Block id="mono-ped" src={dsrc(drug.id, [['pedDose']])} tone="teal" icon={UserCheck} title={t.pediatricDose}>
            <p className="font-bold text-slate-800">
              {lang === 'th' ? drug.pedDoseTh : drug.pedDose}
            </p>
          </Block>

          {/* Mechanism & Role */}
          <Block id="mono-role" src={dsrc(drug.id, [['role', { en: 'Role', th: 'บทบาท' }], ['mechanism', { en: 'Mechanism', th: 'กลไก' }]])} tone="slate" icon={InfoIcon} title={lang === 'th' ? 'กลไกการออกฤทธิ์และบทบาทในสูตรยา' : 'Mechanism & role'} className="space-y-2">
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                {lang === 'th' ? 'กลไกการออกฤทธิ์' : 'Mechanism of Action'}
              </span>
              <p className="text-slate-700 leading-relaxed font-medium">
                {lang === 'th' ? drug.mechanismTh : drug.mechanism}
              </p>
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                {lang === 'th' ? 'บทบาทในสูตรการรักษา' : 'Role in TB Regimen'}
              </span>
              <p className="text-slate-700 leading-relaxed font-medium">
                {lang === 'th' ? drug.roleTh : drug.role}
              </p>
            </div>
          </Block>

          {/* Administration & Timing */}
          <Block id="mono-admin" src={dsrc(drug.id, [['adminTiming']])} tone="amber" icon={Stethoscope} title={t.adminPearl}>
            <p className="text-amber-900 font-semibold leading-relaxed">
              {lang === 'th' ? drug.adminTimingTh : drug.adminTiming}
            </p>
          </Block>

          {/* Organ Adjustments: Renal, Liver, Pregnancy */}
          <Block id="mono-organ" src={dsrc(drug.id, [['renalDose', { en: 'Renal', th: 'ไต' }], ['hepaticNote', { en: 'Liver', th: 'ตับ' }], ['pregnancy', { en: 'Pregnancy', th: 'ตั้งครรภ์' }]])} tone="cyan" icon={HeartPulse} title={lang === 'th' ? 'โรคไต โรคตับ และการตั้งครรภ์' : 'Renal, hepatic & pregnancy'}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                  {lang === 'th' ? 'โรคไต / ฟอกไต' : 'Renal Adjustment'}
                </span>
                <p className="text-xs font-semibold text-slate-800 leading-snug">
                  {lang === 'th' ? drug.renalDoseTh : drug.renalDose}
                </p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                  {lang === 'th' ? 'โรคตับ' : 'Hepatic Care'}
                </span>
                <p className="text-xs font-semibold text-slate-800 leading-snug">
                  {lang === 'th' ? drug.hepaticNoteTh : drug.hepaticNote}
                </p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                  {lang === 'th' ? 'การตั้งครรภ์ & ให้นม' : 'Pregnancy & Lactation'}
                </span>
                <p className="text-xs font-semibold text-slate-800 leading-snug">
                  {lang === 'th' ? drug.pregnancyTh : drug.pregnancy}
                </p>
              </div>
            </div>
          </Block>

          {/* Adverse Drug Reactions: Common vs Severe */}
          <Block id="mono-adr" src={dsrc(drug.id, [['adverse']])} tone="rose" icon={AlertTriangle} title={t.keyToxicities}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <span className="text-xs font-bold text-slate-700 block mb-1">
                  {lang === 'th' ? 'อาการที่พบบ่อย (Common)' : 'Common Reactions'}
                </span>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                  {(lang === 'th' ? drug.adverseReactions.commonTh : drug.adverseReactions.common).map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-rose-50/50 p-3 rounded-lg border border-rose-200">
                <span className="text-xs font-bold text-rose-800 block mb-1">
                  {lang === 'th' ? 'อาการรุนแรง / อันตราย (Severe)' : 'Severe Reactions (Stop & Notify)'}
                </span>
                <ul className="list-disc pl-4 space-y-1 text-xs text-rose-900 font-medium">
                  {(lang === 'th' ? drug.adverseReactions.severeTh : drug.adverseReactions.severe).map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Block>

          {/* Required Monitoring */}
          <Block id="mono-monitor" src={dsrc(drug.id, [['monitoring']])} tone="emerald" icon={ActivityIcon} title={t.monitoringLabel}>
            <ul className="list-disc pl-5 space-y-1 text-slate-700 text-xs">
              {(lang === 'th' ? drug.monitoringTh : drug.monitoring).map((m, i) => (
                <li key={i} className="font-medium">{m}</li>
              ))}
            </ul>
          </Block>

          {/* Interactions */}
          {drug.interactions && drug.interactions.length > 0 && (
            <Block id="mono-ddi" src={dsrc(drug.id, [['interactions']])} tone="amber" icon={ShieldAlert} title={t.contraindicatedPairs} className="space-y-2">
              {drug.interactions.map((pair, idx) => (
                <div key={idx} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                  <span className="font-extrabold text-slate-800 block mb-0.5">{pair.drug}</span>
                  <span className="text-slate-600">{pair.effect}</span>
                </div>
              ))}
            </Block>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
          <button
            onClick={onToggleSelect}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer flex items-center gap-1.5 ${isSelected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 text-slate-700 hover:bg-slate-200'}`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isSelected ? (lang === 'th' ? 'ยกเลิกการเลือก' : 'Remove from Compare') : (lang === 'th' ? 'เลือกเปรียบเทียบ' : 'Add to Compare')}</span>
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- 2. DrugCompareModal (Side by Side Comparison) ---
function DrugCompareModal({ list, lang, t, onClose, onRemove }) {
  if (list.length === 0) return null;

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <CompareIcon className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
              {lang === 'th' ? 'เปรียบเทียบยาต้านวัณโรค' : 'Anti-TB Drug Comparison'} ({list.length})
            </h2>
          </div>
          <button onClick={onClose} aria-label={t.closeBtn} title={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto">
          <div className={`grid grid-cols-1 ${list.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-4`}>
            {list.map(drug => (
              <div key={drug.id} className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col relative space-y-3.5 text-xs">
                <button
                  onClick={() => onRemove(drug.id)}
                  title="Remove"
                  className="absolute top-3 right-3 text-slate-500 hover:text-rose-600 p-1 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-white text-base shadow-sm shrink-0"
                    style={{ backgroundColor: drug.color, color: badgeFg(drug.color) }}
                  >
                    <DrugCode code={drug.code} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900">{drug.name}</h3>
                    <p className="text-[11px] text-slate-500 font-medium">{drug.whoGroup}</p>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">{t.adultStandardDose}</span>
                  <span className="font-bold text-slate-800 block">{lang === 'th' ? drug.adultDoseTh : drug.adultDose}</span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">{t.pediatricDose}</span>
                  <span className="font-semibold text-slate-700 block">{lang === 'th' ? drug.pedDoseTh : drug.pedDose}</span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">{t.renalDoseLabel}</span>
                  <span className="font-semibold text-cyan-800 block bg-cyan-50 p-2 rounded border border-cyan-100">{lang === 'th' ? drug.renalDoseTh : drug.renalDose}</span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">{t.adminPearl}</span>
                  <span className="font-medium text-slate-700 block">{lang === 'th' ? drug.adminTimingTh : drug.adminTiming}</span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">{t.keyToxicities}</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-600">
                    {(lang === 'th' ? drug.adverseReactions.commonTh.slice(0, 3) : drug.adverseReactions.common.slice(0, 3)).map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">{t.monitoringLabel}</span>
                  <p className="text-slate-600 font-medium">{(lang === 'th' ? drug.monitoringTh : drug.monitoring)[0]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- 3. MdrWizardModal (แผนภูมิที่ 6.1) ---
function MdrWizardModal({ lang, t, onClose, embedded }) {
  const [activeTab, setActiveTab] = useState('wizard');
  const [fqResistance, setFqResistance] = useState('no'); // 'no' (susceptible) or 'yes' (resistant)
  const [checks, setChecks] = useState({
    noPrior2ndLine: true,
    noInherentResistance: true,
    noSevereEptbOrCavity: true,
    notPregnant: true,
    ageGe6: true,
    ecgNormal: true,
    lftNormal: true
  });
  const [patientWeightBand, setPatientWeightBand] = useState('w46_55');

  const allChecksPass = fqResistance === 'no' && Object.values(checks).every(Boolean);

  const toggleCheck = (k) => {
    setChecks(prev => ({ ...prev, [k]: !prev[k] }));
  };

  const shorterRegimen = REGIMENS_DATA.mdrShorter;
  const longerRegimen = REGIMENS_DATA.mdrLonger;
  const bpalRegimen = REGIMENS_DATA.bpal;
  const monoPolyList = REGIMENS_DATA.monoPoly;

  const body = (
      <>
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 pt-2 gap-1 overflow-x-auto hide-scrollbar text-xs font-bold">
          <button
            onClick={() => setActiveTab('wizard')}
            className={`py-2 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === 'wizard' ? 'border-rose-600 text-rose-700 bg-white rounded-t-lg' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {lang === 'th' ? 'ขั้นตอนเลือกสูตรยา (แผนภูมิ 6.1)' : 'MDR Algorithm (Plan 6.1)'}
          </button>
          <button
            onClick={() => setActiveTab('shorterTable')}
            className={`py-2 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === 'shorterTable' ? 'border-rose-600 text-rose-700 bg-white rounded-t-lg' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {lang === 'th' ? 'ขนาดยาสูตรระยะสั้น (ตาราง 6.3)' : 'Shorter Regimen Doses (Tab 6.3)'}
          </button>
          <button
            onClick={() => setActiveTab('longerRule')}
            className={`py-2 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === 'longerRule' ? 'border-rose-600 text-rose-700 bg-white rounded-t-lg' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {lang === 'th' ? 'การจัดสูตรระยะยาว (18-20 เดือน)' : 'Longer Regimen (18-20 mos)'}
          </button>
          <button
            onClick={() => setActiveTab('bpal')}
            className={`py-2 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === 'bpal' ? 'border-rose-600 text-rose-700 bg-white rounded-t-lg' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {lang === 'th' ? 'สูตรใหม่ BPaL / XDR-TB' : 'BPaL / XDR Regimens'}
          </button>
          <button
            onClick={() => setActiveTab('monoPoly')}
            className={`py-2 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${activeTab === 'monoPoly' ? 'border-rose-600 text-rose-700 bg-white rounded-t-lg' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {lang === 'th' ? 'ดื้อยาขนานเดียว / Polydrug' : 'Mono/Polydrug (Tab 6.2)'}
          </button>
        </div>

        {/* Tab Body */}
        <div className={`p-4 sm:p-6 ${embedded ? '' : 'overflow-y-auto'} space-y-6 text-xs sm:text-sm`}>
          {activeTab === 'wizard' && (
            <div className="space-y-6">
              {/* Step 1: FQ Resistance check */}
              <Block id="mdr-step-fq" tone="indigo" icon={ShieldAlert} defaultOpen title={t.mdrStep2}>
                <p className="text-slate-500 text-xs mb-3">
                  {lang === 'th' ? 'ส่งตรวจ SL-DST ด้วยวิธี LPA หรือ Real-time PCR ผลต่อยากลุ่ม Fluoroquinolones (Lfx / Mfx):' : 'Second-line DST result for Fluoroquinolones (Levofloxacin / Moxifloxacin):'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => setFqResistance('no')}
                    className={`p-3 rounded-xl border-2 font-bold text-left flex items-center justify-between transition-all cursor-pointer ${fqResistance === 'no' ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'}`}
                  >
                    <div>
                      <div className="text-sm font-extrabold">{lang === 'th' ? 'ไม่ดื้อยา FQ (FQ Susceptible)' : 'FQ Susceptible (No resistance)'}</div>
                      <div className="text-[11px] text-slate-600 font-normal">{lang === 'th' ? 'พิจารณาสูตรระยะสั้น 9-11 เดือนได้' : 'Eligible to evaluate shorter regimen'}</div>
                    </div>
                    {fqResistance === 'no' && <Check className="w-5 h-5 text-emerald-600" />}
                  </button>

                  <button
                    onClick={() => setFqResistance('yes')}
                    className={`p-3 rounded-xl border-2 font-bold text-left flex items-center justify-between transition-all cursor-pointer ${fqResistance === 'yes' ? 'border-rose-600 bg-rose-50 text-rose-900 shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'}`}
                  >
                    <div>
                      <div className="text-sm font-extrabold">{lang === 'th' ? 'ดื้อยา FQ (Pre-XDR หรือ XDR-TB)' : 'FQ Resistant (Pre-XDR / XDR)'}</div>
                      <div className="text-[11px] text-slate-600 font-normal">{lang === 'th' ? 'ต้องใช้สูตรยาระยะยาว 18-20 เดือน หรือ BPaL' : 'Must use Longer Regimen or BPaL'}</div>
                    </div>
                    {fqResistance === 'yes' && <Check className="w-5 h-5 text-rose-600" />}
                  </button>
                </div>
              </Block>

              {/* Step 2: 7 Criteria Checks for Shorter Regimen */}
              {fqResistance === 'no' && (
                <Block id="mdr-step-criteria" tone="indigo" icon={Check} defaultOpen title={t.mdrStep3} className="space-y-3">
                  <div>
                    <span className="text-[11px] text-slate-500 font-semibold">
                      {lang === 'th' ? 'ต้องผ่านทุกข้อจึงจะใช้สูตรระยะสั้นได้' : 'All 7 conditions must be met'}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {[
                      { key: 'noPrior2ndLine', en: '1. No prior exposure to second-line drugs in this regimen for > 1 month', th: '1. ไม่มีประวัติรับยาแนวที่สองในสูตรนี้มานานเกิน 1 เดือน (เว้นแต่พิสูจน์แล้วว่ายังไวต่อยา)' },
                      { key: 'noInherentResistance', en: '2. No resistance to other medicines in this regimen (except Isoniazid)', th: '2. ไม่มีผลดื้อต่อยาในสูตรนี้ (ยกเว้นการดื้อยา Isoniazid สามารถใช้ได้โดยเพิ่มขนาดสูง)' },
                      { key: 'noSevereEptbOrCavity', en: '3. No severe extrapulmonary TB (e.g. CNS/meningitis) and no extensive bilateral cavitary disease', th: '3. ไม่เป็นวัณโรคนอกปอดชนิดรุนแรง (เช่น เยื่อหุ้มสมอง) หรือวัณโรคลุกลามโพรงฝีขนาดใหญ่สองข้าง' },
                      { key: 'notPregnant', en: '4. Patient is not pregnant', th: '4. ผู้ป่วยไม่ได้ตั้งครรภ์' },
                      { key: 'ageGe6', en: '5. Patient is aged 6 years or older', th: '5. ผู้ป่วยมีอายุตั้งแต่ 6 ปีขึ้นไป' },
                      { key: 'ecgNormal', en: '6. Baseline ECG QTcF <= 450 ms (Male) or <= 470 ms (Female)', th: '6. คลื่นไฟฟ้าหัวใจเริ่มต้น QTcF <= 450 ms (ชาย) หรือ <= 470 ms (หญิง)' },
                      { key: 'lftNormal', en: '7. Baseline AST and ALT <= 5 times Upper Limit of Normal', th: '7. ระดับเอนไซม์ตับ AST และ ALT <= 5 เท่าของค่าปกติเริ่มต้น' }
                    ].map(chk => (
                      <label key={chk.key} className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checks[chk.key]}
                          onChange={() => toggleCheck(chk.key)}
                          className="mt-1 w-4 h-4 text-rose-600 rounded focus:ring-rose-500 border-slate-300"
                        />
                        <span className={`text-xs ${checks[chk.key] ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>
                          {lang === 'th' ? chk.th : chk.en}
                        </span>
                      </label>
                    ))}
                  </div>
                </Block>
              )}

              {/* Step 3: Decision Outcome Banner */}
              {allChecksPass ? (
                <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-500 shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800">
                    <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                    <h3 className="font-extrabold text-sm sm:text-base">{t.shorterEligible}</h3>
                  </div>
                  <p className="text-xs text-emerald-700 font-medium leading-relaxed">
                    {t.shorterEligibleSub}
                  </p>
                  <div className="bg-white p-3 rounded-xl border border-emerald-200">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                      {lang === 'th' ? 'สูตรยาที่แนะนำ' : 'Recommended Regimen Formula'}
                    </span>
                    <p className="font-extrabold text-emerald-900 text-sm font-mono">
                      {shorterRegimen.formula}
                    </p>
                    <div className="mt-2 text-xs text-slate-700 space-y-1">
                      <p>• <strong>{lang === 'th' ? 'ระยะเข้มข้น 4-6 เดือน (7 ขนาน):' : 'Intensive Phase 4-6 mos (7 drugs):'}</strong> Bdq, Lfx (or Mfx), Pto (or Eto), Cfz, Z, E, High-dose H.</p>
                      <p>• <strong>{lang === 'th' ? 'ระยะต่อเนื่อง 5 เดือน (4 ขนาน):' : 'Continuation Phase 5 mos (4 drugs):'}</strong> Lfx (or Mfx), Cfz, Z, E.</p>
                      <p className="text-amber-800 font-bold bg-amber-50 p-2 rounded-lg border border-amber-200 mt-2">
                        ⚠️ {lang === 'th' ? shorterRegimen.bdqDurationNoteTh : shorterRegimen.bdqDurationNote}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 sm:p-5 rounded-2xl bg-rose-50 border-2 border-rose-500 shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-rose-800">
                    <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                    <h3 className="font-extrabold text-sm sm:text-base">{t.longerRequired}</h3>
                  </div>
                  <p className="text-xs text-rose-700 font-medium leading-relaxed">
                    {t.longerRequiredSub}
                  </p>
                  <div className="bg-white p-3 rounded-xl border border-rose-200 text-xs text-slate-800 space-y-2">
                    <p className="font-bold text-slate-900">{lang === 'th' ? 'หลักการจัดสูตรยาระยะยาว (18-20 เดือน):' : 'Principles of Individualized Longer Regimen (18-20 mos):'}</p>
                    <p>1. {longerRegimen.buildingSteps[0].detailTh}</p>
                    <p>2. {longerRegimen.buildingSteps[1].detailTh}</p>
                    <p>3. {longerRegimen.buildingSteps[2].detailTh}</p>
                    <p className="text-slate-500 italic mt-1 font-semibold">{lang === 'th' ? longerRegimen.durationRuleTh : longerRegimen.durationRule}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'shorterTable' && (
            <Block id="mdr-t63" tone="rose" icon={PillIcon} defaultOpen title={lang === 'th' ? 'ตารางที่ 6.3 ขนาดยาต่อวันในสูตรยาระยะสั้นชนิดกินที่มี Bdq' : 'Table 6.3 Weight-based Dosing in Shorter All-Oral Bdq Regimen'} className="space-y-4">
                  <p className="text-slate-500 text-xs">{lang === 'th' ? 'สำหรับผู้ป่วยวัณโรคดื้อยา MDR/RR-TB (อายุ 15 ปีขึ้นไป หรืออิงตามช่วงน้ำหนัก)' : 'Daily doses for MDR/RR-TB patients by weight bands'}</p>

              {/* Weight Selector */}
              <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
                {[
                  { id: 'w30_35', label: '30 - 35 kg' },
                  { id: 'w36_45', label: '36 - 45 kg' },
                  { id: 'w46_55', label: '46 - 55 kg' },
                  { id: 'w56_70', label: '56 - 70 kg' },
                  { id: 'w70plus', label: '> 70 kg' }
                ].map(wb => (
                  <button
                    key={wb.id}
                    onClick={() => setPatientWeightBand(wb.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${patientWeightBand === wb.id ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:bg-white'}`}
                  >
                    {wb.label}
                  </button>
                ))}
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                    <tr>
                      <th className="p-3">ยา (Medicine)</th>
                      <th className="p-3 bg-rose-50 text-rose-900 border-x border-rose-200">
                        ขนาดสำหรับช่วงน้ำหนักที่เลือก
                      </th>
                      <th className="p-3">เกณฑ์มิลลิกรัม/กก./วัน</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {shorterRegimen.weightBandTable.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900">{row.drug}</td>
                        <td className="p-3 font-extrabold text-rose-700 bg-rose-50/50 border-x border-rose-100 font-mono">
                          {row[patientWeightBand]}
                        </td>
                        <td className="p-3 text-slate-500 font-medium">{row.perKg}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>
          )}

          {activeTab === 'longerRule' && (
            <div className="space-y-3">
              <Block id="mdr-longer" tone="rose" icon={ShieldAlert} defaultOpen title={longerRegimen.title} className="space-y-3">
                <p className="text-slate-600 text-xs leading-relaxed">
                  {lang === 'th' ? longerRegimen.ruleDescriptionTh : longerRegimen.ruleDescription}
                </p>
                <div className="space-y-2">
                  {longerRegimen.buildingSteps.map((s, idx) => (
                    <div key={idx} className="p-3 bg-white rounded-lg border border-slate-200">
                      <span className="font-bold text-slate-900 block text-xs">{s.step}</span>
                      <span className="text-xs text-slate-600 font-medium">{lang === 'th' ? s.detailTh : s.detail}</span>
                    </div>
                  ))}
                </div>
              </Block>

              <Block id="mdr-duration" tone="indigo" icon={InfoIcon} title={lang === 'th' ? 'เกณฑ์ระยะเวลาการรักษา' : 'Duration Criteria'} className="text-xs text-indigo-900">
                <p>{lang === 'th' ? longerRegimen.durationRuleTh : longerRegimen.durationRule}</p>
                <p className="mt-1 font-semibold text-slate-600">• {lang === 'th' ? 'หากมีเชื้อดื้อยาอื่นร่วมด้วย อาจต้องรักษานานกว่า 20 เดือนขึ้นไป' : 'If extensive additional resistance is present, treatment may extend beyond 20 months.'}</p>
              </Block>
            </div>
          )}

          {activeTab === 'bpal' && (
            <div className="space-y-4">
              <Block id="mdr-bpal" tone="purple" icon={Sparkles} defaultOpen title={bpalRegimen.title} className="space-y-2">
                <p className="font-mono font-extrabold text-purple-950 text-sm bg-white p-2.5 rounded-lg border border-purple-200">
                  {bpalRegimen.formula} — ({bpalRegimen.duration})
                </p>
                <p className="text-xs text-purple-900 leading-relaxed font-medium">
                  {lang === 'th' ? bpalRegimen.evidenceTh : bpalRegimen.evidence}
                </p>
                <div className="p-2.5 bg-white/80 rounded-lg text-xs text-slate-700">
                  <strong>{lang === 'th' ? 'สถานะในประเทศไทย:' : 'Status in Thailand:'} </strong>
                  {lang === 'th' ? bpalRegimen.statusThailandTh : bpalRegimen.statusThailand}
                </div>
              </Block>
            </div>
          )}

          {activeTab === 'monoPoly' && (
            <Block id="mdr-t62" tone="violet" icon={BookOpen} defaultOpen title={lang === 'th' ? 'ตารางที่ 6.2 ตัวอย่างสูตรยาสำหรับการรักษา Mono-resistant และ Polydrug-resistant TB' : 'Table 6.2 Regimens for Mono- and Polydrug-Resistant TB'}>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                    <tr>
                      <th className="p-3">รูปแบบการดื้อยา (Resistance)</th>
                      <th className="p-3">สูตรยาที่แนะนำ (Regimen)</th>
                      <th className="p-3">ระยะเวลา (Duration)</th>
                      <th className="p-3">หมายเหตุทางคลินิก</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {monoPolyList.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900">{lang === 'th' ? row.patternTh : row.pattern}</td>
                        <td className="p-3 font-extrabold text-indigo-700 font-mono">{row.regimen}</td>
                        <td className="p-3 font-semibold text-slate-700">{row.duration}</td>
                        <td className="p-3 text-slate-500 font-medium">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>
          )}
        </div>
      </>
  );
  if (embedded) return body;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-rose-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div className="hidden sm:block p-2 bg-rose-100 text-rose-700 rounded-xl shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{t.mdrWizardTitle}</h2>
              <p className="text-xs text-slate-600 font-medium">{t.mdrWizardSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {body}

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- 3b. RegimenModal: DS-TB / MDR-TB selector + dose calculator in one window ---
function RegimenModal({ lang, t, onClose }) {
  const [kind, setKind] = useState(() => { try { return localStorage.getItem('tb-regimen-kind') || 'dstb'; } catch (e) { return 'dstb'; } });
  const pick = (k) => { setKind(k); try { localStorage.setItem('tb-regimen-kind', k); } catch (e) {} };
  const opts = [
    { id: 'dstb', short: 'DS-TB', label: t.guideDstb, on: 'bg-emerald-700 border-emerald-700 text-white', icon: ShieldCheck },
    { id: 'hr', short: 'Mono-H (Hr-TB)', label: t.regimenHr, on: 'bg-amber-700 border-amber-700 text-white', icon: AlertTriangle },
    { id: 'rr', short: 'Mono-R (RR-TB)', label: t.regimenRr, on: 'bg-violet-700 border-violet-700 text-white', icon: AlertTriangle },
    { id: 'mdr', short: 'MDR-TB', label: t.guideMdr, on: 'bg-rose-700 border-rose-700 text-white', icon: ShieldAlert }
  ];
  const calcFor = { dstb: 'dstb', hr: 'hr', rr: 'shorterMdr', mdr: 'shorterMdr' }[kind] || 'dstb';
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200" data-regimen-modal>
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-emerald-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div className="hidden sm:block p-2 bg-emerald-100 text-emerald-700 rounded-xl shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{t.regimenTitle}</h2>
              <p className="text-xs text-slate-600 font-medium">{t.regimenSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
          {/* Selector */}
          <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-1.5 p-1 bg-white rounded-xl border border-slate-200" role="group" aria-label={t.regimenPick} data-regimen-pick>
            {opts.map(o => (
              <button key={o.id} onClick={() => pick(o.id)} aria-pressed={kind === o.id} data-kind={o.id}
                className={`flex items-center justify-center gap-1.5 min-w-0 px-2 py-2 rounded-lg border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${kind === o.id ? o.on : 'bg-white border-transparent text-slate-600 hover:bg-slate-100'}`}>
                <o.icon className="w-4 h-4 shrink-0" />
                <span className="min-w-0 truncate lg:hidden">{o.short}</span><span className="min-w-0 truncate hidden lg:inline">{o.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto">
          <div className="px-4 sm:px-6 pt-4 sm:pt-5 text-xs sm:text-sm"><RegimenDefs kind={kind} lang={lang} /></div>
          <div className="px-4 sm:px-6 pt-4 pb-4 border-b border-slate-200 space-y-3 text-xs sm:text-sm" data-regimen-calc>
            <h3 className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-slate-900"><CalculatorIcon className="w-5 h-5 text-indigo-600 shrink-0" />{t.calculatorTitle}</h3>
            <CalculatorModal embedded fixedRegimen={calcFor} lang={lang} t={t} />
          </div>
          {kind === 'dstb' && <DstbModal embedded lang={lang} t={t} />}
          {(kind === 'hr' || kind === 'rr') && <MonoResistBody kind={kind} lang={lang} />}
          {(kind === 'rr' || kind === 'mdr') && <MdrWizardModal embedded lang={lang} t={t} />}
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// Definitions per regimen type: NTP 2021 section 6.1 (p. 75) and the molecular test steps (p. 51)
const REGIMEN_DEFS = {
  dstb: [
    { term: 'Drug-susceptible TB (DS-TB)', en: 'Molecular test: MTB detected, rifampicin resistance not detected. Diagnose drug-susceptible TB and treat with the regimen for drug-susceptible TB.', th: 'ผลตรวจอณูชีววิทยา: MTB detected, RIF not detected วินิจฉัยวัณโรคไวต่อยา รักษาด้วยสูตรยาสำหรับผู้ป่วยที่เชื้อไวต่อยา' }
  ],
  hr: [
    { term: 'Mono-resistant TB', en: 'Resistant to only one first-line drug.', th: 'วัณโรคดื้อยาตัวใดตัวหนึ่งเพียงขนานเดียวในกลุ่ม First line drugs' },
    { term: 'Isoniazid-resistant TB (Hr-TB)', en: 'Resistant to isoniazid and still susceptible to rifampicin.', th: 'วัณโรคดื้อยา isoniazid และมีความไวต่อยา rifampicin' },
    { term: 'Next test', en: 'H resistant, R not resistant: send sputum for second-line molecular testing and culture for phenotypic second-line testing (Lfx).', th: 'ดื้อยา H และไม่ดื้อ R: ส่งเสมหะตรวจอณูชีววิทยาต่อยาแนวที่ 2 และเพาะเลี้ยงเชื้อทดสอบความไวต่อยาแนวที่ 2 ด้วยวิธี phenotypic (Lfx)' }
  ],
  rr: [
    { term: 'Mono-resistant TB', en: 'Resistant to only one first-line drug.', th: 'วัณโรคดื้อยาตัวใดตัวหนึ่งเพียงขนานเดียวในกลุ่ม First line drugs' },
    { term: 'Rifampicin-resistant TB (RR-TB)', en: 'Rifampicin resistance found by a genotypic test that checks R only; resistance to other drugs is not yet known.', th: 'วัณโรคดื้อยา R ซึ่งตรวจพบโดยวิธี genotypic ที่ทดสอบการดื้อยา R ขนานเดียว แต่ไม่ทราบผลการดื้อยาอื่น ๆ' },
    { term: 'Next test', en: 'RR or MDR found: send sputum for second-line molecular testing and culture.', th: 'พบการดื้อยา RR, MDR: ส่งเสมหะตรวจอณูชีววิทยาต่อยาแนวที่ 2 และเพาะเลี้ยงเชื้อ' }
  ],
  mdr: [
    { term: 'Multidrug-resistant TB (MDR-TB)', en: 'Resistant to both H and R, with or without resistance to other first-line drugs.', th: 'วัณโรคดื้อยาหลายขนาน ที่ดื้อยา H และ R พร้อมกัน และอาจจะดื้อต่อยา FLD ขนานอื่น ๆ ร่วมด้วยหรือไม่ก็ได้' },
    { term: 'Pre-XDR-TB (WHO 2021)', en: 'MDR-TB that is also resistant to a fluoroquinolone (Lfx, Mfx).', th: 'วัณโรคดื้อยาหลายขนาน ที่ดื้อยา H และ R และยาในกลุ่ม fluoroquinolones (Lfx, Mfx)' },
    { term: 'XDR-TB (WHO 2021)', en: 'Pre-XDR-TB that is also resistant to at least one group A drug (Bdq, Lzd).', th: 'วัณโรคดื้อยาหลายขนาน ที่ดื้อยา H, R, fluoroquinolones (Lfx, Mfx) และดื้อยาในกลุ่ม A (Bdq, Lzd) อย่างน้อย 1 ขนาน' },
    { term: 'Next test', en: 'RR or MDR found: send sputum for second-line molecular testing and culture.', th: 'พบการดื้อยา RR, MDR: ส่งเสมหะตรวจอณูชีววิทยาต่อยาแนวที่ 2 และเพาะเลี้ยงเชื้อ' }
  ]
};
function RegimenDefs({ kind, lang }) {
  const th = lang === 'th';
  const list = REGIMEN_DEFS[kind] || [];
  return (
    <Block id="regimen-def" src={[{ items: WINDOW_SOURCES['regimen-def-' + kind] || [] }]} tone="slate" icon={BookOpen} defaultOpen title={th ? 'คำจำกัดความ' : 'Definition'}>
      <dl className="space-y-2" data-regimen-def={kind}>
        {list.map((d, i) => (
          <div key={i} className="min-w-0">
            <dt className={`font-extrabold ${d.term === 'Next test' ? 'text-indigo-700' : 'text-slate-900'}`}>{d.term === 'Next test' ? (th ? 'การตรวจต่อ' : 'Next test') : d.term}</dt>
            <dd className="text-slate-700 leading-relaxed">{th ? d.th : d.en}</dd>
          </div>
        ))}
      </dl>
    </Block>
  );
}

// Mono-resistant TB: NTP 2021 definitions (p. 75) and Table 6.2 (p. 78)
function MonoResistBody({ kind, lang }) {
  const th = lang === 'th';
  const Row = ({ reg, dur, when }) => (
    <tr className="align-top">
      <td className="p-2.5 font-extrabold text-indigo-700 font-mono whitespace-nowrap">{reg}</td>
      <td className="p-2.5 font-semibold text-slate-700 whitespace-nowrap">{dur}</td>
      <td className="p-2.5 text-slate-700">{when}</td>
    </tr>
  );
  const head = (
    <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
      <tr><th className="p-2.5">{th ? 'สูตรยา' : 'Regimen'}</th><th className="p-2.5">{th ? 'ระยะเวลา' : 'Duration'}</th><th className="p-2.5">{th ? 'เมื่อใช้' : 'When to use'}</th></tr>
    </thead>
  );
  return (
    <div className="p-4 sm:p-6 pb-0 sm:pb-0 space-y-3 text-xs sm:text-sm" data-mono={kind}>
      {kind === 'hr' ? (
        <Block id="mono-h" tone="amber" icon={PillIcon} defaultOpen title={th ? 'สูตรยาวัณโรคดื้อยา H ขนานเดียว (ตาราง 6.2)' : 'Mono-H resistant regimen (Table 6.2)'}>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              {head}
              <tbody className="divide-y divide-slate-100">
                <Row reg="6RZE-FQs" dur={th ? '6 เดือน' : '6 months'} when={th ? 'ไม่ดื้อยากลุ่ม FQs' : 'FQ-susceptible'} />
                <Row reg="6RZE" dur={th ? '6 เดือน' : '6 months'} when={th ? 'ดื้อ หรือไม่แน่ใจว่าดื้อยากลุ่ม FQs' : 'FQ-resistant, or FQ result unknown'} />
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-600 mt-2">{th ? 'FQs ได้แก่ Lfx และ Mfx. ไม่ใช้ isoniazid จึงไม่ใช้ยาเม็ดรวม 4-FDC. สูตรในตารางเป็นแนวทาง สามารถให้ยาในกลุ่มเดียวกันที่เชื้อไวต่อยาได้' : 'FQs = Lfx or Mfx. No isoniazid, so no 4-FDC tablet. The table is a guide: another drug of the same class that the strain is susceptible to may be used.'}</p>
        </Block>
      ) : (
        <Block id="mono-r" tone="violet" icon={PillIcon} defaultOpen title={th ? 'สูตรยาวัณโรคดื้อยา R ขนานเดียว (ตาราง 6.2)' : 'Mono-R resistant regimen (Table 6.2)'}>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              {head}
              <tbody className="divide-y divide-slate-100">
                <Row reg={th ? 'สูตรระยะสั้น Bdq (รับประทานทั้งหมด)' : 'Shorter all-oral Bdq'} dur={th ? '9-11 เดือน' : '9-11 months'} when={th ? 'เลือกเป็นลำดับแรกถ้าไม่มีข้อห้าม' : 'First choice if no contraindication'} />
                <Row reg={th ? 'สูตรระยะยาวเฉพาะราย' : 'Individualized longer'} dur={th ? 'อย่างน้อย 18 เดือน' : '≥ 18 months'} when={th ? 'เมื่อใช้สูตรระยะสั้นไม่ได้' : 'When the shorter regimen cannot be used'} />
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-600 mt-2">{th ? 'รักษาด้วยสูตรยาวัณโรคดื้อยาหลายขนาน (MDR) ดูแผนภูมิ 6.1 และสูตรยาด้านล่าง' : 'Treated with the MDR-TB regimens: see Chart 6.1 and the regimens below.'}</p>
        </Block>
      )}
    </div>
  );
}

// --- Follow-up & monitoring window (NTP 2021 Tables 5.3, 6.8, 6.9; section 5.5) ---
function ScheduleTable({ plan, th }) {
  const cols = th ? plan.colsTh : plan.cols;
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200" data-fu-table>
      <table className="text-left text-xs border-collapse min-w-max">
        <thead className="bg-slate-100 text-slate-700 font-extrabold">
          <tr>
            <th className="p-2 sticky left-0 z-10 bg-slate-100 min-w-[9rem] max-w-[11rem]">{th ? 'การตรวจ' : 'Check'}</th>
            {cols.map((c, i) => <th key={i} className="p-2 text-center whitespace-nowrap">{c}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {plan.rows.map((r, i) => (
            <tr key={i}>
              <td className="p-2 sticky left-0 z-10 bg-white font-semibold text-slate-800 min-w-[9rem] max-w-[11rem]">{th ? r.th : r.en}</td>
              {r.c.map((v, j) => (
                <td key={j} className="p-2 text-center">
                  {v === 'Y' && <span className="inline-block w-2.5 h-2.5 rounded-full bg-indigo-600" role="img" aria-label={th ? 'ตรวจ' : 'yes'} />}
                  {v && v !== 'Y' && <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border-2 border-amber-500 text-[9px] font-bold text-amber-800" role="img" aria-label={(th ? 'ตามเงื่อนไขข้อ ' : 'only if, note ') + v}>{v}</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function ScheduleLegend({ th }) {
  return (
    <p className="text-[11px] text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="inline-flex items-center gap-1"><span className="inline-block w-2.5 h-2.5 rounded-full bg-indigo-600" />{th ? 'ตรวจทุกครั้ง' : 'every time'}</span>
      <span className="inline-flex items-center gap-1"><span className="inline-flex items-center justify-center w-4 h-4 rounded-full border-2 border-amber-500 text-[9px] font-bold text-amber-800">1</span>{th ? 'ตรวจเฉพาะกรณีตามหมายเหตุข้อนั้น' : 'only in the case of that note'}</span>
    </p>
  );
}
function FollowUpModal({ lang, t, onClose }) {
  const th = lang === 'th';
  const [kind, setKind] = useState(() => { try { return localStorage.getItem('tb-followup-kind') || 'ds'; } catch (e) { return 'ds'; } });
  const pick = (k) => { setKind(k); try { localStorage.setItem('tb-followup-kind', k); } catch (e) {} };
  const opts = [
    { id: 'ds', short: 'DS-TB', label: t.guideDstb, on: 'bg-emerald-700 border-emerald-700 text-white' },
    { id: 'shorter', short: th ? 'ดื้อยา ระยะสั้น' : 'DR short', label: th ? 'วัณโรคดื้อยา สูตรระยะสั้น (Bdq)' : 'Drug-resistant: shorter regimen', on: 'bg-rose-700 border-rose-700 text-white' },
    { id: 'longer', short: th ? 'ดื้อยา ระยะยาว' : 'DR long', label: th ? 'วัณโรคดื้อยา สูตรระยะยาว' : 'Drug-resistant: longer regimen', on: 'bg-violet-700 border-violet-700 text-white' }
  ];
  const D = FOLLOWUP_DATA;
  const notes = (list) => (
    <ol className="list-decimal pl-5 space-y-1 text-[11px] text-slate-600">
      {list.map((n, i) => <li key={i}>{th ? n.th : n.en}</li>)}
    </ol>
  );
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200" data-followup-modal>
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-cyan-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div className="hidden sm:block p-2 bg-cyan-100 text-cyan-700 rounded-xl shrink-0"><CalendarCheck className="w-6 h-6" /></div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{t.followupTitle}</h2>
              <p className="text-xs text-slate-600 font-medium">{t.followupSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"><X className="w-5 h-5" /></button>
          </div>
          <div className="w-full grid grid-cols-3 gap-1.5 p-1 bg-white rounded-xl border border-slate-200" role="group" aria-label={th ? 'เลือกประเภทการรักษา' : 'Choose treatment type'} data-followup-pick>
            {opts.map(o => (
              <button key={o.id} onClick={() => pick(o.id)} aria-pressed={kind === o.id} data-fu-kind={o.id} title={o.label}
                className={`min-w-0 px-2 py-2 rounded-lg border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${kind === o.id ? o.on : 'bg-white border-transparent text-slate-600 hover:bg-slate-100'}`}>
                <span className="block truncate">{o.short}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 space-y-3 text-xs sm:text-sm">
          {kind === 'ds' && (
            <>
              <Block id="fu-ds-sched" tone="emerald" icon={CalendarCheck} defaultOpen title={th ? 'ตารางตรวจเมื่อเริ่มรักษาและติดตาม (วัณโรคไวต่อยา 6 เดือน)' : 'Checks at the start and during treatment (drug-susceptible TB, 6 months)'}>
                <div className="space-y-2">
                  <p className="text-[11px] text-slate-600">{th ? 'ด.1-ด.6 = เมื่อสิ้นสุดเดือนที่ 1-6' : 'M1 to M6 = end of month 1 to 6.'}</p>
                  <ScheduleTable plan={D.ds} th={th} />
                  <ScheduleLegend th={th} />
                  {notes(D.ds.notes)}
                </div>
              </Block>
              <Block id="fu-ds-visit" tone="indigo" icon={UserCheck} defaultOpen title={th ? 'ทุกครั้งที่มาพบ' : 'At every visit'}>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                  <li>{th ? 'ประเมินอาการและชั่งน้ำหนักทุกเดือน' : 'Review symptoms and weigh the patient every month.'}</li>
                  <li>{th ? 'ถามเรื่องการมองเห็นทุกครั้ง (ethambutol) โดยเฉพาะผู้สูงอายุ ผู้ที่มีโรคไตอยู่เดิม หรือได้ ethambutol เกิน 2 เดือน' : 'Ask about vision every time (ethambutol), especially in older patients, kidney disease, or ethambutol for more than 2 months.'}</li>
                  <li>{th ? 'ถ้ามองเห็นผิดปกติ: ให้ผู้ป่วยหยุดยาทันที ตรวจการมองเห็นและตาบอดสี และปรึกษาจักษุแพทย์' : 'If vision changes: the patient stops ethambutol at once; test vision and colour vision and ask an eye doctor.'}</li>
                  <li>{th ? 'คลื่นไส้ อาเจียน: เจาะเลือดดู AST/ALT ทุกราย (ดูหน้าต่างตับอักเสบ DILI)' : 'Nausea or vomiting: check AST/ALT in every patient (see the DILI window).'}</li>
                </ul>
              </Block>
              <Block id="fu-ds-decide" tone="amber" icon={AlertTriangle} defaultOpen title={th ? 'จุดตัดสินใจ' : 'Decision points'}>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                  <li>{th ? 'AFB smear ยังบวกเมื่อสิ้นสุดเดือนที่ 2: ส่งตรวจทางอณูชีววิทยา (ถ้าไม่มีผลทดสอบความไวก่อนเริ่มรักษา) และเพาะเชื้อพร้อมทดสอบความไวต่อยา และตรวจ smear ซ้ำเมื่อสิ้นสุดเดือนที่ 3 ดูเกณฑ์ขยายการรักษาเป็น 9 เดือนในหน้าต่างสูตรยา' : 'Smear still positive at the end of month 2: send a molecular test (if no susceptibility result before treatment) and culture with drug susceptibility testing, and repeat the smear at the end of month 3. See the criteria for extending to 9 months in the Regimens window.'}</li>
                  <li>{th ? 'smear หรือ culture ยังบวกเมื่อสิ้นสุดเดือนที่ 5 หรือหลังจากนั้น: นับเป็นรักษาล้มเหลว ส่งตรวจทางอณูชีววิทยาและเพาะเชื้อพร้อมทดสอบความไวต่อยา' : 'Smear or culture still positive at the end of month 5 or later: this is treatment failure. Send a molecular test and culture with drug susceptibility testing.'}</li>
                </ul>
              </Block>
            </>
          )}
          {kind === 'shorter' && (
            <Block id="fu-sr-sched" tone="rose" icon={CalendarCheck} defaultOpen title={th ? 'ตารางตรวจสูตรระยะสั้นชนิดกินที่มี Bdq (ระยะเข้มข้น 4 เดือน + ต่อเนื่อง 5 เดือน)' : 'Shorter all-oral Bdq regimen (4 + 5 months)'}>
              <div className="space-y-2">
                <p className="text-[11px] text-slate-600">{th ? 'ส.1-ส.2 = สัปดาห์ที่ 1-2, ด. = เดือน, +6ด. ถึง +24ด. = หลังสิ้นสุดการรักษา' : 'W = week, M = month, +6m to +24m = months after treatment.'}</p>
                <ScheduleTable plan={D.shorter} th={th} />
                <ScheduleLegend th={th} />
                {notes(D.shorter.notes)}
                <p className="text-[11px] text-slate-600">{th ? D.shorter.after.th : D.shorter.after.en}</p>
                <p className="text-[11px] text-slate-600">{th ? 'ก่อนเริ่มรักษา ควรอธิบายการรักษาและอาการไม่พึงประสงค์ที่อาจเกิดขึ้นให้ผู้ป่วยเข้าใจ ก่อนลงนามยินยอมรับการรักษา (informed consent)' : 'Before starting, explain the treatment and its possible side effects, then get informed consent.'}</p>
              </div>
            </Block>
          )}
          {kind === 'longer' && (
            <Block id="fu-lr-sched" tone="violet" icon={CalendarCheck} defaultOpen title={th ? 'ตารางตรวจสูตรระยะยาว (18-20 เดือน)' : 'Longer regimen (18-20 months)'}>
              <div className="space-y-2">
                <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white" data-fu-longer>
                  {D.longer.rows.map((r, i) => (
                    <li key={i} className="p-2.5">
                      <span className="font-extrabold text-slate-800 block">{th ? r.th : r.en}</span>
                      <span className="text-slate-700">{th ? r.wTh : r.w}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[11px] text-slate-600">{th ? 'Individualized longer regimen: ปรึกษาคณะผู้เชี่ยวชาญวัณโรคดื้อยาระดับเขตก่อนเริ่มรักษา' : 'Individualized longer regimen: talk to the regional drug-resistant TB expert panel before starting.'}</p>
              </div>
            </Block>
          )}
          <Block id="fu-outcomes" tone="slate" icon={BookOpen} title={th ? 'ผลการรักษาวัณโรคไวต่อยา (NTP 2021 หัวข้อ 5.5)' : 'Treatment outcomes, drug-susceptible TB (NTP 2021 section 5.5)'}>
            <div className="space-y-3" data-fu-outcomes>
              <div>
                <span className="font-extrabold text-slate-800 block mb-1">{th ? 'เมื่อสิ้นสุดระยะเข้มข้น (ผู้ป่วย AFB บวกก่อนรักษา สูตรผู้ป่วยใหม่: สิ้นสุดเดือนที่ 2)' : 'End of the intensive phase (smear-positive at the start, new-patient regimen: end of month 2)'}</span>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">{D.outcomes.intensive.map((o, i) => <li key={i}>{th ? o.th : o.en}</li>)}</ul>
              </div>
              <div>
                <span className="font-extrabold text-slate-800 block mb-1">{th ? 'ผลการรักษาสุดท้าย (final outcome)' : 'Final outcome'}</span>
                <dl className="space-y-1.5">
                  {D.outcomes.final.map((o, i) => (
                    <div key={i}><dt className="font-bold text-indigo-700">{th ? o.kTh : o.k}</dt><dd className="text-slate-700">{th ? o.th : o.en}</dd></div>
                  ))}
                </dl>
                <p className="font-bold text-slate-800 mt-2">{th ? D.outcomes.success.th : D.outcomes.success.en}</p>
              </div>
            </div>
          </Block>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">{t.closeBtn}</button>
        </div>
      </div>
    </div>
  );
}

// --- 4. DstbModal (สูตรมาตรฐาน 2HRZE/4HR) ---
function DstbModal({ lang, t, onClose, embedded }) {
  const data = REGIMENS_DATA.dstb;
  const body = (
      <>
        <div className={`p-4 sm:p-6 ${embedded ? '' : 'overflow-y-auto'} space-y-3 text-xs sm:text-sm`}>
          {/* Standard Formula Banner */}
          <Block id="dstb-formula" tone="emerald" icon={ShieldCheck} defaultOpen title={lang === 'th' ? 'สูตรยามาตรฐานผู้ป่วยรายใหม่' : 'Standard First-Line Regimen'}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-xl font-black text-emerald-900 font-mono">{data.standardFormula}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                {lang === 'th' ? 'ระยะเวลารวม' : 'Total Duration'}
              </span>
              <span className="font-extrabold text-slate-800 text-sm">{lang === 'th' ? data.durationTotalTh : data.durationTotal}</span>
            </div>
          </div>
          </Block>

          {/* Phase 1 & Phase 2 */}
          <Block id="dstb-phases" tone="indigo" icon={PillIcon} defaultOpen title={lang === 'th' ? 'ระยะการรักษา' : 'Treatment phases'}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.phases.map((ph, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="font-extrabold text-slate-900 text-sm block">{ph.phaseName}</span>
                <span className="font-mono font-bold text-base text-indigo-700 block">{ph.drugsShort} ({ph.duration})</span>
                <p className="text-xs text-slate-600 font-medium">{ph.pearl}</p>
                <div className="pt-2 border-t border-slate-200 text-xs text-slate-700">
                  <span className="font-bold text-slate-800 block mb-0.5">FDC Option:</span>
                  <span>{lang === 'th' ? ph.fdcOptionTh : ph.fdcOption}</span>
                </div>
              </div>
            ))}
          </div>
          </Block>

          {/* Extension indications */}
          <Block id="dstb-extend" tone="amber" icon={AlertTriangle} title={lang === 'th' ? 'ข้อบ่งชี้ในการขยายระยะเวลาการรักษาเป็น 9 เดือน (2HRZE / 7HR)' : 'Indications for Extending Continuation Phase to 7 Months'} className="space-y-2">
            {data.extensionIndications.map((ext, idx) => (
              <div key={idx} className="text-xs text-amber-950 space-y-1">
                <p className="font-bold">{lang === 'th' ? ext.indicationTh : ext.indication}</p>
                <p className="leading-relaxed font-medium">{lang === 'th' ? ext.detailTh : ext.detail}</p>
                <p className="text-[11px] text-slate-500 font-semibold mt-1">Ref: {ext.reference}</p>
              </div>
            ))}
          </Block>
        </div>
      </>
  );
  if (embedded) return body;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-emerald-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div className="hidden sm:block p-2 bg-emerald-100 text-emerald-700 rounded-xl shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{data.title}</h2>
              <p className="text-xs text-slate-600 font-medium">{data.titleTh}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {body}

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- 5. DiliModal (ตับอักเสบจากยา & Re-challenge) ---
function DiliModal({ lang, t, onClose }) {
  const [altVal, setAltVal] = useState('');
  const [ulnVal, setUlnVal] = useState('40');
  const [biliVal, setBiliVal] = useState('');
  const [hasSymptoms, setHasSymptoms] = useState(false);

  const alt = parseFloat(altVal) || 0;
  const uln = parseFloat(ulnVal) || 40;
  const bili = parseFloat(biliVal) || 0;
  const ratio = alt / uln;

  let assessment = null;

  if (alt > 0 || bili > 0) {
    if (bili > 3.0 && ratio < 3.0) {
      assessment = {
        action: 'stopR',
        titleEn: 'STOP RIFAMPICIN (R) ONLY',
        titleTh: 'หยุดเฉพาะยา RIFAMPICIN (R) ทันที',
        tone: 'bg-amber-50 border-amber-500 text-amber-900',
        detailEn: 'Total Bilirubin > 3 mg/dL with AST/ALT < 3x ULN. Characteristic of Rifampicin-induced cholestasis/unconjugated hyperbilirubinemia. Continue H, Z, E with close monitoring.',
        detailTh: 'Total Bilirubin > 3 มก./ดล. โดยเอนไซม์ตับ AST/ALT ปกติหรือขึ้นไม่เกิน 3 เท่า ให้หยุดเฉพาะยา R ยา H, Z, E สามารถให้ต่อได้ภายใต้การตรวจติดตามใกล้ชิด'
      };
    } else if (ratio > 5.0 || (ratio > 3.0 && hasSymptoms)) {
      assessment = {
        action: 'stopAll',
        titleEn: 'STOP H, R, AND Z IMMEDIATELY!',
        titleTh: 'หยุดยา H, R และ Z ทันที!',
        tone: 'bg-rose-50 border-rose-500 text-rose-900',
        detailEn: 'AST/ALT > 5x ULN (asymptomatic) OR > 3x ULN with hepatitis symptoms (nausea, vomiting, abdominal pain, jaundice). Stop all hepatotoxic agents! Consider temporary bridging regimen: Ethambutol (E) + Levofloxacin (Lfx) + Amikacin (Am).',
        detailTh: 'เอนไซม์ตับ AST/ALT > 5 เท่าของค่าปกติ (แม้ไม่มีอาการ) หรือ > 3 เท่าร่วมกับมีอาการตับอักเสบ ให้หยุดยา H, R, Z ทันที! พิจารณาให้ยาทางเลือกชั่วคราวที่ไม่ทำลายตับ: E + Lfx + Am'
      };
    } else if (ratio <= 3.0 && hasSymptoms) {
      assessment = {
        action: 'symptomCheck',
        titleEn: 'Continue TB Drugs & Recheck LFTs in 3 Days',
        titleTh: 'รับประทานยาต่อ สืบค้นสาเหตุอื่น และตรวจซ้ำใน 3 วัน',
        tone: 'bg-yellow-50 border-yellow-500 text-yellow-900',
        detailEn: 'AST/ALT <= 3x ULN with symptoms. Continue anti-TB medications, search for other concurrent etiologies of nausea/vomiting, and recheck LFTs within 3 days.',
        detailTh: 'AST/ALT <= 3 เท่าร่วมกับมีอาการคลื่นไส้อาเจียน ให้รับประทานยาต่อ หาสาเหตุร่วมอื่น และตรวจซ้ำการทำงานของตับภายใน 3 วัน'
      };
    } else {
      assessment = {
        action: 'mild',
        titleEn: 'Mild Elevation: Continue TB Therapy with Weekly LFTs',
        titleTh: 'เอนไซม์ขึ้นเล็กน้อย: รับประทานยาต่อและตรวจตับทุก 1 สัปดาห์',
        tone: 'bg-emerald-50 border-emerald-500 text-emerald-900',
        detailEn: 'AST/ALT < 5x ULN without symptoms. Continue standard regimen and monitor LFTs weekly until stabilized.',
        detailTh: 'AST/ALT < 5 เท่าโดยไม่มีอาการ สามารถรับประทานยาต่อได้ และเจาะตรวจการทำงานของตับทุก 1 สัปดาห์'
      };
    }
  }

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-amber-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div className="hidden sm:block p-2 bg-amber-100 text-amber-700 rounded-xl shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{t.diliTitle}</h2>
              <p className="text-xs text-slate-600 font-medium">{t.diliSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 text-xs sm:text-sm">
          {/* Lab Evaluation Calculator */}
          <Block id="dili-lab" tone="amber" icon={ActivityIcon} defaultOpen title={t.diliLabTitle} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">{t.astAltLabel}</label>
                <input
                  type="number"
                  placeholder="e.g. 150"
                  value={altVal}
                  onChange={(e) => setAltVal(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-300 font-mono font-bold text-sm bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">{t.astAltUln}</label>
                <input
                  type="number"
                  placeholder="e.g. 40"
                  value={ulnVal}
                  onChange={(e) => setUlnVal(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-300 font-mono font-bold text-sm bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">{t.tbiliLabel}</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 1.2"
                  value={biliVal}
                  onChange={(e) => setBiliVal(e.target.value)}
                  className="w-full p-2 rounded-lg border border-slate-300 font-mono font-bold text-sm bg-white"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={hasSymptoms}
                onChange={(e) => setHasSymptoms(e.target.checked)}
                className="w-4 h-4 text-rose-600 rounded"
              />
              <span className="text-xs font-semibold text-slate-700">{t.symptomCheckbox}</span>
            </label>

            {/* Assessment Banner */}
            {assessment && (
              <div className={`p-4 rounded-xl border-2 space-y-1.5 animate-in fade-in ${assessment.tone}`}>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <span className="font-black text-sm">{lang === 'th' ? assessment.titleTh : assessment.titleEn}</span>
                </div>
                <p className="text-xs font-medium leading-relaxed">
                  {lang === 'th' ? assessment.detailTh : assessment.detailEn}
                </p>
              </div>
            )}
          </Block>

          {/* 3-Week Re-challenge Protocol (Structured NTP 2021) */}
          <Block id="dili-rechallenge" tone="indigo" icon={RefreshCw} title={t.rechallengeStepTitle} className="space-y-4">
            <div>
              <p className="text-xs text-slate-500 font-medium">
                {lang === 'th' ? 'เริ่มเมื่อ AST/ALT < 2 เท่าของค่าปกติ และ Total Bilirubin < 1.5 มก./ดล.' : 'Initiate only after AST/ALT < 2x ULN and Total Bilirubin < 1.5 mg/dL'}
              </p>
            </div>

            <div className="space-y-3">
              {[
                { week: lang === 'th' ? 'สัปดาห์ที่ 1' : 'Week 1', drug: 'Isoniazid (H)', dose: '300 mg/day', noteEn: 'Start H at standard full dose. Check AST/ALT & Bilirubin at Day 7 before adding next drug.', noteTh: 'เริ่มยา H ในขนาดปกติ 300 มก. เจาะเลือดดู AST/ALT และบิลิรูบินเมื่อครบ 7 วัน หากปกติจึงเริ่มยาตัวถัดไป' },
                { week: lang === 'th' ? 'สัปดาห์ที่ 2' : 'Week 2', drug: 'Rifampicin (R)', dose: '450 - 600 mg/day', noteEn: 'Add R at standard full dose. Check AST/ALT & Bilirubin at Day 14 before adding next drug.', noteTh: 'เพิ่มยา R ในขนาดปกติ (450-600 มก.) เจาะเลือดดูเอนไซม์ตับเมื่อครบ 7 วัน (วันที่ 14) หากปกติจึงเริ่มยาตัวถัดไป' },
                { week: lang === 'th' ? 'สัปดาห์ที่ 3' : 'Week 3', drug: 'Pyrazinamide (Z)', dose: '1,000 - 1,500 mg/day', noteEn: 'Add Z last at full dose. Check AST/ALT & Bilirubin at Day 21.', noteTh: 'เพิ่มยา Z เป็นตัวสุดท้ายในขนาดปกติ เจาะเลือดดูเอนไซม์ตับเมื่อครบวันที่ 21' }
              ].map((step, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
                  <span className="px-2 py-1 rounded bg-indigo-600 text-white font-extrabold text-[11px] shrink-0">
                    {step.week}
                  </span>
                  <div className="space-y-0.5 flex-1">
                    <span className="font-bold text-slate-900 text-xs">{step.drug} ({step.dose})</span>
                    <p className="text-xs text-slate-600 font-medium">{lang === 'th' ? step.noteTh : step.noteEn}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-900 font-semibold space-y-1">
              <p>⛔ <strong>{lang === 'th' ? 'ข้อห้ามเด็ดขาด:' : 'Permanent Contraindication:'}</strong> {lang === 'th' ? 'ในกรณีที่เป็น Fulminant Hepatitis ห้ามกลับมาใช้ยาในกลุ่มนี้อีกเด็ดขาด' : 'In case of fulminant hepatitis, never re-challenge H, R, or Z!'}</p>
              <p>⚠️ {lang === 'th' ? 'หากเอนไซม์ตับสูงขึ้นซ้ำระหว่างให้ยาตัวใด ให้หยุดยาตัวนั้นทันที และห้ามใช้ยานั้นอีก ปรับสูตรยาที่เหลือให้เหมาะสม' : 'If transaminases rebound during re-challenge of any drug, permanently stop that agent and formulate an alternative non-hepatotoxic regimen.'}</p>
            </div>
          </Block>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- 6. CalculatorModal (เครื่องคำนวณขนาดยาตามน้ำหนัก & FDC) ---
// --- Printable treatment plan (adult DS-TB / Hr-TB): opens one A4 page and prints it ---
function buildPlanHtml(p, th) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const T2 = (en, thx) => esc(th ? thx : en);
  const rows = p.rows.map(r => '<tr><td>' + esc(r[0]) + '</td><td class="n">' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>').join('');
  const list = (arr) => '<ul>' + arr.map(x => '<li>' + esc(th ? x.th : x.en) + '</li>').join('') + '</ul>';
  const fd = FOLLOWUP_DATA.ds;
  const cols = th ? fd.colsTh : fd.cols;
  const fu = '<table class="fu"><tr><th></th>' + cols.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr>' +
    fd.rows.map(r => '<tr><td class="l">' + esc(th ? r.th : r.en) + '</td>' + r.c.map(v => '<td>' + (v === 'Y' ? '&#9679;' : esc(v)) + '</td>').join('') + '</tr>').join('') + '</table>';
  const css = 'body{font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#111;margin:0;padding:14mm;font-size:12px;line-height:1.4}h1{font-size:18px;margin:0 0 2px}h2{font-size:13px;margin:14px 0 4px;border-bottom:1px solid #999;padding-bottom:2px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:3px 5px;text-align:left;vertical-align:top}th{background:#eee}.n{font-weight:700;white-space:nowrap}.fu td,.fu th{text-align:center;font-size:10px;padding:2px 3px}.fu td.l{text-align:left}ul{margin:2px 0;padding-left:18px}.meta{color:#333}.src{font-size:10px;color:#444;margin-top:12px}@page{size:A4;margin:0}';
  return '<!doctype html><html lang="' + (th ? 'th' : 'en') + '"><head><meta charset="utf-8"><title>' + T2('TB treatment plan', 'แผนการรักษาวัณโรค') + '</title><style>' + css + '</style></head><body>' +
    '<h1>' + T2('TB treatment plan', 'แผนการรักษาวัณโรค') + ': ' + esc(p.regimen) + '</h1>' +
    '<div class="meta">' + T2('Weight', 'น้ำหนัก') + ' ' + esc(p.wt) + ' kg · ' + T2('Age', 'อายุ') + ' ' + esc(p.age) + ' · ' + esc(p.sexLine) + (p.crcl ? ' · CrCl ' + esc(p.crcl) : '') + ' · ' + esc(p.date) + '</div>' +
    '<h2>' + T2('Daily doses', 'ขนาดยาต่อวัน') + '</h2><table><tr><th>' + T2('Medicine', 'ยา') + '</th><th>' + T2('Dose', 'ขนาด') + '</th><th>' + T2('Note', 'หมายเหตุ') + '</th></tr>' + rows + '</table>' +
    (p.renalNote ? '<p><b>' + esc(p.renalNote) + '</b></p>' : '') +
    '<h2>' + T2('Advice for the patient', 'คำแนะนำสำหรับผู้ป่วย') + '</h2>' + list(PLAN_ADVICE.general) +
    '<b>' + T2('Stop and see the doctor', 'หยุดยาและพบแพทย์เมื่อ') + '</b>' + list(PLAN_ADVICE.stop) +
    '<b>' + T2('Mild effects (can usually keep taking the medicines)', 'อาการไม่รุนแรง (มักกินยาต่อได้)') + '</b>' + list(PLAN_ADVICE.mild) +
    '<h2>' + T2('Checks during treatment', 'การตรวจระหว่างการรักษา') + '</h2>' + (p.ds ? fu : '<p>' + T2('Follow the schedule chosen by the doctor.', 'ตามตารางที่แพทย์กำหนด') + '</p>') +
    '<div class="src">' + T2('Source: National Tuberculosis Control Programme Guideline, Thailand 2021 (Tables 5.1, 5.2, 5.3, 5.9). This page is a reference aid and does not replace the doctor\'s judgement.', 'แหล่งอ้างอิง: แนวทางการควบคุมวัณโรคประเทศไทย พ.ศ. 2564 (ตาราง 5.1, 5.2, 5.3, 5.9) เอกสารนี้เป็นเครื่องช่วยอ้างอิง ไม่แทนการตัดสินใจของแพทย์') + '</div>' +
    '</body></html>';
}
function printPlan(p, th) {
  const html = buildPlanHtml(p, th);
  const w = window.open('', '_blank');
  if (w) { w.document.open(); w.document.write(html); w.document.close(); w.focus(); setTimeout(() => { try { w.print(); } catch (e) {} }, 300); return; }
  const f = document.createElement('iframe');
  f.style.cssText = 'position:fixed;width:0;height:0;border:0';
  f.srcdoc = html;
  f.onload = () => { try { f.contentWindow.print(); } catch (e) {} setTimeout(() => f.remove(), 2000); };
  document.body.appendChild(f);
}

function CalculatorModal({ lang, t, onClose, embedded, fixedRegimen }) {
  const L = (en, th) => (lang === 'th' ? th : en);
  const [weight, setWeight] = useState('50');
  const [age, setAge] = useState('30');
  const [ownRegimen, setRegimen] = useState('dstb'); // dstb, shorterMdr, tpt
  const regimen = fixedRegimen || ownRegimen;
  const showRenal = !!fixedRegimen && fixedRegimen !== 'tpt'; // only in the Regimens window
  const [sex, setSex] = useState('m');
  const [scr, setScr] = useState('');

  const wt = parseFloat(weight) || 50;
  const ag = parseFloat(age) || 30;
  // Cockcroft-Gault (Nephron 1976;16:31-41): ((140 - age) x weight) / (72 x SCr), x 0.85 for women; adults only
  const scrN = parseFloat(scr);
  const crcl = showRenal && scrN > 0 && ag >= 18 ? ((140 - ag) * wt) / (72 * scrN) * (sex === 'f' ? 0.85 : 1) : null;
  const RENAL_DRUGS = { dstb: ['H', 'R', 'Z', 'E', 'FDC4'], hr: ['R', 'Z', 'E', 'Lfx'], shorterMdr: ['Bdq', 'Lfx', 'Mfx', 'Eto', 'Cfz', 'Z', 'H', 'E'] };

  // Adult DS-TB Calculation
  const isPediatric = ag < 15;
  const hMg = isPediatric ? Math.min(300, Math.round(wt * 10)) : (wt < 35 ? Math.round(wt * 5) : 300);
  const under35 = !isPediatric && wt < 35; // NTP Table 5.1 footnote: under 35 kg (or over 70 kg) calculate by body weight
  const rMg = isPediatric ? Math.min(600, Math.round(wt * 15)) : (under35 ? Math.round(wt * 10 / 10) * 10 : (wt < 50 ? 450 : 600));
  const zMg = isPediatric ? Math.min(2000, Math.round(wt * 35)) : (under35 ? Math.round(wt * 25 / 10) * 10 : (wt < 50 ? 1000 : wt < 70 ? 1500 : 2000));
  const eMg = isPediatric ? Math.min(1200, Math.round(wt * 20)) : (under35 ? Math.round(wt * 15 / 10) * 10 : (wt < 50 ? 800 : wt < 70 ? 1000 : 1200));

  // 4-FDC Tablets
  let fdc4Tabs = 0;
  let fdc2Tabs = 0;
  if (!isPediatric) {
    if (wt >= 30 && wt <= 39) { fdc4Tabs = 2; fdc2Tabs = 2; }
    else if (wt >= 40 && wt <= 54) { fdc4Tabs = 3; fdc2Tabs = 3; }
    else if (wt >= 55 && wt <= 70) { fdc4Tabs = 4; fdc2Tabs = 4; }
    else if (wt > 70) { fdc4Tabs = 5; fdc2Tabs = 5; }
  }

  // Shorter MDR Weight Band (Table 6.3 bands; no gaps, under 30 kg is not covered)
  const mdrUnder30 = wt < 30;
  let mdrBand = 'w30_35', mdrBandLabel = '30 - 35 kg';
  if (wt >= 36 && wt < 46) { mdrBand = 'w36_45'; mdrBandLabel = '36 - 45 kg'; }
  else if (wt >= 46 && wt < 56) { mdrBand = 'w46_55'; mdrBandLabel = '46 - 55 kg'; }
  else if (wt >= 56 && wt <= 70) { mdrBand = 'w56_70'; mdrBandLabel = '56 - 70 kg'; }
  else if (wt > 70) { mdrBand = 'w70plus'; mdrBandLabel = '> 70 kg'; }
  else if (wt > 35) { mdrBand = 'w30_35'; mdrBandLabel = '30 - 35 kg'; }

  const body = (
      <>
        <div className={embedded ? 'space-y-3 text-xs sm:text-sm' : 'p-4 sm:p-6 overflow-y-auto space-y-3 text-xs sm:text-sm'}>
          {/* Controls */}
          <Block id="calc-input" tone="slate" icon={CalculatorIcon} defaultOpen title={lang === 'th' ? 'ข้อมูลผู้ป่วย' : 'Patient details'}>
          <div className={`grid grid-cols-1 ${fixedRegimen ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-3`}>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">{t.weightInputLabel}</label>
              <input
                type="number"
                min="5"
                max="150"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full p-2 rounded-lg border border-slate-300 font-mono font-bold text-base bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">{t.ageInputLabel}</label>
              <input
                type="number"
                min="0"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full p-2 rounded-lg border border-slate-300 font-mono font-bold text-base bg-white"
              />
            </div>
            {!fixedRegimen && <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">{t.regimenTypeLabel}</label>
              <select
                value={regimen}
                onChange={(e) => setRegimen(e.target.value)}
                className="w-full p-2 rounded-lg border border-slate-300 font-bold text-xs bg-white h-10"
              >
                <option value="dstb">DS-TB (2HRZE / 4HR)</option>
                <option value="shorterMdr">Shorter Oral MDR-TB (Bdq)</option>
                <option value="tpt">LTBI / TPT (3HP, 1HP, 4R)</option>
              </select>
            </div>}
            {showRenal && <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">{L('Sex', 'เพศ')}</label>
              <div className="grid grid-cols-2 gap-1 p-0.5 rounded-lg border border-slate-300 bg-white h-10" role="group" aria-label={L('Sex', 'เพศ')} data-crcl-sex>
                {[['m', L('Male', 'ชาย')], ['f', L('Female', 'หญิง')]].map(([v, lab]) => (
                  <button key={v} type="button" onClick={() => setSex(v)} aria-pressed={sex === v} className={`rounded-md text-xs font-bold cursor-pointer transition-colors ${sex === v ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>{lab}</button>
                ))}
              </div>
            </div>}
            {showRenal && <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">{L('Serum creatinine (mg/dL)', 'ครีเอตินินในเลือด (มก./ดล.)')}</label>
              <input type="number" min="0.1" max="20" step="0.1" inputMode="decimal" placeholder={L('e.g. 1.0', 'เช่น 1.0')} value={scr} onChange={(e) => setScr(e.target.value)} data-crcl-scr
                className="w-full p-2 rounded-lg border border-slate-300 font-mono font-bold text-base bg-white" />
            </div>}
          </div>
          </Block>

          {showRenal && (regimen === 'dstb' || regimen === 'hr') && ag >= 18 && (
            <button type="button" data-print-plan className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold cursor-pointer"
              onClick={() => {
                const dstb = regimen === 'dstb';
                const rows = dstb
                  ? [['Isoniazid (H)', hMg + ' mg', L('once daily', 'วันละครั้ง')], ['Rifampicin (R)', rMg + ' mg', L('once daily', 'วันละครั้ง')], ['Pyrazinamide (Z)', zMg + ' mg', L('months 1-2 only', 'เฉพาะ 2 เดือนแรก')], ['Ethambutol (E)', eMg + ' mg', L('months 1-2 only', 'เฉพาะ 2 เดือนแรก')]].concat(fdc4Tabs ? [['4-FDC (Forecox-Trac)', fdc4Tabs + L(' tablets', ' เม็ด'), L('months 1-2', 'เดือนที่ 1-2')], ['2-FDC (RH 150/75)', fdc2Tabs + L(' tablets', ' เม็ด'), L('months 3-6', 'เดือนที่ 3-6')]] : [])
                  : [['Rifampicin (R)', rMg + ' mg', L('once daily', 'วันละครั้ง')], ['Pyrazinamide (Z)', zMg + ' mg', L('once daily', 'วันละครั้ง')], ['Ethambutol (E)', eMg + ' mg', L('once daily', 'วันละครั้ง')], ['Levofloxacin (Lfx)', '750 mg', L('once daily (omit if FQ-resistant or unknown)', 'วันละครั้ง (ไม่ให้ถ้าดื้อหรือไม่แน่ใจว่าดื้อ FQs)')]];
                printPlan({
                  regimen: dstb ? '2HRZE / 4HR' : '6(H)RZE-Lfx', rows, ds: dstb, wt, age: ag,
                  sexLine: sex === 'f' ? L('Female', 'หญิง') : L('Male', 'ชาย'),
                  crcl: crcl !== null ? Math.round(crcl) + ' ' + L('mL/min', 'มล./นาที') : '',
                  renalNote: crcl !== null && crcl < 30 ? L('CrCl below 30 mL/min: doses must be adjusted (NTP Table 5.9).', 'CrCl ต่ำกว่า 30 มล./นาที ต้องปรับขนาดยา (ตาราง 5.9)') : '',
                  date: new Date().toISOString().slice(0, 10)
                }, lang === 'th');
              }}>
              <CalendarCheck className="w-4 h-4" />{L('Print treatment plan', 'พิมพ์แผนการรักษา')}
            </button>
          )}

          {/* CrCl and renal dosing for the chosen regimen */}
          {showRenal && (
            <Block id="calc-crcl" tone={crcl !== null && crcl < 30 ? 'amber' : 'cyan'} icon={ActivityIcon} defaultOpen title={L('Creatinine clearance & renal dosing', 'ค่าการกรองครีเอตินินและการปรับยาในโรคไต')}
              src={[{ items: [T('5.9', '69', { note: 'adjust when CrCl < 30 mL/min or haemodialysis', noteTh: 'ปรับยาเมื่อ CrCl < 30 มล./นาที หรือฟอกเลือด' }), { k: 'T', n: '9', ref: 'atsdr', note: 'second-line drugs', noteTh: 'ยาแนวที่สอง' }, { k: 'S', n: 'formula', ref: 'cg' }] }]}>
              <div className="space-y-2" data-crcl>
                {crcl === null ? (
                  <p className="text-slate-600">{ag < 18
                    ? L('Cockcroft-Gault is for adults (18 years and over).', 'สูตร Cockcroft-Gault ใช้ในผู้ใหญ่ (อายุ 18 ปีขึ้นไป)')
                    : L('Enter serum creatinine to estimate CrCl.', 'ใส่ค่าครีเอตินินในเลือดเพื่อประมาณ CrCl')}</p>
                ) : (
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-slate-600 font-semibold">{L('Estimated CrCl', 'CrCl โดยประมาณ')}:</span>
                    <span className={`font-mono font-black text-lg ${crcl < 30 ? 'text-amber-700' : 'text-slate-900'}`} data-crcl-value>{Math.round(crcl)} {L('mL/min', 'มล./นาที')}</span>
                    <span className={`text-[11px] font-bold rounded border px-1.5 py-0.5 ${crcl < 30 ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}>{crcl < 30 ? L('< 30: adjust doses (Table 5.9)', '< 30: ปรับขนาดยา (ตาราง 5.9)') : L('≥ 30: no first-line change (Table 5.9)', '≥ 30: ไม่ต้องปรับยาแนวที่หนึ่ง (ตาราง 5.9)')}</span>
                  </div>
                )}
                <p className="text-[11px] text-slate-600">{L('Cockcroft-Gault: (140 − age) × weight ÷ (72 × creatinine), × 0.85 for women. On haemodialysis, use the renal doses whatever the CrCl.', 'Cockcroft-Gault: (140 − อายุ) × น้ำหนัก ÷ (72 × ครีเอตินิน) คูณ 0.85 ในผู้หญิง ผู้ป่วยที่ฟอกเลือดให้ใช้ขนาดยาในโรคไตไม่ว่า CrCl เท่าใด')}</p>
                <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white" data-crcl-drugs>
                  {(RENAL_DRUGS[regimen] || []).map(id => {
                    const d = DRUGS_DATA.find(x => x.id === id);
                    if (!d) return null;
                    const adj = d.tags.includes('renal-adjust');
                    const hot = adj && crcl !== null && crcl < 30;
                    const rsrc = (DRUG_SOURCES[id] && DRUG_SOURCES[id].renalDose) || [];
                    return (
                      <li key={id} className={`p-2 text-xs ${hot ? 'bg-amber-50' : ''}`}>
                        <span className={`font-extrabold ${hot ? 'text-amber-800' : 'text-slate-800'}`}>{d.name}</span>
                        <span className="text-slate-700"> · {lang === 'th' && d.renalDoseTh ? d.renalDoseTh : d.renalDose}</span>
                        <span className="block text-[10px] text-slate-600" data-renal-src>{rsrc.length ? fmtSrcList(rsrc, lang === 'th') : L('No source recorded for this renal dose.', 'ยังไม่มีแหล่งอ้างอิงของขนาดยานี้')}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Block>
          )}

          {/* Result for DS-TB */}
          {regimen === 'dstb' && (
            <div className="space-y-3">
              {/* FDC Recommendation Box */}
              {!isPediatric ? (
                <Block id="calc-fdc" tone="indigo" icon={PillIcon} defaultOpen title={t.fdcTitle}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-white p-3 rounded-lg border border-indigo-100">
                      <span className="font-bold text-slate-500 block">{L('Intensive phase (2 months):', 'ระยะเข้มข้น (2 เดือน):')}</span>
                      <span className="font-extrabold text-indigo-700 text-base">4-FDC (RHZE 150/75/400/275 mg)</span>
                      <span className="text-[11px] font-semibold text-slate-600 block">{lang === 'th' ? 'ชื่อการค้า: Forecox-Trac' : 'Brand: Forecox-Trac'}</span>
                      <span className="font-black text-rose-600 text-base block mt-1">{fdc4Tabs} {L('tablets once daily', 'เม็ด วันละครั้ง')}</span>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-indigo-100">
                      <span className="font-bold text-slate-500 block">{L('Continuation phase (4 months):', 'ระยะต่อเนื่อง (4 เดือน):')}</span>
                      <span className="font-extrabold text-indigo-700 text-base">2-FDC (RH 150/75 mg)</span>
                      <span className="font-black text-rose-600 text-base block mt-1">{fdc2Tabs} {L('tablets once daily', 'เม็ด วันละครั้ง')}</span>
                    </div>
                  </div>
                </Block>
              ) : (
                <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-teal-900 text-xs">
                  <span className="font-bold block mb-1">👶 {L('Child (under 15 years)', 'ผู้ป่วยเด็ก (อายุน้อยกว่า 15 ปี)')}</span>
                  <p>{L('Use the dispersible child FDC (RHZ 75/50/150 mg) with single ethambutol 100 mg tablets.', 'แนะนำใช้ยาเม็ดแตกตัวในน้ำ (Dispersible FDC) สูตรเด็ก RHZ 75/50/150 มก. ร่วมกับ Ethambutol เม็ดเดี่ยว 100 มก.')}</p>
                </div>
              )}

              {/* Single Drug Breakdown */}
              <Block id="calc-single" tone="teal" icon={PillIcon} defaultOpen title={t.singleDrugsTitle}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-200 text-center">
                    <span className="font-extrabold text-blue-700 block text-xs">Isoniazid (H)</span>
                    <span className="font-black text-base text-slate-900 font-mono mt-1 block">{hMg} mg</span>
                    <span className="text-[10px] text-slate-600">{(hMg / wt).toFixed(1)} mg/kg</span>
                  </div>
                  <div className="p-3 bg-red-50/60 rounded-xl border border-red-200 text-center">
                    <span className="font-extrabold text-red-700 block text-xs">Rifampicin (R)</span>
                    <span className="font-black text-base text-slate-900 font-mono mt-1 block">{rMg} mg</span>
                    <span className="text-[10px] text-slate-600">{(rMg / wt).toFixed(1)} mg/kg</span>
                  </div>
                  <div className="p-3 bg-purple-50/60 rounded-xl border border-purple-200 text-center">
                    <span className="font-extrabold text-purple-700 block text-xs">Pyrazinamide (Z)</span>
                    <span className="font-black text-base text-slate-900 font-mono mt-1 block">{zMg} mg</span>
                    <span className="text-[10px] text-slate-600">{(zMg / wt).toFixed(1)} mg/kg</span>
                  </div>
                  <div className="p-3 bg-teal-50/60 rounded-xl border border-teal-200 text-center">
                    <span className="font-extrabold text-teal-700 block text-xs">Ethambutol (E)</span>
                    <span className="font-black text-base text-slate-900 font-mono mt-1 block">{eMg} mg</span>
                    <span className="text-[10px] text-slate-600">{(eMg / wt).toFixed(1)} mg/kg</span>
                  </div>
                </div>
                {(under35 || wt > 70) && (
                  <p className="text-[11px] text-amber-800 mt-2" data-weight-note>{under35
                    ? L('Under 35 kg the NTP says to calculate by body weight (Table 5.1 ranges: R 8-12, Z 20-30, E 15-20 mg/kg; H 4-6 mg/kg). Shown here: R 10, Z 25, E 15 mg/kg.', 'น้ำหนักต่ำกว่า 35 กก. NTP ให้คำนวณตามน้ำหนักตัว (ช่วงตาราง 5.1: R 8-12, Z 20-30, E 15-20 มก./กก. H 4-6 มก./กก.) ที่แสดง: R 10, Z 25, E 15 มก./กก.')
                    : L('Over 70 kg the NTP says to calculate by body weight. The Table 5.1 doses are shown; check the mg/kg against R 8-12, Z 20-30, E 15-20.', 'น้ำหนักมากกว่า 70 กก. NTP ให้คำนวณตามน้ำหนักตัว ที่แสดงคือขนาดตามตาราง 5.1 ควรตรวจ มก./กก. เทียบ R 8-12, Z 20-30, E 15-20')}</p>
                )}
              </Block>
            </div>
          )}

          {/* Result for Shorter MDR */}
          {regimen === 'shorterMdr' && (
            <div className="space-y-3">
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-900">
                <span className="font-bold block">{mdrUnder30 ? L('Under 30 kg: Table 6.3 does not cover this weight; follow the schedule for patients under 15 years (Table 7.1).', 'น้ำหนักต่ำกว่า 30 กก.: ตาราง 6.3 ไม่ครอบคลุม ให้ใช้ขนาดตามตารางผู้ป่วยอายุน้อยกว่า 15 ปี (ตาราง 7.1)') : L('Weight band:', 'ช่วงน้ำหนัก:') + ' ' + mdrBandLabel}</span>
                <span>{L('Daily doses for the shorter all-oral bedaquiline regimen (NTP 2021 Table 6.3):', 'ขนาดยาต่อวันสำหรับสูตรระยะสั้น Bedaquiline รับประทานทั้งหมด (ตาราง 6.3 NTP 2021):')}</span>
              </div>
              {!mdrUnder30 && <Block id="calc-mdr" tone="rose" icon={PillIcon} defaultOpen title={lang === 'th' ? 'ขนาดยาสูตรระยะสั้น (ตาราง 6.3)' : 'Shorter regimen doses (Table 6.3)'} className="space-y-2">
                {REGIMENS_DATA.mdrShorter.weightBandTable.map((row, idx) => (
                  <div key={idx} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">{row.drug}</span>
                    <span className="font-extrabold text-rose-700 font-mono text-sm">{row[mdrBand]}</span>
                  </div>
                ))}
              </Block>}
            </div>
          )}

          {/* Result for Hr-TB: R, Z, E by weight (Table 5.1) + FQ */}
          {regimen === 'hr' && (
            <Block id="calc-hr" tone="amber" icon={PillIcon} defaultOpen title={lang === 'th' ? 'ขนาดยาสูตร 6RZE-FQs (ดื้อยา H)' : '6RZE-FQs doses (Hr-TB)'}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[['Rifampicin (R)', rMg], ['Pyrazinamide (Z)', zMg], ['Ethambutol (E)', eMg]].map(([n, mg]) => (
                  <div key={n} className="p-2.5 bg-white rounded-lg border border-slate-200 min-w-0">
                    <span className="font-bold text-slate-700 block text-[11px]">{n}</span>
                    <span className="font-black text-base text-slate-900 font-mono block">{mg} mg</span>
                    <span className="text-[10px] text-slate-600">{(mg / wt).toFixed(1)} mg/kg</span>
                  </div>
                ))}
                <div className="p-2.5 bg-white rounded-lg border border-slate-200 min-w-0">
                  <span className="font-bold text-slate-700 block text-[11px]">Levofloxacin (Lfx)</span>
                  <span className="font-black text-base text-slate-900 font-mono block">750 mg</span>
                  <span className="text-[10px] text-slate-600">{lang === 'th' ? 'หรือ Mfx 400 มก.' : 'or Mfx 400 mg'}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-600 mt-2">{lang === 'th' ? 'วันละครั้ง. R, Z, E ตามน้ำหนักเหมือนสูตรมาตรฐาน (ตาราง 5.1). Lfx 750 มก. / Mfx 400 มก. เป็นขนาดในตาราง 6.3 เพราะแนวทาง NTP 2021 ไม่ได้ระบุขนาด FQ สำหรับ Hr-TB แยกไว้. ไม่ให้ FQ ถ้าดื้อหรือไม่แน่ใจว่าดื้อ FQs (ใช้ 6RZE)' : 'Once daily. R, Z, E by weight as in the standard regimen (Table 5.1). Lfx 750 mg / Mfx 400 mg are the Table 6.3 doses: NTP 2021 gives no separate FQ dose for Hr-TB. Leave out the FQ if FQ-resistant or unknown (6RZE).'}</p>
            </Block>
          )}

          {/* Result for TPT */}
          {regimen === 'tpt' && (
            <div className="space-y-3">
              <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-teal-900 text-xs">
                <span className="font-bold block">{L(`TPT regimens for ${wt} kg:`, `สูตรยารักษาวัณโรคระยะแฝง (TPT) สำหรับน้ำหนัก ${wt} กก.:`)}</span>
              </div>
              <Block id="calc-tpt" tone="teal" icon={PillIcon} defaultOpen title={lang === 'th' ? 'สูตรยา TPT ตามน้ำหนัก' : 'TPT regimens by weight'}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="font-extrabold text-indigo-700 block mb-1">3HP (Weekly x 12 doses)</span>
                  <p>• <strong>Isoniazid (H):</strong> {wt >= 30 ? '900 mg' : `${Math.round(wt * 25)} mg`} {L('once weekly', 'สัปดาห์ละ 1 ครั้ง')}</p>
                  <p>• <strong>Rifapentine (RPT):</strong> {wt >= 30 ? '900 mg' : `${Math.round(wt * 25)} mg`} {L('once weekly', 'สัปดาห์ละ 1 ครั้ง')}</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="font-extrabold text-teal-700 block mb-1">1HP (Daily x 28 doses)</span>
                  <p>• <strong>Isoniazid:</strong> 300 mg {L('once daily', 'วันละ 1 ครั้ง')}</p>
                  <p>• <strong>Rifapentine:</strong> 600 mg {L('once daily', 'วันละ 1 ครั้ง')}</p>
                  <span className="text-[10px] text-slate-500">{L('(age 13 years and over)', '(สำหรับอายุ 13 ปีขึ้นไป)')}</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="font-extrabold text-rose-700 block mb-1">4R (Daily x 4 months)</span>
                  <p>• <strong>Rifampicin:</strong> {wt < 50 ? '450 mg' : '600 mg'} {L('once daily (10 mg/kg/day)', 'วันละ 1 ครั้ง (10 มก./กก./วัน)')}</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="font-extrabold text-slate-700 block mb-1">6H (Daily x 6 months)</span>
                  <p>• <strong>Isoniazid:</strong> 300 mg {L('once daily (5 mg/kg/day)', 'วันละ 1 ครั้ง (5 มก./กก./วัน)')}</p>
                </div>
              </div>
              </Block>
            </div>
          )}
        </div>
      </>
  );
  if (embedded) return body;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-indigo-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div className="hidden sm:block p-2 bg-indigo-100 text-indigo-700 rounded-xl shrink-0">
              <CalculatorIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{t.calculatorTitle}</h2>
              <p className="text-xs text-slate-600 font-medium">{t.calculatorSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {body}

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- 7. MissedDoseModal (แผนภูมิที่ 5.1 การพิจารณารักษาใหม่หลังขาดยา) ---
function MissedDoseModal({ lang, t, onClose }) {
  const [phase, setPhase] = useState('intensive'); // 'intensive' or 'continuation'
  const [intensiveDays, setIntensiveDays] = useState('lt14'); // 'lt14' or 'ge14'
  const [contDosesPct, setContDosesPct] = useState('lt80'); // 'ge80' or 'lt80'
  const [contMissedMonths, setContMissedMonths] = useState('lt3'); // 'lt3' or 'ge3'

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-violet-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div className="hidden sm:block p-2 bg-violet-100 text-violet-700 rounded-xl shrink-0">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{t.interruptionTitle}</h2>
              <p className="text-xs text-slate-600 font-medium">{t.interruptionSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 text-xs sm:text-sm">
          {/* Step 1: Phase selection */}
          <Block id="missed-phase" tone="violet" icon={RefreshCw} defaultOpen title="1. ผู้ป่วยขาดยาในระยะใดของการรักษา? (Phase of interruption)">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => setPhase('intensive')}
                className={`p-3.5 rounded-xl border-2 font-bold text-left transition-all cursor-pointer ${phase === 'intensive' ? 'border-violet-600 bg-violet-50 text-violet-900 shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'}`}
              >
                <div className="text-sm font-extrabold">ระยะเข้มข้น (Intensive Phase 2HRZE)</div>
                <div className="text-[11px] text-slate-600 font-normal">ขาดยาในช่วง 2 เดือนแรกของการรักษา</div>
              </button>
              <button
                onClick={() => setPhase('continuation')}
                className={`p-3.5 rounded-xl border-2 font-bold text-left transition-all cursor-pointer ${phase === 'continuation' ? 'border-violet-600 bg-violet-50 text-violet-900 shadow-sm' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'}`}
              >
                <div className="text-sm font-extrabold">ระยะต่อเนื่อง (Continuation Phase 4HR)</div>
                <div className="text-[11px] text-slate-600 font-normal">ขาดยาหลังจากผ่านระยะเข้มข้นมาแล้ว</div>
              </button>
            </div>
          </Block>

          {/* Step 2: Details depending on phase */}
          {phase === 'intensive' ? (
            <div className="space-y-3">
              <Block id="missed-intensive" tone="violet" icon={RefreshCw} defaultOpen title="2. ระยะเวลาที่ขาดยาในระยะเข้มข้น">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setIntensiveDays('lt14')}
                    className={`p-3 rounded-lg border-2 font-bold text-center cursor-pointer ${intensiveDays === 'lt14' ? 'border-violet-600 bg-violet-100 text-violet-950' : 'border-slate-200 bg-white text-slate-600'}`}
                  >
                    ขาดยา &lt; 14 วัน
                  </button>
                  <button
                    onClick={() => setIntensiveDays('ge14')}
                    className={`p-3 rounded-lg border-2 font-bold text-center cursor-pointer ${intensiveDays === 'ge14' ? 'border-rose-600 bg-rose-100 text-rose-950' : 'border-slate-200 bg-white text-slate-600'}`}
                  >
                    ขาดยา &ge; 14 วัน
                  </button>
                </div>
              </Block>

              {/* Action Banner */}
              {intensiveDays === 'lt14' ? (
                <div className="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-500 text-emerald-950 space-y-2">
                  <span className="font-extrabold text-sm block">✅ ให้ยาต่อนับจนครบการรักษา</span>
                  <p className="text-xs leading-relaxed">
                    ให้รับประทานยาต่อและบวกชดเชยมื้อยาที่ขาดไปจนครบกำหนดการรักษา แต่ถ้าทำให้การรับประทานยาในระยะเข้มข้น<strong>เกินกว่า 3 เดือน</strong>นับจากการรักษาครั้งแรก ให้เริ่มนับการรักษาใหม่ทั้งหมด
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-rose-50 border-2 border-rose-500 text-rose-950 space-y-2">
                  <span className="font-extrabold text-sm block">🔄 เริ่มต้นการรักษาใหม่ทั้งหมด (Restart Regimen)</span>
                  <p className="text-xs leading-relaxed">
                    เริ่มนับการรักษาใหม่ตั้งแต่ระยะเข้มข้น โดยต้อง<strong>ส่งตรวจเสมหะ AFB smear, เพาะเชื้อ (Culture) และตรวจอณูชีววิทยา (Xpert MTB/RIF หรือ LPA)</strong> เพื่อยืนยันว่าไม่มีภาวะวัณโรคดื้อยาเกิดขึ้นระหว่างขาดยา
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <Block id="missed-cont" tone="violet" icon={RefreshCw} defaultOpen title="2. สัดส่วนการได้รับยาในช่วงระยะต่อเนื่อง">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setContDosesPct('ge80')}
                    className={`p-3 rounded-lg border-2 font-bold text-center cursor-pointer ${contDosesPct === 'ge80' ? 'border-violet-600 bg-violet-100 text-violet-950' : 'border-slate-200 bg-white text-slate-600'}`}
                  >
                    ได้รับยา &ge; 80% แล้ว
                  </button>
                  <button
                    onClick={() => setContDosesPct('lt80')}
                    className={`p-3 rounded-lg border-2 font-bold text-center cursor-pointer ${contDosesPct === 'lt80' ? 'border-amber-600 bg-amber-100 text-amber-950' : 'border-slate-200 bg-white text-slate-600'}`}
                  >
                    ได้รับยา &lt; 80%
                  </button>
                </div>

                {contDosesPct === 'lt80' && (
                  <div className="pt-2">
                    <label className="font-bold text-slate-900 block mb-2">
                      ระยะเวลาที่ขาดยาในช่วงต่อเนื่อง:
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setContMissedMonths('lt3')}
                        className={`p-2.5 rounded-lg border-2 font-bold text-center cursor-pointer ${contMissedMonths === 'lt3' ? 'border-violet-600 bg-violet-100 text-violet-950' : 'border-slate-200 bg-white text-slate-600'}`}
                      >
                        ขาดยา &lt; 3 เดือน
                      </button>
                      <button
                        onClick={() => setContMissedMonths('ge3')}
                        className={`p-2.5 rounded-lg border-2 font-bold text-center cursor-pointer ${contMissedMonths === 'ge3' ? 'border-rose-600 bg-rose-100 text-rose-950' : 'border-slate-200 bg-white text-slate-600'}`}
                      >
                        ขาดยา &ge; 3 เดือน
                      </button>
                    </div>
                  </div>
                )}
              </Block>

              {/* Action Banner */}
              {contDosesPct === 'ge80' ? (
                <div className="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-500 text-emerald-950 space-y-1.5">
                  <span className="font-extrabold text-sm block">✅ พิจารณาให้ยาต่อจนครบตามความเหมาะสม</span>
                  <p className="text-xs">
                    หากผลเสมหะ AFB smear เป็นลบ และอาการทางคลินิกสงบดี ให้ยาต่อจนครบจำนวนมื้อที่เหลือ
                  </p>
                </div>
              ) : contMissedMonths === 'lt3' ? (
                <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-500 text-amber-950 space-y-2">
                  <span className="font-extrabold text-sm block">⚠️ ให้ยาต่อจนครบการรักษา (เฝ้าระวังระยะเวลารวม)</span>
                  <p className="text-xs leading-relaxed">
                    ให้รับประทานยาต่อจนครบกำหนด แต่ถ้าระยะเวลาการรักษาครบนาน<strong>เกินกว่า 9 เดือน</strong> (นับจากการรักษาครั้งแรก) ให้เริ่มการรักษาใหม่ตั้งแต่ระยะเข้มข้น โดยส่งตรวจ AFB smear, เพาะเชื้อ และอณูชีววิทยา
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-rose-50 border-2 border-rose-500 text-rose-950 space-y-2">
                  <span className="font-extrabold text-sm block">🔄 เริ่มการรักษาใหม่ทั้งหมด (Restart Regimen)</span>
                  <p className="text-xs leading-relaxed">
                    ขาดยาติดต่อกันนานตั้งแต่ 3 เดือนขึ้นไป ต้องเริ่มการรักษาใหม่ตั้งแต่ระยะเข้มข้น พร้อมส่งตรวจ AFB smear, เพาะเชื้อ และอณูชีววิทยาเพื่อตรวจหาเชื้อดื้อยา
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Clinical Reminders */}
          <Block id="missed-notes" tone="slate" icon={InfoIcon} title="ข้อแนะนำสำคัญ (NTP 2021 หน้า 65)" className="text-slate-700 text-xs space-y-1">
            <p>• ในผู้ป่วยที่ต้องพิจารณาการรักษาใหม่หลังการขาดยาโดยไม่มีเหตุอันควร ต้องหาสาเหตุและแนะนำให้รักษาภายใต้พี่เลี้ยงดูแลรับประทานยา (DOT) ทุกราย</p>
            <p>• ในกรณีที่มีข้อสงสัยหรือตัดสินใจไม่ได้ ควรปรึกษาแพทย์ผู้เชี่ยวชาญพิจารณาเป็นรายๆ</p>
          </Block>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- 8. SpecialPopModal (ผู้ป่วยกลุ่มพิเศษ: ไต, ตับ, ครรภ์, HIV) ---
function SpecialPopModal({ lang, t, onClose }) {
  const L = (en, thx) => (lang === 'th' ? thx : en);
  const [tab, setTab] = useState('renal');

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-cyan-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div className="hidden sm:block p-2 bg-cyan-100 text-cyan-700 rounded-xl shrink-0">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{t.specialTitle}</h2>
              <p className="text-xs text-slate-600 font-medium">{t.specialSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 pt-2 gap-1 overflow-x-auto hide-scrollbar text-xs font-bold">
          <button
            onClick={() => setTab('renal')}
            className={`py-2 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${tab === 'renal' ? 'border-cyan-600 text-cyan-800 bg-white rounded-t-lg' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {lang === 'th' ? 'โรคไต / ล้างไต (ตาราง 5.9)' : 'Renal Impairment (Tab 5.9)'}
          </button>
          <button
            onClick={() => setTab('liver')}
            className={`py-2 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${tab === 'liver' ? 'border-cyan-600 text-cyan-800 bg-white rounded-t-lg' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {lang === 'th' ? 'โรคตับเรื้อรัง' : 'Chronic Liver Disease'}
          </button>
          <button
            onClick={() => setTab('pregnancy')}
            className={`py-2 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${tab === 'pregnancy' ? 'border-cyan-600 text-cyan-800 bg-white rounded-t-lg' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {lang === 'th' ? 'หญิงตั้งครรภ์ & ให้นมบุตร' : 'Pregnancy & Lactation'}
          </button>
          <button
            onClick={() => setTab('hiv')}
            className={`py-2 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${tab === 'hiv' ? 'border-cyan-600 text-cyan-800 bg-white rounded-t-lg' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {lang === 'th' ? 'ผู้ติดเชื้อ HIV & IRIS' : 'HIV Co-infection & IRIS'}
          </button>
          <button
            onClick={() => setTab('eptb')}
            className={`py-2 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${tab === 'eptb' ? 'border-cyan-600 text-cyan-800 bg-white rounded-t-lg' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            {lang === 'th' ? 'วัณโรคนอกปอด & สเตียรอยด์' : 'Extrapulmonary TB (EPTB)'}
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm">
          {tab === 'renal' && (
            <div className="space-y-4">
              <div className="p-3 bg-cyan-50 border border-cyan-200 rounded-xl text-cyan-950 text-xs">
                <strong>{L('When to adjust:', 'เกณฑ์การปรับยา:')}</strong> {L('creatinine clearance (CrCl) below 30 mL/min, or on haemodialysis. Calculate CrCl in the Regimens window.', 'ค่า creatinine clearance (CrCl) ต่ำกว่า 30 มล./นาที หรือได้รับการล้างไต (hemodialysis) คำนวณ CrCl ได้ในหน้าต่างสูตรยา')}
              </div>
              <Block id="sp-renal" tone="cyan" icon={Droplet} defaultOpen title={L('Renal dose adjustment, first-line drugs (Table 5.9)', 'การปรับขนาดยาแนวที่หนึ่งในผู้ป่วยโรคไต (ตาราง 5.9)')}>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                    <tr>
                      <th className="p-3">{L('Drug', 'ยา')}</th>
                      <th className="p-3">{L('Adjustment', 'การปรับยา')}</th>
                      <th className="p-3">{L('Recommended dose', 'ขนาดยาที่แนะนำ')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[['Isoniazid (H)', false, '', L('Same as usual', 'เหมือนเดิม')], ['Rifampicin (R)', false, '', L('Same as usual', 'เหมือนเดิม')], ['Pyrazinamide (Z)', true, '20-30', ''], ['Ethambutol (E)', true, '15-20', '']].map(([n, adj, mg, same]) => (
                      <tr key={n} className={adj ? 'bg-amber-50/50' : ''}>
                        <td className="p-3 font-bold text-slate-900">{n}</td>
                        <td className={adj ? 'p-3 text-amber-700 font-bold' : 'p-3 text-slate-600'}>{adj ? L('Adjust', 'ปรับ') : L('No change', 'ไม่ปรับ')}</td>
                        <td className={adj ? 'p-3 font-extrabold text-rose-700' : 'p-3 font-bold text-slate-800'}>{adj ? mg + L(' mg/kg, 3 days a week (not daily)', ' มก./กก. สัปดาห์ละ 3 วัน (ไม่ใช่ทุกวัน)') : same}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              </Block>
            </div>
          )}

          {tab === 'liver' && (
            <div className="space-y-4">
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-950 text-xs">
                <strong>{L('Chronic liver disease (NTP 2021 p. 69):', 'โรคตับเรื้อรัง (NTP 2021 หน้า 69):')}</strong> {L('with signs of chronic liver disease and ALT above 3 times the upper limit of normal, choose a regimen with fewer liver-toxic drugs, depending on how severe the liver disease is.', 'ผู้ที่มีอาการแสดงของโรคตับเรื้อรังและ ALT มากกว่า 3 เท่าของค่าปกติ ควรเลือกสูตรยาที่มีผลต่อตับน้อยลง ขึ้นกับความรุนแรงของโรคตับ')}
              </div>
              <Block id="sp-liver" tone="amber" icon={PillIcon} defaultOpen title={L('Regimens in chronic liver disease', 'สูตรยาในโรคตับเรื้อรัง')}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <span className="font-extrabold text-slate-900 block text-sm">{L('1. Regimens with 2 liver-toxic drugs', '1. สูตรยาที่มียาที่มีผลต่อตับ 2 ชนิด')}</span>
                  <div className="space-y-1 font-mono font-bold text-indigo-700">
                    <p>• 2HRE / 7HR</p>
                    <p>• 6-9 RZE</p>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <span className="font-extrabold text-slate-900 block text-sm">{L('2. Regimens with 1 liver-toxic drug', '2. สูตรยาที่มียาที่มีผลต่อตับ 1 ชนิด')}</span>
                  <div className="space-y-1 font-mono font-bold text-indigo-700">
                    <p>• 2 AmHE / 16 HE</p>
                    <p>• 12-18 HE + Lfx</p>
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-600 mt-3">{L('Review the patient every week for the first 2-3 weeks and every 2 weeks for the first 2 months. Check the liver blood tests at once if symptoms suggest hepatitis.', 'นัดติดตามอาการทุก 1 สัปดาห์ในช่วง 2-3 สัปดาห์แรก และทุก 2 สัปดาห์ในช่วง 2 เดือนแรก ถ้ามีอาการสงสัยตับอักเสบต้องเจาะเลือดดูการทำงานของตับทันที')}</p>
              </Block>
            </div>
          )}

          {tab === 'pregnancy' && (
            <div className="space-y-3">
              <Block id="sp-preg" tone="teal" icon={UserCheck} defaultOpen title={L('Pregnancy and breastfeeding (NTP 2021 p. 69)', 'หญิงตั้งครรภ์และให้นมบุตร (NTP 2021 หน้า 69)')}>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-700">
                  <li><strong>{L('Standard regimen:', 'สูตรมาตรฐาน:')}</strong> {L('give as usual. Calculate the dose from the weight before pregnancy.', 'ให้ยาได้ตามปกติ คำนวณขนาดยาตามน้ำหนักก่อนตั้งครรภ์')}</li>
                  <li><strong>{L('Vitamin B6 (pyridoxine):', 'วิตามินบี 6 (pyridoxine):')}</strong> {L('with isoniazid, consider 50-100 mg a day to prevent nerve effects.', 'ผู้ที่ได้ยา H พิจารณาให้วิตามินบี 6 ขนาด 50-100 มก./วัน เพื่อป้องกันผลต่อระบบประสาท')}</li>
                  <li><strong>{L('Breastfeeding:', 'การให้นมบุตร:')}</strong> {L('can continue as usual: only a small amount of the drugs reaches the milk, so there is no effect on the baby. If the mother still coughs a lot and the smear is positive, she can express milk into a bottle so the baby does not feed at the breast (spread of TB).', 'ให้นมได้ตามปกติ เพราะมียาในน้ำนมน้อยจึงไม่มีผลต่อเด็ก แต่ต้องระวังการแพร่เชื้อจากมารดาสู่บุตร ถ้ายังไอมากและเสมหะยังเป็นบวก อาจบีบน้ำนมใส่ขวดแล้วให้เด็กดูดจากขวดแทน')}</li>
                  <li className="text-rose-700 font-bold">{L('Avoid aminoglycosides in pregnancy and breastfeeding (ototoxic to the baby).', 'หลีกเลี่ยงยากลุ่ม aminoglycosides ในหญิงตั้งครรภ์และให้นมบุตร (เป็นพิษต่อหูของทารก)')}</li>
                  <li className="text-amber-800">{L('Avoid fluoroquinolones in pregnancy and breastfeeding. If they are needed, talk to an expert and decide with the patient and family case by case.', 'หลีกเลี่ยงยากลุ่ม fluoroquinolone ในหญิงตั้งครรภ์และให้นมบุตร ถ้าจำเป็นต้องใช้ให้ปรึกษาผู้เชี่ยวชาญเพื่อพิจารณาร่วมกับผู้ป่วยและญาติเป็นรายๆ ไป')}</li>
                </ul>
              </Block>
            </div>
          )}

          {tab === 'hiv' && (
            <div className="space-y-3">
              <Block id="sp-hiv-art" tone="indigo" icon={InfoIcon} defaultOpen title={L('When to start antiretroviral therapy (ART)', 'ระยะเวลาเริ่มยาต้านเอชไอวี (ART)')} className="text-xs text-indigo-950 space-y-1.5">
                <p>• {L('Start ART in every person with HIV once they are ready and can tolerate the TB drugs. The timing does not depend on the CD4 count.', 'เริ่มยาต้านเอชไอวีในผู้ติดเชื้อเอชไอวีทุกรายเมื่อพร้อมและทนต่อยาวัณโรคได้ โดยไม่ต้องคำนึงถึงระดับ CD4')}</p>
                <p>• <strong>{L('All forms of TB except meningitis:', 'วัณโรคทุกชนิดยกเว้นเยื่อหุ้มสมอง:')}</strong> {L('within 2 weeks and no later than 4 weeks.', 'ภายใน 2 สัปดาห์ และอย่างช้าไม่เกิน 4 สัปดาห์')}</p>
                <p>• <strong>{L('TB meningitis:', 'วัณโรคเยื่อหุ้มสมอง:')}</strong> {L('at least 4 weeks after TB treatment starts and no later than 8 weeks.', 'หลังรักษาวัณโรคแล้วอย่างน้อย 4 สัปดาห์ อย่างช้าไม่เกิน 8 สัปดาห์')}</p>
                <p>• {L('Pregnant women: start as early as possible.', 'หญิงตั้งครรภ์: เริ่มเร็วที่สุดเท่าที่เป็นไปได้')}</p>
              </Block>

              <Block id="sp-hiv-dur" tone="teal" icon={Stethoscope} title={L('Length of TB treatment with HIV (Table 8.1)', 'ระยะเวลารักษาวัณโรคในผู้ติดเชื้อเอชไอวี (ตาราง 8.1)')} className="text-xs text-slate-800 space-y-1.5">
                <p>• <strong>{L('Usual: 6 months', 'ทั่วไป: 6 เดือน')}</strong> (2HRZE/4HR)</p>
                <p>• <strong>{L('Slow response: 9 months', 'ตอบสนองช้า: 9 เดือน')}</strong> (2HRZE/7HR) {L('- cavity on the chest X-ray, and smear still positive after 2 months, and the DST is not RR/MDR-TB.', '- มีโพรงฝีในภาพถ่ายรังสีทรวงอก และเสมหะยังเป็นบวกเมื่อรักษาครบ 2 เดือน และผล DST ไม่เป็น RR/MDR-TB')}</p>
                <p>• <strong>{L('Severe extrapulmonary TB (bone and joint, nervous system): 12 months', 'วัณโรคนอกปอดที่มีอาการรุนแรง (กระดูกและข้อ ระบบประสาท): 12 เดือน')}</strong> (2HRZE/10HR)</p>
              </Block>

              <Block id="sp-hiv-ddi" tone="amber" icon={ShieldAlert} title={L('Rifampicin and antiretroviral drugs (Table 5.8)', 'อันตรกิริยาระหว่าง rifampicin กับยาต้านเอชไอวี (ตาราง 5.8)')} className="text-xs text-amber-950 space-y-1.5">
                <p>• <strong>{L('Not recommended with rifampicin:', 'ไม่แนะนำเมื่อให้ร่วมกับ R:')}</strong> {L('tenofovir alafenamide; nevirapine, etravirine, rilpivirine; all protease inhibitors; elvitegravir.', 'tenofovir alafenamide; nevirapine, etravirine, rilpivirine; protease inhibitors ทุกตัว; elvitegravir')}</p>
                <p>• <strong>{L('Dose must be adjusted:', 'ต้องปรับขนาดยา:')}</strong> {L('raltegravir, dolutegravir, maraviroc.', 'raltegravir, dolutegravir, maraviroc')}</p>
                <p>• <strong>{L('Dolutegravir:', 'Dolutegravir:')}</strong> {L('the NTP table does not give the new dose. The US label says 50 mg twice a day with rifampin 600 mg once daily in adults who have not had an integrase inhibitor before.', 'ตารางของ NTP ไม่ระบุขนาดใหม่ เอกสารกำกับยาของสหรัฐฯ ระบุ 50 มก. วันละ 2 ครั้ง เมื่อใช้ร่วมกับ rifampin 600 มก. วันละครั้ง ในผู้ใหญ่ที่ไม่เคยได้ integrase inhibitor มาก่อน')}</p>
                <p className="text-slate-700">• {L('Efavirenz is in neither list of Table 5.8.', 'Efavirenz ไม่อยู่ในรายการใดของตาราง 5.8')}</p>
                <p className="text-slate-700">• {L('If the ART drugs cannot be changed, consider a TB regimen without rifampicin (2HRZEQ/10-16HEQ, Q = quinolone), watching for quinolone resistance (NTP section 8.3).', 'ถ้าเปลี่ยนยาต้านเอชไอวีไม่ได้ พิจารณาสูตรวัณโรคที่ไม่มี rifampicin (2HRZEQ/10-16HEQ Q = quinolone) แต่ต้องระวังการดื้อยากลุ่ม quinolone (NTP หัวข้อ 8.3)')}</p>
              </Block>

              <Block id="sp-hiv-other" tone="slate" icon={InfoIcon} title={L('Other points in people with HIV', 'ข้อควรทราบอื่นในผู้ติดเชื้อเอชไอวี')} className="text-xs text-slate-800 space-y-1.5">
                <p>• {L('Give co-trimoxazole (CPT), especially if CD4 is below 200 cells/µL, the CD4 is unknown, or ART has not started. It prevents and treats other opportunistic infections and lowers deaths.', 'ให้ co-trimoxazole (CPT) โดยเฉพาะผู้ที่ CD4 < 200 cells/µL หรือไม่ทราบค่า CD4 หรือยังไม่ได้รับยาต้านเอชไอวี เพื่อป้องกันและรักษาการติดเชื้อฉวยโอกาสอื่น และช่วยลดอัตราการเสียชีวิต')}</p>
                <p>• {L('With symptoms or signs suggesting TB (except CNS or meningeal TB), urine LAM can help. If it is negative, consider rapid or same-day ART while waiting for confirmation of TB. If it is positive, treat TB first and time ART as above.', 'ในผู้ที่มีอาการสงสัยวัณโรค (ยกเว้นวัณโรคระบบประสาทส่วนกลางหรือเยื่อหุ้มสมอง) อาจใช้ urine LAM ช่วยวินิจฉัย ถ้าผลลบให้พิจารณาเริ่มยาต้านเอชไอวีแบบเร่งด่วนหรือภายในวันเดียวกัน ระหว่างรอผลยืนยันวัณโรค ถ้าผลบวกให้รักษาวัณโรคก่อนและเริ่มยาต้านเอชไอวีตามระยะเวลาข้างต้น')}</p>
              </Block>

              <Block id="sp-hiv-iris" tone="rose" icon={AlertTriangle} title={L('TB paradoxical IRIS (immune reconstitution inflammatory syndrome)', 'ภาวะ TB paradoxical IRIS')} className="text-xs text-rose-950 space-y-1.5">
                <p>• {L('Seen more with early ART, extrapulmonary TB and a low CD4 before ART. Fever and worsening at the old TB site (for example more cough, or a larger, painful lymph node). It usually starts within weeks of ART and often improves by itself in about 2-4 weeks.', 'พบบ่อยในรายที่เริ่มยาต้านเอชไอวีเร็ว เป็นวัณโรคนอกปอด และ CD4 ต่ำก่อนเริ่มยา อาการคือมีไข้และตำแหน่งเดิมที่เป็นวัณโรคเลวลง เช่น ไอมากขึ้น หรือต่อมน้ำเหลืองโตและเจ็บ ส่วนใหญ่เริ่มหลังเริ่มยาต้านเอชไอวีไม่กี่สัปดาห์ และมักดีขึ้นเองใน 2-4 สัปดาห์')}</p>
                <p>• {L('First rule out other causes: drug-resistant TB, a new infection or illness, side effects of the TB or ART drugs, ART failure, or not taking the TB drugs.', 'ต้องวินิจฉัยแยกจาก วัณโรคดื้อยา การติดเชื้อหรือการเจ็บป่วยใหม่ ผลข้างเคียงของยาต้านเอชไอวีและยาวัณโรค ความล้มเหลวของยาต้านเอชไอวี หรือการไม่กินยาวัณโรค')}</p>
                <p>• <strong>{L('Treatment:', 'การรักษา:')}</strong> {L('keep giving the TB drugs and ART without changing them. Give an anti-inflammatory drug (NSAID or systemic corticosteroid) by how severe the inflammation is: prednisolone 1 mg/kg/day, reduced every 2 weeks and stopped within 4-8 weeks.', 'รักษาวัณโรคและยาต้านเอชไอวีต่อเนื่องโดยไม่ปรับชนิดและขนาดยา ให้ยาต้านการอักเสบ (NSAID หรือ systemic corticosteroid) ตามความรุนแรง prednisolone 1 มก./กก./วัน แล้วลดขนาดทุก 2 สัปดาห์จนหยุดยาได้ภายใน 4-8 สัปดาห์')}</p>
              </Block>
            </div>
          )}

          {tab === 'eptb' && (
            <div className="space-y-3">
              <Block id="sp-eptb" tone="indigo" icon={Stethoscope} defaultOpen title={L('Extrapulmonary TB: treatment length and corticosteroids (Tables 5.5, 5.6)', 'วัณโรคนอกปอด: ระยะเวลารักษาและ corticosteroid (ตาราง 5.5, 5.6)')}>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                    <tr>
                      <th className="p-3">{L('Site', 'ตำแหน่ง')}</th>
                      <th className="p-3">{L('Treatment, at least', 'ระยะเวลารักษาอย่างน้อย')}</th>
                      <th className="p-3">{L('Corticosteroid', 'Corticosteroid')}</th>
                      <th className="p-3">{L('Notes', 'หมายเหตุ')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {REGIMENS_DATA.eptbSites.map((site, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 align-top">
                        <td className="p-3 font-bold text-slate-900">{L(site.site, site.siteTh)}</td>
                        <td className="p-3 font-extrabold text-indigo-700">{L(site.duration, site.durationTh)}</td>
                        <td className="p-3 font-bold text-slate-800">{L(site.steroids, site.steroidsTh)}</td>
                        <td className="p-3 text-slate-600 font-medium">{L(site.note, site.noteTh) || L('None in the NTP table', 'ไม่มีในตารางของ NTP')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-600 mt-2">{L(REGIMENS_DATA.eptbSteroidNote.en, REGIMENS_DATA.eptbSteroidNote.th)}</p>
              </Block>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- 9. TptModal (การรักษาการติดเชื้อวัณโรคระยะแฝง) ---
function TptModal({ lang, t, onClose }) {
  const tptList = REGIMENS_DATA.tptRegimens;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-teal-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div className="hidden sm:block p-2 bg-teal-100 text-teal-700 rounded-xl shrink-0">
              <PillIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{t.tptTitle}</h2>
              <p className="text-xs text-slate-600 font-medium">{t.tptSub}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 text-xs sm:text-sm">
          <Block id="tpt-regimens" tone="teal" icon={PillIcon} defaultOpen title={lang === 'th' ? 'สูตรยา TPT และขนาดยา' : 'TPT regimens & doses'}>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                <tr>
                  <th className="p-3">สูตรยา</th>
                  <th className="p-3">ระยะเวลา</th>
                  <th className="p-3">ขนาดยาผู้ใหญ่</th>
                  <th className="p-3">จำนวน Dose ขั้นต่ำ (80-90%)</th>
                  <th className="p-3">จุดเด่นทางคลินิก</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tptList.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-3 font-extrabold text-teal-800">{row.code} ({row.name})</td>
                    <td className="p-3 font-bold text-slate-800">{row.duration}</td>
                    <td className="p-3 font-semibold text-slate-700">{row.doseAdult}</td>
                    <td className="p-3 font-mono font-bold text-indigo-700">{row.minDoses80} / {row.expectedDoses} doses</td>
                    <td className="p-3 text-slate-600 font-medium">{row.pros}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </Block>

          <Block id="tpt-ltfu" tone="amber" icon={AlertTriangle} title="เกณฑ์การนิยามขาดยาในสูตร TPT (หน้า 138)" className="text-xs space-y-2">
            <p>• <strong>สูตร 3HP, 3HR, 4R:</strong> ขาดยาต่อเนื่อง 4 สัปดาห์ หรือมากกว่า ให้ถือว่าขาดยา (Lost to follow-up)</p>
            <p>• <strong>สูตร 1HP:</strong> ขาดยาต่อเนื่อง 10 วัน หรือมากกว่า ให้ถือว่าขาดยา</p>
            <p>• <strong>สูตร 6H:</strong> ขาดยาต่อเนื่อง 8 สัปดาห์ หรือมากกว่า ให้ถือว่าขาดยา</p>
          </Block>

          <CalculatorModal embedded fixedRegimen="tpt" lang={lang} t={t} />
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- 10. ReferencesSection: collapsible, at the bottom of the page (closed until opened) ---
function ReferencesSection({ lang, t }) {
  const [open, setOpen] = useState(false);
  const th = lang === 'th';
  return (
    <section className="mt-10 md:mt-14 pt-6 border-t border-slate-200 print:hidden" aria-labelledby="refs-heading" data-references>
      <h2 id="refs-heading" className="text-sm font-extrabold text-slate-700 uppercase tracking-wider">
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="refs-list"
          className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer text-left"
        >
          <span>{t.refsHeading} <span className="text-slate-500 font-bold normal-case tracking-normal">({REFERENCES.length})</span></span>
          <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </h2>
      {open && (
        <div id="refs-list" className="mt-3 space-y-3 text-xs sm:text-sm">
          <Block id="refs-all" tone="indigo" icon={BookOpen} defaultOpen title={th ? 'รายการเอกสารอ้างอิง' : 'Reference list'}>
            <ol className="flex flex-col gap-2.5">
              {REFERENCES.map((r, idx) => (
                <li key={r.key} className="flex gap-3 text-xs text-slate-600 leading-relaxed">
                  <span className="shrink-0 font-bold text-slate-500 tabular-nums w-5 text-right">{idx + 1}.</span>
                  <span className="min-w-0">
                    {th ? r.th : r.en}{' '}
                    {r.url && <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline break-all">{r.url}</a>}
                    <span className="block text-[11px] text-slate-500 mt-0.5"><span className="font-bold">{th ? 'ใช้สำหรับ' : 'Used for'}:</span> {th ? r.useTh : r.useEn}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Block>
                <Block id="refs-ntp" tone="emerald" icon={BookOpen} defaultOpen title={lang === 'th' ? 'แหล่งอ้างอิงของข้อมูลในแอปนี้' : 'Where the facts in this app come from'} className="space-y-2">
          <p className="text-slate-800 font-semibold leading-snug">{lang === 'th' ? NTP_REF.th : NTP_REF.en}</p>
          <a href={NTP_REF.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline">
            <ExternalLink className="w-3 h-3" /> {lang === 'th' ? 'เปิดไฟล์ PDF จากกรมควบคุมโรค' : 'Open the PDF (Department of Disease Control)'}
          </a>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 font-medium">
            <li>{lang === 'th' ? 'เลขหน้าคือเลขหน้าที่พิมพ์ในเล่มแนวทาง (หน้า PDF = เลขหน้าที่พิมพ์ + 15)' : 'Page numbers are the printed page numbers of the guideline (PDF page = printed page + 15).'}</li>
            <li>{lang === 'th' ? 'อ่านเทียบกับไฟล์ PDF เมื่อ 9 ธันวาคม 2569 ข้อมูลที่ไม่มีบรรทัดแหล่งอ้างอิงคือข้อมูลที่แนวทางไม่ได้ระบุหรือหาไม่พบ (เช่น ชื่อการค้า รูปแบบยา กลไกการออกฤทธิ์) และแสดงว่ายังไม่มีแหล่งอ้างอิงที่บันทึกไว้' : 'Checked against the PDF on 9 December 2026. A fact marked "No source recorded" is not stated in the guideline or was not found there (for example brand names, formulations and mechanism of action).'}</li>
            <li>{lang === 'th' ? 'ตาราง 6.6 (ขนาดยาแนวที่สองสูตรระยะยาว) เป็นรูปภาพในไฟล์ PDF จึงยังไม่ได้ตรวจตัวเลขกับต้นฉบับ' : 'Table 6.6 (second-line doses, longer regimen) is an image in the PDF text, so those figures were not checked against it.'}</li>
            <li>{lang === 'th' ? 'ตาราง 6.1 และ 6.6 มาจาก WHO consolidated guidelines on TB Module 4 (2020), ตาราง 6.8 ปรับจาก WHO Companion handbook (2014), ตาราง 9.2 อ้างอิง WHO Module 1 (preventive treatment)' : 'Tables 6.1 and 6.6 come from the WHO consolidated guidelines on tuberculosis, Module 4 (2020); Table 6.8 is adapted from the WHO companion handbook (2014); Table 9.2 follows WHO Module 1 (preventive treatment).'}</li>
          </ul>
        </Block>

        {/* Legal Reporting Requirements */}
        <Block id="refs-law" tone="rose" icon={ShieldAlert} title="พระราชบัญญัติโรคติดต่อ พ.ศ. 2558 (Communicable Diseases Act B.E. 2558)">
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-800 font-medium">
            <li>
              <strong>วัณโรคทั่วไป (TB):</strong> ประกาศเป็นโรคติดต่อที่ต้องเฝ้าระวัง ลำดับที่ 47 &mdash; ต้องแจ้งต่อเจ้าพนักงานควบคุมโรคติดต่อ และบันทึกข้อมูลในโปรแกรม NTIP ภายใน <strong>7 วัน</strong>
            </li>
            <li>
              <strong>วัณโรคดื้อยาหลายขนานชนิดรุนแรงมาก (XDR-TB):</strong> ประกาศเป็นโรคติดต่ออันตราย ลำดับที่ 13 &mdash; ต้องแจ้งทีมตระหนักรู้สถานการณ์ (SAT) กรมควบคุมโรค ภายใน <strong>3 ชั่วโมง</strong> และทีมสอบสวนโรค (JIT) ต้องลงพื้นที่ภายใน <strong>12 ชั่วโมง</strong>!
            </li>
          </ul>
        </Block>

        {/* Chapters Reference Table */}
        <Block id="refs-chapters" tone="slate" icon={BookOpen} title="สารบัญบทที่สำคัญในแนวทาง NTP 2021">
          <div className="divide-y divide-slate-100 text-xs">
            <div className="p-2.5 flex justify-between"><span>บทที่ 3 การตรวจทางห้องปฏิบัติการ (AFB, Culture, GeneXpert, LPA)</span><span className="text-slate-500 font-mono">น. 29</span></div>
            <div className="p-2.5 flex justify-between"><span>บทที่ 4 การคัดกรองและการตรวจวินิจฉัยวัณโรค (แผนภูมิ 4.1)</span><span className="text-slate-500 font-mono">น. 45</span></div>
            <div className="p-2.5 flex justify-between"><span>บทที่ 5 วัณโรคในผู้ใหญ่ (สูตรมาตรฐาน 2HRZE/4HR, ตาราง 5.1-5.9, แผนภูมิ 5.1)</span><span className="text-slate-500 font-mono">น. 55</span></div>
            <div className="p-2.5 flex justify-between"><span>บทที่ 6 วัณโรคดื้อยา (สูตรระยะสั้น Bdq, ตาราง 6.1-6.9, แผนภูมิ 6.1)</span><span className="text-slate-500 font-mono">น. 73</span></div>
            <div className="p-2.5 flex justify-between"><span>บทที่ 7 วัณโรคในเด็ก (ขนาดยาเด็ก ตาราง 7.1, ทารกสัมผัสมารดา)</span><span className="text-slate-500 font-mono">น. 95</span></div>
            <div className="p-2.5 flex justify-between"><span>บทที่ 8 การผสมผสานงานวัณโรคและโรคเอดส์ (TB/HIV, IRIS)</span><span className="text-slate-500 font-mono">น. 113</span></div>
            <div className="p-2.5 flex justify-between"><span>บทที่ 9 การรักษาการติดเชื้อวัณโรคระยะแฝง (3HP, 1HP, 4R, 3HR, 6-9H)</span><span className="text-slate-500 font-mono">น. 125</span></div>
          </div>
        </Block>
        </div>
      )}
    </section>
  );
}

// --- 11b. AllergyModal (drug allergy and skin reactions, NTP 2021 pp. 60-61, 81-82, 135, 146-147) ---
function AllergyModal({ lang, t, onClose }) {
  const th = lang === 'th';
  // one line per situation: a coloured action chip, what was seen, which drug, what to do
  const ACT = {
    stop: ['bg-rose-100 text-rose-800 border-rose-200', th ? 'หยุดยา' : 'Stop'],
    cont: ['bg-emerald-100 text-emerald-800 border-emerald-200', th ? 'กินยาต่อ' : 'Continue'],
    judge: ['bg-amber-100 text-amber-800 border-amber-200', th ? 'พิจารณา' : 'Judge']
  };
  const row = (act, what, drugs, action, key) => (
    <div key={key} className="flex flex-col sm:flex-row sm:items-start gap-x-3 gap-y-1 py-2">
      <div className="flex items-center gap-2 sm:w-40 shrink-0">
        <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 leading-none whitespace-nowrap ${ACT[act][0]}`}>{ACT[act][1]}</span>
        {drugs && <span className="text-[10px] font-extrabold text-slate-600 whitespace-nowrap">{drugs}</span>}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-slate-900 leading-snug break-words">{what}</p>
        {action && <p className="text-xs text-slate-600 font-medium leading-snug break-words mt-0.5">{action}</p>}
      </div>
    </div>
  );
  const step = (n, text, key) => (
    <li key={key} className="flex items-start gap-2.5 py-1.5">
      <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-px">{n}</span>
      <span className="text-xs text-slate-700 font-medium leading-snug break-words min-w-0">{text}</span>
    </li>
  );
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200">
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-pink-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1 basis-48">
            <div className="hidden sm:block p-2 bg-pink-100 text-pink-700 rounded-xl shrink-0">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{t.allergyTitle}</h2>
              <p className="text-xs text-slate-600 font-medium">{t.allergySub}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <ModalTools lang={lang} />
            <button onClick={onClose} aria-label={t.closeBtn} title={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 text-xs sm:text-sm">
          <Block id="allergy-stop" tone="rose" icon={AlertTriangle} defaultOpen title={th ? 'หยุดยาหรือกินต่อ (ตาราง 5.2)' : 'Stop or continue? (Table 5.2)'}>
            <div className="divide-y divide-slate-100">
              {row('stop', th ? 'ผื่น (คันหรือไม่คัน)' : 'Rash, itchy or not', 'H · R · Z', th ? 'หยุดยารักษาวัณโรค แล้วดูขั้นตอนผื่นด้านล่าง' : 'Stop the TB drugs, then follow the skin-reaction steps below.', 'rash')}
              {row('stop', th ? 'ตัวเหลือง ตับอักเสบ (ไม่พบสาเหตุอื่น)' : 'Jaundice or hepatitis (no other cause)', 'H · Z · R', th ? 'หยุดยารักษาวัณโรค (ดูหน้าต่างตับอักเสบ)' : 'Stop the TB drugs (see the DILI guide).', 'hep')}
              {row('stop', th ? 'สับสน (ถ้าร่วมกับตับอักเสบให้สงสัยยาเป็นสาเหตุ)' : 'Confusion (suspect the drugs if hepatitis is present)', th ? 'เกือบทุกตัว' : 'almost all', th ? 'หยุดยารักษาวัณโรค' : 'Stop the TB drugs.', 'conf')}
              {row('stop', th ? 'การมองเห็นบกพร่อง (ไม่พบสาเหตุอื่น)' : 'Impaired vision (no other cause)', 'E', th ? 'หยุด ethambutol' : 'Stop ethambutol.', 'vis')}
              {row('stop', th ? 'ช็อก ผื่น purpura ไตวายเฉียบพลัน' : 'Shock, purpuric rash, acute renal failure', 'R', th ? 'หยุด rifampicin' : 'Stop rifampicin.', 'shock')}
              {row('judge', th ? 'อาการคล้ายไข้หวัดใหญ่' : 'Flu-like illness', 'R', th ? 'พิจารณาหยุดยาถ้าอาการรุนแรง' : 'Consider stopping if severe.', 'flu')}
            </div>
          </Block>

          <Block id="allergy-skin" tone="amber" icon={Droplet} defaultOpen title={th ? 'ปฏิกิริยาทางผิวหนัง: ทำอย่างไร' : 'Skin reactions: what to do'}>
            <div className="divide-y divide-slate-100">
              {row('cont', th ? 'คันแต่ไม่มีผื่น' : 'Itching without a rash', null, th ? 'ให้ยาต้าน histamine กินยาต่อได้ อาการค่อยๆ ดีขึ้น อาจใช้เวลาหลายสัปดาห์' : 'Give an antihistamine and keep taking the TB drugs; it settles over days to weeks.', 'itch')}
              {row('cont', th ? 'ผื่นคล้ายสิว อาจคัน ไม่มีอาการทั้งระบบ' : 'Acne-like rash, may itch, no systemic symptoms', null, th ? 'ให้ยาต่อได้ ไม่อันตราย อาจมีผลด้านความสวยงาม' : 'Keep taking the TB drugs; it is harmless and may only affect looks.', 'acne')}
              {row('stop', th ? 'ผื่น maculopapular หลายตำแหน่ง' : 'Maculopapular rash at several sites', null, th ? 'หยุดยาทุกชนิด ให้ยาต้าน histamine และพิจารณา prednisolone ขนาดต่ำ (20-40 มก./วัน)' : 'Stop all TB drugs, give an antihistamine and consider low-dose prednisolone (20-40 mg/day).', 'mac')}
              {row('stop', th ? 'ผื่นรุนแรงมากร่วมกับรอยโรคในเยื่อบุ' : 'Severe rash with mucosal lesions', null, th ? 'หยุดยาทุกชนิด รับไว้ในโรงพยาบาล ให้ systemic steroid ขนาดสูง เช่น prednisolone 40-60 มก./วัน แล้วค่อยๆ ลดตามการตอบสนอง ปรึกษาผู้เชี่ยวชาญเพื่อวางแผนการรักษา' : 'Stop all TB drugs, admit, and give high-dose systemic steroid, for example prednisolone 40-60 mg/day, tapering as the patient responds. Ask a specialist to plan treatment.', 'sev')}
            </div>
          </Block>

          <Block id="allergy-reintro" tone="indigo" icon={RefreshCw} title={th ? 'เริ่มยาใหม่ทีละตัวหลังผื่นหาย (ผื่นไม่รุนแรงมาก)' : 'Re-introducing drugs after a mild rash clears'}>
            <ol className="divide-y divide-slate-100">
              {step(1, th ? 'เมื่อผื่นหายดีจากกรณีผื่นที่ไม่รุนแรงมาก พิจารณาให้ยาใหม่ทีละตัว' : 'When the rash has cleared and it was not severe, consider restarting the drugs one at a time.', 's1')}
              {step(2, th ? 'ลำดับ: เริ่ม H หรือ R ต่อด้วย E และ Z เป็นตัวสุดท้าย' : 'Order: H or R first, then E, and Z last.', 's2')}
              {step(3, th ? 'ยาแต่ละชนิดเริ่มจาก 1/3 ถึง 1/2 ของขนาดสูงสุด แล้วเพิ่มจนถึงขนาดสูงสุดใน 2-3 วัน' : 'Start each drug at one third to one half of the maximum dose and raise it to the full dose over 2-3 days.', 's3')}
              {step(4, th ? 'ถ้ายาตัวก่อนหน้าไม่เกิดปัญหา เริ่มยาตัวถัดไปได้เลย' : 'If the previous drug caused no problem, start the next one straight away.', 's4')}
              {step(5, th ? 'ถ้าผื่นขึ้นขณะได้ยาตัวใด ให้หยุดยาตัวนั้น รอให้ผื่นยุบหมด แล้วจึงเริ่มยาตัวถัดไป และปรับสูตรยาให้เหมาะสม' : 'If the rash returns on a drug, stop that drug, wait until the rash has gone, then start the next drug and adjust the regimen.', 's5')}
            </ol>
          </Block>

          <Block id="allergy-desens-when" tone="rose" icon={ShieldAlert} title={th ? 'Desensitization: เมื่อไรควรทำ' : 'Desensitization: when to do it'} className="space-y-2">
            <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-snug">{th ? 'ไม่ได้มาจากแนวทางของไทย (NTP 2021): มาจากแนวทางของคลินิกวัณโรคในสหรัฐฯ ปี 1998 สำหรับผู้ใหญ่ ใช้ภายใต้การดูแลของผู้เชี่ยวชาญและเทียบกับโปรโตคอลฉบับปัจจุบันของสถาบัน' : 'Not from the Thai guideline (NTP 2021): from a 1998 US TB clinic guideline, adult doses. Use under specialist supervision and check against your institution\'s current protocol.'}</p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 font-medium">
              <li>{th ? 'ทำเมื่อเกิดปฏิกิริยาระหว่างทดสอบยาซ้ำ และไม่สามารถหยุดยาตัวที่เป็นสาเหตุได้' : 'Needed when a reaction occurs on drug rechallenge and the causative drug cannot be stopped.'}</li>
              <li>{th ? 'การศึกษา World Allergy Organ J 2024 ทำ desensitization เฉพาะปฏิกิริยาแบบ immediate (คัน หน้าแดง ลมพิษ angioedema หอบ อาการทางเดินอาหาร ความดันตก anaphylaxis ภายใน 12 ชั่วโมงหลังกินยา) ไม่รวมแบบ delayed (ผื่น maculopapular, DRESS, SJS/TEN, AGEP, serum sickness-like, vasculitis)' : 'The 2024 World Allergy Organ J study desensitized only immediate-type reactions (itch, flushing, urticaria, angioedema, wheeze, stomach symptoms, low blood pressure or anaphylaxis within 12 hours of the dose). Delayed-type reactions (maculopapular rash, DRESS, SJS/TEN, AGEP, serum sickness-like illness, vasculitis) were excluded.'}</li>
              <li className="text-rose-700 font-bold">{th ? 'ห้ามทำในผู้ที่มีผื่นรุนแรงหรือมีรอยโรคที่ปากหรือเยื่อบุ (เช่น exfoliative dermatitis, Stevens-Johnson syndrome)' : 'Do not attempt after a severe skin reaction or one involving the mouth or mucous membranes (for example exfoliative dermatitis or Stevens-Johnson syndrome).'}</li>
              <li>{th ? 'พิจารณาทำในที่ที่มีการเฝ้าระวังอย่างใกล้ชิดเมื่อปฏิกิริยาเดิมรุนแรง' : 'Consider a monitored setting when the original reaction was severe.'}</li>
              <li>{th ? 'ผู้ป่วยควรได้รับยาวัณโรคอื่นอย่างน้อย 2 ขนานขึ้นไปก่อนเริ่ม' : 'The patient should already be taking more than 2 other TB drugs.'}</li>
              <li>{th ? 'อาจใช้ steroid ถ้าเร่งด่วน: วัณโรครุนแรง ปฏิกิริยาแพ้ยารุนแรง หรือแพ้ยามากกว่า 1 ขนาน' : 'Steroids may be used if desensitization is urgent: severe TB, severe drug reaction, or hypersensitivity to more than one drug.'}</li>
              <li>{th ? 'หลังทำเสร็จให้ยาวันละครั้งทุกวัน ไม่ใช้สูตรสัปดาห์ละ 2 หรือ 3 ครั้ง' : 'After desensitization give the drug daily; no twice- or thrice-weekly regimens.'}</li>
            </ul>
          </Block>

          <Block id="allergy-desens-rapid" tone="indigo" icon={RefreshCw} title={th ? 'Desensitization แบบเร็ว 5 วัน ด้วยยาแนวที่หนึ่งทุกตัวที่ใช้ตอนแพ้ (ปฏิกิริยาแบบ immediate)' : 'Rapid 5-day desensitization with all first-line drugs used during the reaction (immediate-type)'} className="space-y-2">
            <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-snug">{th ? 'ไม่ได้มาจากแนวทางของไทย (NTP 2021): มาจากการศึกษาย้อนหลังที่ผ่านการตีพิมพ์ (World Allergy Organ J 2024) ในผู้ใหญ่ ใช้ภายใต้การดูแลของผู้เชี่ยวชาญด้านภูมิแพ้และวัณโรค' : 'Not from the Thai guideline (NTP 2021): from a published retrospective study (World Allergy Organ J 2024) in adults. Use under allergy and TB specialist supervision.'}</p>
            <p className="text-xs text-slate-700 font-medium leading-snug">{th ? 'ใช้กับผู้ป่วยที่ไม่ทราบว่ายาตัวใดเป็นสาเหตุ: เริ่มยาแนวที่หนึ่งทุกตัวที่ใช้ตอนเกิดปฏิกิริยากลับมาทีละตัวในวันต่อเนื่องกัน' : 'Used when the culprit drug is not known: every first-line drug that was being taken at the time of the reaction is reintroduced, one drug per day on consecutive days.'}</p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 font-medium">
              <li>{th ? 'เริ่มหลังอาการแพ้หายหมดและเว้นระยะล้างยาที่ใช้รักษาอาการแพ้ ไม่ให้ยา premedication ขอความยินยอมเป็นลายลักษณ์อักษร' : 'Start after every symptom of the reaction has resolved and after a washout of the drugs used to treat it. No premedication. Written informed consent.'}</li>
              <li>{th ? 'ทำในห้องแยกในเวลาราชการ พยาบาลดูแลแบบ 1 ต่อ 1 เฝ้าสังเกตที่คลินิก 2 ชั่วโมงหลังเสร็จ แล้วรับไว้ในหอผู้ป่วยวัณโรคแบบแยก' : 'Done in an isolated room in daytime with one-on-one nursing; observed in the clinic for 2 hours afterwards, then admitted to an isolation TB ward.'}</li>
              <li>{th ? 'ขนาดเริ่มต้น: isoniazid 7.5 มก. rifampicin 10 มก. pyrazinamide 10 มก. ethambutol 5 มก. เพิ่มได้ไม่เกิน 2.5 เท่าทุก 30 นาที ช่วงสุดท้ายห่าง 60 นาที' : 'Starting doses: isoniazid 7.5 mg, rifampicin 10 mg, pyrazinamide 10 mg, ethambutol 5 mg. Each step is at most 2.5 times the last, every 30 minutes; the last interval is 60 minutes.'}</li>
              <li>{th ? 'ทุกวัน ก่อนเริ่มยาตัวใหม่ ให้ยาตัวก่อนหน้าในขนาดรักษาเต็มก่อน' : 'Each day, give the full therapeutic dose of the drugs already reintroduced before starting the next drug.'}</li>
              <li>{th ? 'ถ้าเกิดปฏิกิริยาระหว่างทำ (breakthrough): หยุดให้ยา รักษาอาการตามแนวทางสากล เมื่อหายสนิทจึงเริ่มต่อจากขนาดสุดท้ายที่ทนได้' : 'If a breakthrough reaction occurs: stop the drug, treat the reaction following international guidelines, and when it has fully resolved continue from the last dose that was tolerated.'}</li>
            </ul>
            <h4 className="text-[11px] font-extrabold text-slate-600 uppercase tracking-wider pt-1">{th ? 'วันที่ 1: isoniazid' : 'Day 1: isoniazid'}</h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                  <tr><th className="p-2 whitespace-nowrap">{th ? 'เวลา' : 'Time'}</th><th className="p-2 whitespace-nowrap">{th ? 'ขนาด (มก.)' : 'Dose (mg)'}</th><th className="p-2 whitespace-nowrap">{th ? 'ให้เป็น' : 'Given as'}</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">09:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">7.5</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution A 1 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">10:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">15</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution A 2 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">10:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">22.5</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution A 3 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">11:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">37.5</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">1/8 tablet</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">11:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">75</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">1/4 tablet</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">12:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">150</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">1/2 tablet</td></tr>
                </tbody>
              </table>
            </div>
            <h4 className="text-[11px] font-extrabold text-slate-600 uppercase tracking-wider pt-1">{th ? 'วันที่ 2: isoniazid 300 มก. เวลา 08:00 แล้ว rifampicin' : 'Day 2: isoniazid 300 mg at 08:00, then rifampicin'}</h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                  <tr><th className="p-2 whitespace-nowrap">{th ? 'เวลา' : 'Time'}</th><th className="p-2 whitespace-nowrap">{th ? 'ขนาด (มก.)' : 'Dose (mg)'}</th><th className="p-2 whitespace-nowrap">{th ? 'ให้เป็น' : 'Given as'}</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">09:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">10</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution C 1 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">10:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">20</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution C 2 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">10:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">50</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution C 5 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">11:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">100</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution B 5 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">11:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">200</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution B 10 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">12:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">220</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution B 11 ml</td></tr>
                </tbody>
              </table>
            </div>
            <h4 className="text-[11px] font-extrabold text-slate-600 uppercase tracking-wider pt-1">{th ? 'วันที่ 3: isoniazid 300 มก. + rifampicin 600 มก. เวลา 08:00 แล้ว pyrazinamide' : 'Day 3: isoniazid 300 mg + rifampicin 600 mg at 08:00, then pyrazinamide'}</h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                  <tr><th className="p-2 whitespace-nowrap">{th ? 'เวลา' : 'Time'}</th><th className="p-2 whitespace-nowrap">{th ? 'ขนาด (มก.)' : 'Dose (mg)'}</th><th className="p-2 whitespace-nowrap">{th ? 'ให้เป็น' : 'Given as'}</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">09:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">10</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution E 2 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">10:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">20</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution E 4 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">10:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">40</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution E 8 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">11:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">80</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution E 16 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">11:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">150</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution D 3 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">12:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">200</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution D 4 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">12:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">500</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">1 tablet</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">13:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">1000</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">2 tablets</td></tr>
                </tbody>
              </table>
            </div>
            <h4 className="text-[11px] font-extrabold text-slate-600 uppercase tracking-wider pt-1">{th ? 'วันที่ 4: isoniazid 300 + rifampicin 600 + pyrazinamide 2000 มก. เวลา 08:00 แล้ว ethambutol' : 'Day 4: isoniazid 300 + rifampicin 600 + pyrazinamide 2000 mg at 08:00, then ethambutol'}</h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                  <tr><th className="p-2 whitespace-nowrap">{th ? 'เวลา' : 'Time'}</th><th className="p-2 whitespace-nowrap">{th ? 'ขนาด (มก.)' : 'Dose (mg)'}</th><th className="p-2 whitespace-nowrap">{th ? 'ให้เป็น' : 'Given as'}</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">09:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">5</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution G 1 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">10:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">10</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution G 2 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">10:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">20</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution G 4 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">11:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">40</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution G 8 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">11:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">100</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution F 2 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">12:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">200</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">Solution F 4 ml</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">12:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">500</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">1 tablet</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">13:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">625</td><td className="p-2 text-slate-600 font-medium whitespace-nowrap">1 + 1/4 tablets</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-700 font-medium"><span className="font-bold">{th ? 'วันที่ 5 เวลา 08:00: ' : 'Day 5 at 08:00: '}</span>{th ? 'isoniazid 300 + rifampicin 600 + pyrazinamide 2000 + ethambutol 1500 มก. (ขนาดรักษาเต็ม)' : 'isoniazid 300 + rifampicin 600 + pyrazinamide 2000 + ethambutol 1500 mg (full therapeutic doses).'}</p>
            <h4 className="text-[11px] font-extrabold text-slate-600 uppercase tracking-wider pt-1">{th ? 'การเตรียมสารละลาย (ใน 0.9% NaCl)' : 'Preparing the solutions (in 0.9% NaCl)'}</h4>
            <ul className="list-disc pl-5 space-y-0.5 text-xs text-slate-700 font-medium">
              <li>Solution A: {th ? 'บด isoniazid 300 มก. 1 เม็ดใน 40 มล. = 7.5 มก./มล.' : 'one isoniazid 300 mg tablet crushed into 40 mL = 7.5 mg/mL.'}</li>
              <li>Solution B: {th ? 'เนื้อยา rifampicin 600 มก. 1 แคปซูลใน 30 มล. = 20 มก./มล.; Solution C = B เจือจาง 1:2 = 10 มก./มล.' : 'contents of one rifampicin 600 mg capsule in 30 mL = 20 mg/mL; Solution C = B diluted 1:2 = 10 mg/mL.'}</li>
              <li>Solution D: {th ? 'บด pyrazinamide 500 มก. 1 เม็ดใน 10 มล. = 50 มก./มล.; Solution E = D เจือจาง 1:10 = 5 มก./มล.' : 'one pyrazinamide 500 mg tablet crushed into 10 mL = 50 mg/mL; Solution E = D diluted 1:10 = 5 mg/mL.'}</li>
              <li>Solution F: {th ? 'บด ethambutol 500 มก. 1 เม็ดใน 10 มล. = 50 มก./มล.; Solution G = F เจือจาง 1:10 = 5 มก./มล.' : 'one ethambutol 500 mg tablet crushed into 10 mL = 50 mg/mL; Solution G = F diluted 1:10 = 5 mg/mL.'}</li>
            </ul>
          </Block>

          <Block id="allergy-desens-result" tone="teal" icon={ActivityIcon} title={th ? 'ผลของโปรโตคอลนี้ในการศึกษา' : 'What the study found'} className="space-y-1.5">
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 font-medium">
              <li>{th ? 'ผู้ป่วย 179 ราย (อายุ 18-87 ปี) ทำ desensitization รวม 690 ครั้ง' : '179 patients (age 18-87 years), 690 desensitizations in all.'}</li>
              <li>{th ? 'ผ่านครบโดยไม่เกิดปฏิกิริยา 103 ราย (57.5%); 76 ราย (42.5%) เกิดปฏิกิริยาระหว่างทำ (breakthrough) ส่วนใหญ่เป็นแบบเบา (ร้อยละ 84 เป็นระดับ 1)' : '103 patients (57.5%) finished with no breakthrough reaction; 76 (42.5%) had a breakthrough reaction, most of them mild (84% grade 1).'}</li>
              <li>{th ? 'อัตราเกิดปฏิกิริยาระหว่างทำตามยา: isoniazid 5.2% rifampicin 10.4% pyrazinamide 32.4% ethambutol 6.4% (pyrazinamide พบบ่อยที่สุดและสำเร็จน้อยที่สุดหลังเกิดปฏิกิริยา)' : 'Breakthrough rate by drug: isoniazid 5.2%, rifampicin 10.4%, pyrazinamide 32.4%, ethambutol 6.4%. Pyrazinamide was the most frequent culprit and had the lowest success after a breakthrough.'}</li>
              <li>{th ? 'สำเร็จโดยรวม 95% (132 จาก 139 ราย) ในผู้ป่วย 36 รายที่ทำต่อหลังเกิดปฏิกิริยา สำเร็จ 29 ราย (80.6%) ผู้ป่วย 40 รายแพทย์เลือกเปลี่ยนไปใช้ยาทางเลือกแทน' : 'Overall success 95% (132 of 139). Of 36 patients who continued after a breakthrough, 29 (80.6%) succeeded. In 40 patients the physician chose an alternative drug instead.'}</li>
              <li>{th ? 'ผู้เขียนระบุว่าถ้าโปรโตคอลนี้ล้มเหลว อาจใช้โปรโตคอลที่เริ่มจากขนาดต่ำกว่า มีขั้นตอนมากกว่า หรือเว้นช่วงสั้นกว่า หรือเปลี่ยนไปใช้ยาแนวที่สอง' : 'The authors note that if this protocol fails, one that starts lower, has more steps or shorter intervals may be considered, or the patient can switch to second-line therapy.'}</li>
            </ul>
          </Block>

          <Block id="allergy-rechallenge" tone="indigo" icon={RefreshCw} title={th ? 'ทดสอบยาซ้ำเพื่อหายาที่เป็นสาเหตุ (ทีละตัว ทุก 4 วัน)' : 'Rechallenge to find the culprit drug (one drug every 4 days)'} className="space-y-2">
            <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-snug">{th ? 'ไม่ได้มาจากแนวทางของไทย (NTP 2021): มาจากแนวทางของคลินิกวัณโรคในสหรัฐฯ ปี 1998 สำหรับผู้ใหญ่ ใช้ภายใต้การดูแลของผู้เชี่ยวชาญและเทียบกับโปรโตคอลฉบับปัจจุบันของสถาบัน' : 'Not from the Thai guideline (NTP 2021): from a 1998 US TB clinic guideline, adult doses. Use under specialist supervision and check against your institution\'s current protocol.'}</p>
            <ol className="divide-y divide-slate-100">
              {step(1, th ? 'หยุดยาทุกชนิดจนกว่าอาการแพ้จะหาย' : 'Stop all drugs until the reaction resolves.', 'r1')}
              {step(2, th ? 'เริ่มด้วย isoniazid 50 มก. ในวันที่ 1 ถ้าไม่มีปฏิกิริยา เพิ่มเป็น 300 มก. ในวันที่ 2 แล้วกินต่อวันละครั้ง' : 'Start with isoniazid 50 mg on day 1; if there is no reaction raise it to 300 mg on day 2 and continue once daily.', 'r2')}
              {step(3, th ? 'เพิ่มยาตัวถัดไปทุก 4 วันตามลำดับและขนาดในตารางด้านล่าง' : 'Add the next drug every 4 days, in the order and doses of the table below.', 'r3')}
              {step(4, th ? 'ถ้าปฏิกิริยาเดิมรุนแรง เริ่มด้วย 1/10 ของขนาดวันที่ 1 (เช่น isoniazid 5 มก.)' : 'If the original reaction was severe, start with one tenth of the day 1 dose (for example isoniazid 5 mg).', 'r4')}
              {step(5, th ? 'ถ้าขนาดวันที่ 2 ต่ำกว่าขนาดปกติตามน้ำหนัก ให้เพิ่มเป็นขนาดที่เหมาะสมในวันที่ 3 (เช่น ethambutol ในผู้ป่วย 70 กก.: 100, 500, 1000 มก.)' : 'If the day 2 dose is below the usual weight-based dose, raise it to the right dose on day 3 (for example ethambutol in a 70 kg patient: 100 mg, 500 mg, 1000 mg).', 'r5')}
            </ol>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                  <tr><th className="p-2 whitespace-nowrap">{th ? 'ยา' : 'Drug'}</th><th className="p-2 whitespace-nowrap">{th ? 'วันที่ 1' : 'Day 1'}</th><th className="p-2 whitespace-nowrap">{th ? 'วันที่ 2' : 'Day 2'}</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">Isoniazid</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">50 mg</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">300 mg</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">Rifampin</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">75 mg</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">300 mg</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">Pyrazinamide</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">250 mg</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">1.0 g</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">Ethionamide</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">125 mg</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">375 mg</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">Cycloserine</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">125 mg</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">250 mg</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">Ethambutol</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">100 mg</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">500 mg</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">PAS</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">1.0 g</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">5.0 g</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">Streptomycin</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">125 mg</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">500 mg</td></tr>
                </tbody>
              </table>
            </div>
          </Block>

          <Block id="allergy-desens-general" tone="indigo" icon={PillIcon} title={th ? 'Desensitization แบบทั่วไป (ทุกยา)' : 'General desensitization (any drug)'} className="space-y-2">
            <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-snug">{th ? 'ไม่ได้มาจากแนวทางของไทย (NTP 2021): มาจากแนวทางของคลินิกวัณโรคในสหรัฐฯ ปี 1998 สำหรับผู้ใหญ่ ใช้ภายใต้การดูแลของผู้เชี่ยวชาญและเทียบกับโปรโตคอลฉบับปัจจุบันของสถาบัน' : 'Not from the Thai guideline (NTP 2021): from a 1998 US TB clinic guideline, adult doses. Use under specialist supervision and check against your institution\'s current protocol.'}</p>
            <ol className="divide-y divide-slate-100">
              {step(1, th ? 'เริ่มด้วยขนาดวันที่ 1 ตามตารางทดสอบยาซ้ำ ถ้าเกิดปฏิกิริยาหลังขนาดวันที่ 1 ให้เริ่มด้วย 1/10 ของขนาดวันที่ 1' : 'Start at the day 1 dose of the rechallenge table; if a reaction followed the day 1 dose, start at one tenth of it.', 'g1')}
              {step(2, th ? 'เพิ่มขนาดเป็น 2 เท่าและให้วันละ 2 ครั้ง จนถึงขนาดที่แนะนำต่อวัน' : 'Double each dose, given twice daily, until the recommended daily dose is reached.', 'g2')}
              {step(3, th ? 'ให้ขนาดที่แนะนำต่อวันนาน 3 วัน แล้วเปลี่ยนเป็นวันละครั้ง (เช่น isoniazid 150 มก. วันละ 2 ครั้ง 3 วัน แล้ว 300 มก. วันละครั้ง)' : 'Give the recommended daily dose for 3 days, then switch to once daily (for example isoniazid 150 mg twice daily for 3 days, then 300 mg once daily).', 'g3')}
              {step(4, th ? 'ถ้าเกิดปฏิกิริยาระหว่างทำ ให้ลดกลับไปที่ขนาดสูงสุดที่ไม่เกิดปฏิกิริยา (ขนาดก่อนหน้า) แล้วค่อยเพิ่มทีละน้อยลง' : 'If a reaction develops, go back to the highest dose that caused none (the previous dose) and increase in smaller steps.', 'g4')}
            </ol>
          </Block>

          <Block id="allergy-desens-inh" tone="indigo" icon={Droplet} title={th ? 'Desensitization แบบเร็วของ isoniazid (ผู้ใหญ่)' : 'Rapid oral desensitization: isoniazid (adults)'} className="space-y-2">
            <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-snug">{th ? 'ไม่ได้มาจากแนวทางของไทย (NTP 2021): มาจากแนวทางของคลินิกวัณโรคในสหรัฐฯ ปี 1998 สำหรับผู้ใหญ่ ใช้ภายใต้การดูแลของผู้เชี่ยวชาญและเทียบกับโปรโตคอลฉบับปัจจุบันของสถาบัน' : 'Not from the Thai guideline (NTP 2021): from a 1998 US TB clinic guideline, adult doses. Use under specialist supervision and check against your institution\'s current protocol.'}</p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 font-medium">
              <li>{th ? 'ใช้ isoniazid syrup (50 มก./มล.) สำหรับขนาดเริ่มต้น กระบอกฉีด tuberculin ใช้ตวงปริมาณน้อยได้ ใช้เม็ดได้ตั้งแต่ขนาด 50 หรือ 100 มก.' : 'Use isoniazid syrup (50 mg/mL) for the first doses; a tuberculin syringe can measure small volumes. Tablets can be used from the 50 mg or 100 mg dose.'}</li>
              <li>{th ? 'เด็กต้องปรับขนาดยา' : 'Doses need adjusting in children.'}</li>
            </ul>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                  <tr><th className="p-2 whitespace-nowrap">{th ? 'เวลา' : 'Time'}</th><th className="p-2 whitespace-nowrap">{th ? 'ขนาด (มก.)' : 'Dose (mg)'}</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">7:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">0.1</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">7:15</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">0.5</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">7:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">1.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">7:45</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">2.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">8:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">4.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">8:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">8.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">9:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">16.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">9:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">32.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">10:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">50</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">12:30 PM</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">100</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">2:30 PM</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">150</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">3:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">150</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">12:30 AM</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">150</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-700 font-medium">{th ? 'จากนั้นให้ 150 มก. ทุก 12 ชั่วโมง' : 'Then continue 150 mg every 12 hours.'}</p>
            <p className="text-[11px] text-slate-500 leading-snug">{th ? 'เวลาตามที่พิมพ์ในต้นฉบับ แถว 3:00 ไม่มีระบุ AM/PM ควรตรวจกับต้นฉบับก่อนใช้' : 'Times as printed in the source; the 3:00 row has no AM or PM. Check the original table before use.'}</p>
          </Block>

          <Block id="allergy-desens-rifeth" tone="indigo" icon={Droplet} title={th ? 'Desensitization แบบเร็วของ rifampin และ ethambutol (ผู้ใหญ่)' : 'Rapid oral desensitization: rifampin and ethambutol (adults)'} className="space-y-2">
            <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-snug">{th ? 'ไม่ได้มาจากแนวทางของไทย (NTP 2021): มาจากแนวทางของคลินิกวัณโรคในสหรัฐฯ ปี 1998 สำหรับผู้ใหญ่ ใช้ภายใต้การดูแลของผู้เชี่ยวชาญและเทียบกับโปรโตคอลฉบับปัจจุบันของสถาบัน' : 'Not from the Thai guideline (NTP 2021): from a 1998 US TB clinic guideline, adult doses. Use under specialist supervision and check against your institution\'s current protocol.'}</p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                  <tr><th className="p-2 whitespace-nowrap">{th ? 'เวลาจากเริ่ม (ชม:นาที)' : 'Time from start (h:min)'}</th><th className="p-2 whitespace-nowrap">Rifampin (mg)</th><th className="p-2 whitespace-nowrap">Ethambutol (mg)</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">0:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">0.1</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">0.1</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">0:45</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">0.5</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">0.5</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">1:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">1.0</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">1.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">2:15</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">2.0</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">2.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">3:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">4.0</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">4.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">3:45</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">8.0</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">8.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">4:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">16.0</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">16.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">5:15</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">32.0</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">32.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">6:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">50.0</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">50.0</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">6:45</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">100</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">100</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">7:30</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">150</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">200</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">11:00</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">300</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">400</td></tr>
                  <tr><td className="p-2 font-bold text-slate-900 whitespace-nowrap">{th ? 'วันถัดไป 06:30' : 'Next day 06:30'}</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">300 bid</td><td className="p-2 font-mono font-bold text-indigo-700 whitespace-nowrap">400 tid</td></tr>
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 font-medium">
              <li>{th ? 'หลังครบขั้นตอน ให้ต่อ rifampin วันละ 2 ครั้ง หรือ ethambutol วันละ 3 ครั้ง นาน 3 วัน แล้วให้ขนาดรวมต่อวันวันละครั้ง' : 'After the protocol continue rifampin twice daily or ethambutol three times daily for 3 days, then give the total daily dose once daily.'}</li>
              <li>{th ? 'Rifampin: เทแคปซูล 300 มก. 4 แคปซูลผสมกับ cherry syrup 120 มล. (10 มก./มล.) ใช้กระบอกฉีดตวง เช่น 0.1 มก. = 0.01 มล. เริ่มใช้แคปซูลที่ขนาด 150 มก.' : 'Rifampin: mix the contents of 4 capsules of 300 mg into 120 mL cherry syrup (10 mg/mL) and measure with an oral syringe (0.1 mg = 0.01 mL). Use capsules from the 150 mg dose.'}</li>
              <li>{th ? 'Ethambutol: บดเม็ด 400 มก. 1 เม็ดผสมกับ 70% sorbitol/น้ำ 400 มล. (1 มก./มล.) หรือบด 10 เม็ดต่อ 400 มล. (10 มก./มล.) เริ่มใช้เม็ดที่ขนาด 50 หรือ 100 มก.' : 'Ethambutol: crush one 400 mg tablet into 400 mL of 70% sorbitol/water (1 mg/mL), or ten tablets into 400 mL (10 mg/mL). Use tablets from the 50 mg or 100 mg dose.'}</li>
              <li>{th ? 'ถ้าเกิดปฏิกิริยา ให้ลดกลับไปที่ขนาดก่อนหน้าที่ไม่เกิดปฏิกิริยา แล้วค่อยเพิ่มทีละน้อยลง เด็กต้องปรับขนาดยา' : 'If a reaction develops, go back to the previous dose that caused none and increase in smaller steps. Doses need adjusting in children.'}</li>
            </ul>
          </Block>

          <Block id="allergy-history" tone="teal" icon={UserCheck} title={th ? 'ซักประวัติการแพ้ยา' : 'Ask about drug allergy'}>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 font-medium">
              <li>{th ? 'ก่อนเริ่มรักษาการติดเชื้อวัณโรคระยะแฝง (TPT) ซักประวัติการแพ้ isoniazid, rifampicin, rifabutin หรือ rifapentine' : 'Before TB preventive therapy (TPT), ask about allergy to isoniazid, rifampicin, rifabutin or rifapentine.'}</li>
              <li>{th ? 'เภสัชกรและผู้กำกับการกินยา (DOT) สอบถามประวัติการแพ้ยาและอาการแพ้ยาทุกครั้งที่ติดตามผู้ป่วย' : 'The pharmacist and the DOT supporter ask about drug allergy and any allergic symptoms at every follow-up.'}</li>
            </ul>
          </Block>

          <Block id="allergy-mdr" tone="violet" icon={ShieldAlert} title={th ? 'วัณโรคดื้อยา: เมื่อแพ้ยาในสูตร' : 'Drug-resistant TB: allergy to a drug in the regimen'}>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 font-medium">
              <li>{th ? 'แพ้ยาบางขนานรุนแรงในสูตรระยะสั้นชนิดกินที่มี Bdq: ปรึกษาคณะผู้เชี่ยวชาญวัณโรคดื้อยาระดับเขตเพื่อพิจารณาสูตรระยะยาว (individualized longer regimen)' : 'Severe allergy to a drug in the shorter all-oral bedaquiline regimen: ask the regional drug-resistant TB expert committee about an individualized longer regimen.'}</li>
              <li>{th ? 'ในการจัดสูตรระยะยาว ยาตัวใดใช้ไม่ได้ เช่น แพ้ยา ให้เลือกยาตัวถัดไปตามกลุ่มยา WHO' : 'When building a longer regimen, a drug that cannot be used, for example because of allergy, is skipped and the next drug in the WHO groups is chosen.'}</li>
            </ul>
          </Block>

          <Block id="allergy-gaps" tone="slate" icon={InfoIcon} title={th ? 'สิ่งที่แนวทางไทยไม่ได้ระบุ' : 'What the Thai guideline does not cover'}>
            <p className="text-xs text-slate-700 font-medium leading-snug">{th ? 'แนวทาง NTP 2021 ไม่มีขั้นตอน desensitization ขั้นตอนทดสอบยาซ้ำเพื่อหายาที่เป็นสาเหตุ หรือตารางการแพ้ข้ามกลุ่มยา ขั้นตอน desensitization และทดสอบยาซ้ำด้านบนมาจากการศึกษาที่ตีพิมพ์ปี 2024 และแนวทางของคลินิกวัณโรคในสหรัฐฯ ปี 1998 (ไม่ใช่แนวทางของไทย) ส่วนตารางการแพ้ข้ามกลุ่มยายังไม่แสดงเพราะยังไม่พบแหล่งที่อ่านแล้ว' : 'NTP 2021 has no desensitisation protocol, no rechallenge scheme to find the culprit drug and no cross-reactivity table. The rechallenge and desensitisation protocols above come from a 2024 published study and a 1998 US TB clinic guideline (not the Thai guideline). No cross-reactivity table is shown because no source has been read for it.'}</p>
          </Block>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- 12. ChangelogModal ---
function ChangelogModal({ lang, t, onClose }) {
  const th = lang === "th";
  const section = (items, label, tone) => items && items.length > 0 && (
    <div>
      <div className={`text-[11px] font-extrabold uppercase tracking-wide mb-1 ${tone}`}>{label}</div>
      <ul className="list-disc pl-4 space-y-1">
        {items.map((x, i) => <li key={i}>{x}</li>)}
      </ul>
    </div>
  );
  return (
    <div role="dialog" aria-modal="true" aria-label={t.changelogTitle} className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={onClose}>
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col max-h-[88vh] overflow-hidden border border-slate-200" onClick={(e) => e.stopPropagation()}>
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-emerald-50 flex items-center justify-between shrink-0">
          <h2 className="text-base font-extrabold text-emerald-900">{t.changelogTitle}</h2>
          <button onClick={onClose} aria-label={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3 text-xs text-slate-700 leading-relaxed">
          {changelogData.map((c) => (
            <div key={c.version} className="rounded-xl border border-slate-200 border-l-4 border-l-emerald-500 p-3 space-y-2">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-extrabold text-slate-900 text-sm">v{c.version}</span>
                <span className="text-slate-500 font-medium">{th ? c.dateTh : c.date}</span>
              </div>
              {section(th ? c.featuresTh : c.features, t.changelogNew, "text-emerald-700")}
              {section(th ? c.bugsTh : c.bugs, t.changelogFixed, "text-amber-700")}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- 11. DisclaimerModal ---
function DisclaimerModal({ lang, t, onClose }) {
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden animate-in fade-in duration-150" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-amber-50 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 text-amber-900">
            <InfoIcon className="w-5 h-5 text-amber-700" />
            <h2 className="text-base font-extrabold">{t.disclaimerTitle}</h2>
          </div>
          <button onClick={onClose} aria-label={t.closeBtn} title={t.closeBtn} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 text-xs text-slate-700 space-y-3 leading-relaxed">
          <p>{t.disclaimerP1}</p>
          <p>{t.disclaimerP2}</p>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-500 font-medium text-[11px]">
            {t.guidelineCitation} &bull; {t.guidelineOrg}
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer">
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

// Mount the App to DOM
const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(<App />);
}
