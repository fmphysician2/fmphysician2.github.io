// =============================================================
// 網站設定與醫師基本資料。這裡的內容全站共用，
// 修改任何一項都會同時影響網頁顯示與結構化資料。
// =============================================================

export const SITE = {
  url: 'https://fmphysician2.github.io',
  base: '/',
  name: '家醫科醫師x2',
  tagline: '健康和日常 都有意思',
  bio: '桃園家醫科醫師夫妻檔',
  byline: '余貴華 醫師 × 陳爰邑 醫師',
  description:
    '桃園家醫科醫師夫妻檔余貴華醫師與陳爰邑醫師的衛教網站：慢性病、預防篩檢與全家防疫文章、健檢報告紅字判讀、公費健檢與癌篩資格查詢，以及依個人風險查膽固醇標準、BMI 與代謝症候群試算。',
  lang: 'zh-Hant-TW',
  locale: 'zh_TW',
} as const;

// 網站的主要內容。llms.txt、llms-full.txt 與首頁結構化資料共用，README.md 的「網站有什麼」要一起改。
export const FEATURES = [
  { name: '衛教文章', path: '/archive/', text: '慢性病與代謝管理、預防篩檢、全家防疫、用藥與保健等主題，每篇開頭先給一句話結論。' },
  { name: '健檢報告紅字判讀', path: '/健檢紅字/', text: '血糖、膽固醇、肝指數、腎功能、尿酸、BMI 與代謝症候群的判讀標準和下一步。' },
  { name: '公費健檢與癌症篩檢資格查詢', path: '/公費健檢查詢/', text: '輸入出生年和性別，列出符合年齡條件的成人健檢、B、C 型肝炎與六種癌症篩檢，依 2027 年 1 月 1 日生效的規定。' },
  { name: '個人膽固醇標準試算', path: '/膽固醇標準試算/', text: '依疾病史與風險因子，查出自己的心血管風險等級和低密度膽固醇（LDL-C）標準。' },
  { name: 'BMI 與腰高比計算', path: '/BMI計算/', text: '算出 BMI、腰圍和腰高比有沒有超標，以及體重和腰圍還要減多少。' },
  { name: '代謝症候群計算', path: '/代謝症候群計算/', text: '填入腰圍、血壓和抽血數值，判定五項中有幾項超標。' },
] as const;

// Facebook 粉專正式網址（2026-08-04 已由用戶確認）
export const FACEBOOK_URL = 'https://www.facebook.com/fmphysician2';

export const LINKS = {
  facebook: FACEBOOK_URL,
  instagram: 'https://www.instagram.com/fmphysician2/',
  threads: 'https://www.threads.com/@fmphysician2',
  linkgoods: 'https://linkgoods.com/fmphysician2',
} as const;

// sameAs：品牌（組織節點）的實體連結清單；醫師個人的 sameAs 寫在 DOCTORS 裡
export const SAME_AS = [
  LINKS.facebook,
  LINKS.instagram,
  LINKS.threads,
  LINKS.linkgoods,
];

// -------------------------------------------------------------
// 醫師資料。entityLine 是署名區與結構化資料共用的固定字串，
// 全站一致，不要在個別文章裡改寫。
// -------------------------------------------------------------
export type DoctorKey = '余貴華' | '陳爰邑';

export interface Doctor {
  key: DoctorKey;
  name: string;
  entityLine: string;      // 署名用的完整稱謂
  specialty: string;       // schema.org medicalSpecialty
  jobTitle: string;
  expertise: string[];     // 專長
  training: string[];      // 專科訓練醫院／專科資格，只用於「關於我們」頁顯示
  credentials: string[];   // 專科資格，schema.org hasCredential（只進結構化資料，頁面不顯示）
  sameAs: string[];        // 醫師個人的實體連結（診所醫師頁、Google 地圖個人商家），schema.org sameAs
  alumniOf: string;        // 畢業學校，只用於「關於我們」頁顯示
  school: { name: string; alternateName: string[] }; // schema.org alumniOf：name 放現名，alternateName 放畢業時校名
  award: string[];         // 專業獎項，schema.org award
  avatar: string;          // 個人頭像路徑，署名區與 schema.org image 共用
  mainPillars: string[];   // 主要撰寫分類
  subPillars: string[];    // 次要撰寫分類
}

export const DOCTORS: Record<DoctorKey, Doctor> = {
  余貴華: {
    key: '余貴華',
    name: '余貴華',
    entityLine: '家醫科余貴華醫師',
    specialty: '家庭醫學科',
    jobTitle: '家庭醫學專科醫師',
    expertise: ['慢性病與代謝管理', '心血管風險評估', '預防醫學'],
    training: ['台北榮總家庭醫學專科醫師', '肥胖症專科醫師'],
    credentials: ['家庭醫學專科醫師', '肥胖症專科醫師'],
    sameAs: [
      'https://drchiang.tongxin.com.tw/reipu/?m=37',
      'https://www.google.com/maps?cid=17645389113858562656',
    ],
    alumniOf: '國立陽明大學（今國立陽明交通大學）',
    school: { name: '國立陽明交通大學', alternateName: ['國立陽明大學'] },
    award: [
      '獲健保署糖尿病品質卓越獎 4 次',
      '自 111 年度起連續 4 年獲健保署糖尿病合併初期慢性腎臟病品質獎勵',
    ],
    avatar: '/images/doctors/余貴華.webp',
    mainPillars: ['P1', 'P5'],
    subPillars: ['P2'],
  },
  陳爰邑: {
    key: '陳爰邑',
    name: '陳爰邑',
    entityLine: '家醫科陳爰邑醫師',
    specialty: '家庭醫學科',
    jobTitle: '家庭醫學專科醫師',
    expertise: ['家庭感染防護', '兒童常見疾病', '婦女健康'],
    training: ['台北榮總家庭醫學專科醫師'],
    credentials: ['家庭醫學專科醫師'],
    sameAs: [
      'https://drchiang.tongxin.com.tw/syncordia/?m=37',
      'https://www.google.com/maps?cid=12565228459840402864',
    ],
    alumniOf: '國立陽明大學（今國立陽明交通大學）',
    school: { name: '國立陽明交通大學', alternateName: ['國立陽明大學'] },
    award: ['糖尿病品質卓越獎醫師', '糖尿病合併初期慢性腎臟病品質獎勵'],
    avatar: '/images/doctors/陳爰邑.webp',
    mainPillars: ['P3', 'P6'],
    subPillars: ['P2', 'P4', 'P7'],
  },
};

// 每篇文章發布前都由另一位醫師審閱過，所以 reviewedBy 交叉指向撰寫者以外的那位醫師。
// 目前固定兩位醫師互審，若未來人數變動，這裡要跟著改成明確指定審閱人。
export function otherDoctor(writer: DoctorKey): Doctor {
  const other = (Object.keys(DOCTORS) as DoctorKey[]).find((k) => k !== writer);
  return DOCTORS[other!];
}

// -------------------------------------------------------------
// 文章分類。每篇文章歸在一個分類下，同分類的文章會自動互相連結。
// -------------------------------------------------------------
export interface Pillar {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export const PILLARS: Pillar[] = [
  { id: 'P1', slug: '慢性病與代謝管理', name: '慢性病與代謝管理',
    description: '糖尿病、高血壓、高血脂、體重與代謝指標的長期管理，以及門診最常被問的用藥與數值判讀。' },
  { id: 'P2', slug: '預防與篩檢', name: '預防與篩檢',
    description: '成人健檢、癌症篩檢、疫苗與各項政府補助資源，什麼年紀該做什麼、哪些是免費的。' },
  { id: 'P3', slug: '全家防疫日常', name: '全家防疫日常',
    description: '流感、腸病毒、新冠與各種家庭常見傳染病的判斷、照護與隔離原則。' },
  { id: 'P4', slug: '藥物與保健常識', name: '藥物與保健常識',
    description: '常用藥、指示用藥與保健食品的正確使用方式，以及常見的交互作用與迷思。' },
  { id: 'P5', slug: '新知解碼', name: '新知解碼',
    description: '把新的研究、指引與治療進展翻成病人聽得懂的話，說明它到底改變了什麼。' },
  { id: 'P6', slug: '婦女健康', name: '婦女健康',
    description: '婦科常見問題、孕期與更年期照護，以及女性特有的篩檢與風險評估。' },
  { id: 'P7', slug: '皮膚與外觀保養', name: '皮膚與外觀保養',
    description: '痘痘、環境接觸性皮膚炎等常見膚況的成因與居家保養原則，以及其他與外觀保養相關的衛教資訊。' },
];

export const PILLAR_MAP = Object.fromEntries(PILLARS.map((p) => [p.id, p]));

// -------------------------------------------------------------
// 主題清單：顯示在文章下方，取代「同分類最新 3 篇」。
// slugs 依閱讀順序排列（填文章 frontmatter 的 slug，沒有 slug 就填檔名）。
// 每篇只放進一組；不屬於任何一組的文章，下方仍顯示原本的同分類清單。
// 〈糖尿病品質獎勵雙獲肯定〉刻意不放進任何一組。
// -------------------------------------------------------------
export interface Topic {
  id: string;
  title: string;
  slugs: string[];
}

export const TOPICS: Topic[] = [
  {
    id: 'metabolic-glucose',
    title: '糖心腎肝｜控糖與代謝',
    slugs: [
      '糖尿病沒有症狀定期驗血糖', '糖尿病前期生活型態多病共存', '胰島素阻抗HOMA-IR',
      '黑色棘皮症糖尿病警訊', '腰高比量腰圍肥胖指引', 'CGM連續血糖監測原理與應用',
      'CGM控糖三大關鍵', 'NICE2026糖尿病用藥指引', '168斷食早吃晚吃', '排糖藥減重迷思',
      '腸泌素針劑掉髮風險', 'GLP1基因變異減重效果',
    ],
  },
  {
    id: 'metabolic-cardio',
    title: '糖心腎肝｜血壓、血脂與心臟',
    slugs: [
      '難治性高血壓假性抗藥性', '血壓藥早晚吃', 'CCB高血壓藥下肢水腫', 'AppleWatch高血壓通知準確嗎',
      'Baxdrostat高血壓新藥', '血脂健保給付門檻放寬', 'ApoB載脂蛋白心血管風險評估', '亞洲人Lpa脂蛋白標準',
      '半年一針降膽固醇藥健保給付', '口服PCSK9抑制劑FDA核准', 'Olezarsen三酸甘油脂胰臟炎',
      'Bempedoic酸新機轉膽固醇藥', '心肌梗塞非典型症狀', '心臟衰竭理學檢查',
      'DM-Heart糖尿病心臟衰竭預測模型', '痛風尿酸控制目標心血管保護',
    ],
  },
  {
    id: 'kidney',
    title: '糖心腎肝｜腎臟保健',
    slugs: [
      '健檢尿液潛血血尿風險分級', '控糖保腎四大支柱', '血壓藥傷腎積極降壓', '排糖藥糖心腎脂肪肝保護', '綠拿鐵草酸腎結石',
    ],
  },
  {
    id: 'liver',
    title: '糖心腎肝｜肝臟保健',
    slugs: [
      '脂肪肝會變成肝癌嗎', 'FIB4指數評估肝纖維化', '喝咖啡護肝幾杯', 'C型肝炎傳染與免費篩檢', 'B肝新藥bepirovirsen',
    ],
  },
  {
    id: 'flu-season',
    title: '流感季全家準備',
    slugs: [
      '流感疫苗第二階段健康幣', '加強型流感疫苗10月公費', '兒童流感疫苗115年劑數',
      '嬰兒照顧者公費流感疫苗', '公費流感藥物擴大2026', '桃園公費疫苗到宅接種',
      '肺炎鏈球菌疫苗2021價升級', '家人輪流感冒RSV', '腸病毒會被大人帶回家嗎',
      '新型諾羅病毒GII17', '諾羅病毒酒精無效',
    ],
  },
  {
    id: 'cold-sore-throat',
    title: '感冒、喉嚨痛居家照護',
    slugs: [
      '穿不暖會感冒嗎冷空氣鼻腔免疫', '喉嚨痛鹽水漱口有效嗎', '孩子喉嚨痛急診警訊', '感冒飲食禁忌', '感冒抗生素四不一要',
      '愛克痰NAC化痰藥', 'EVE止痛藥成分風險',
    ],
  },
];

// 免責聲明：沿用主流程既有句，不可更動
export const DISCLAIMER =
  '此為日常保養與衛教分享，若有身體不適，仍須尋求專業醫師門診協助。';
