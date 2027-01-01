// 主題指南：首頁「從主題開始看」的卡片與 /主題/ 各頁共用這一份。
// name 統一 4 個字、note 統一 7 個字，卡片才會對齊。name 就是網址，上線後不要改。
// start：先讀這 3 篇。slugs：完整清單，依閱讀順序排列，要包含 start 的 3 篇。
// 同一篇可以出現在多個主題。新增文章時，把 slug 加進適合的主題即可；slug 打錯會讓建置失敗。
import { TOPICS } from '../consts';

const from = (...ids: string[]) => ids.flatMap((id) => {
  const t = TOPICS.find((x) => x.id === id);
  if (!t) throw new Error(`主題指南：找不到 TOPICS「${id}」`);
  return t.slugs;
});

export interface Guide {
  name: string; note: string; title: string; intro: string;
  start: [string, string, string]; slugs: string[];
  tool?: { text: string; href: string };
}

export const GUIDES: Guide[] = [
  { name: '控糖代謝', note: '糖尿病與胰島素', title: '控糖與代謝：血糖、糖尿病前期與用藥',
    intro: '給健檢血糖偏高、家裡有人有糖尿病，或正在控糖的人。從血糖怎麼看、生活怎麼調整，一路看到連續血糖監測和用藥。',
    start: ['糖尿病沒有症狀定期驗血糖', '糖尿病前期生活型態多病共存', 'CGM控糖三大關鍵'],
    slugs: from('metabolic-glucose'), tool: { text: '算算看有沒有代謝症候群', href: '/健康試算/#代謝症候群' } },
  { name: '血壓血脂', note: '三高用藥與心臟', title: '血壓、血脂與心臟：用藥、標準與警訊',
    intro: '給有高血壓、膽固醇偏高，或擔心心臟的人。包括吃藥時間、健保給付標準、新藥進展，還有容易被忽略的心臟警訊。',
    start: ['血壓藥早晚吃', '血脂健保給付門檻放寬', '心肌梗塞非典型症狀'],
    slugs: from('metabolic-cardio'), tool: { text: '查我的膽固醇標準', href: '/膽固醇標準試算/' } },
  { name: '腎臟保健', note: '血尿與腎臟用藥', title: '腎臟保健：血尿、護腎用藥與腎結石',
    intro: '給尿液檢查有紅字，或有糖尿病、高血壓而擔心腎臟的人。',
    start: ['健檢尿液潛血血尿風險分級', '控糖保腎四大支柱', '血壓藥傷腎積極降壓'],
    slugs: from('kidney'), tool: { text: '腎功能紅字怎麼看', href: '/健檢紅字/#腎功能' } },
  { name: '肝臟保健', note: '脂肪肝與BC肝', title: '肝臟保健：脂肪肝、肝纖維化與 B、C 型肝炎',
    intro: '給肝指數有紅字、超音波發現脂肪肝，或想了解 B、C 型肝炎的人。',
    start: ['脂肪肝會變成肝癌嗎', 'FIB4指數評估肝纖維化', 'C型肝炎傳染與免費篩檢'],
    slugs: [...from('liver'), '排糖藥糖心腎脂肪肝保護'], tool: { text: '肝指數紅字怎麼看', href: '/健檢紅字/#肝指數' } },
  { name: '感冒流感', note: '疫苗與喉嚨照護', title: '感冒、流感與喉嚨痛：疫苗、用藥與居家照護',
    intro: '給家裡有人感冒、正在安排疫苗，或孩子喉嚨痛的家庭。先看警訊和用藥，再看疫苗與其他傳染病。',
    start: ['孩子喉嚨痛急診警訊', '感冒抗生素四不一要', '公費流感藥物擴大2026'],
    slugs: from('cold-sore-throat', 'flu-season') },
  { name: '公費補助', note: '疫苗篩檢與補助', title: '公費補助：疫苗、篩檢與健保給付',
    intro: '整理各年齡可以用到的公費疫苗、免費篩檢和健保給付。補助條件會調整，實際資格以主管機關公告為準。',
    start: ['HPV疫苗男生也要打', '窩溝封填與塗氟補助升級', '幽門桿菌篩檢補助與胃癌風險'],
    slugs: ['HPV疫苗男生也要打', '窩溝封填與塗氟補助升級', '兒童塗氟補助幾歲免費', '散瞳劑納健保0.05阿托品', '試管嬰兒補助3.0升級',
      'C型肝炎傳染與免費篩檢', '幽門桿菌篩檢補助與胃癌風險', '幽門桿菌檢測停藥時間', '大腸鏡切除息肉後多久追蹤', '帶狀皰疹疫苗桃園補助'],
    tool: { text: '免費健檢和癌篩幾歲開始', href: '/健檢紅字/#健檢年齡' } },
  { name: '飲食迷思', note: '吃這個真的好嗎', title: '飲食迷思：早餐、咖啡、蔬果與節慶食物',
    intro: '給想吃得健康，又常被各種說法搞混的人。從每天的早餐和咖啡，到中秋、過年的應景食物。',
    start: ['早餐營養三個問題', '咖啡色吐司假全麥看成分表', '211餐盤怎麼分'],
    slugs: ['早餐營養三個問題', '咖啡色吐司假全麥看成分表', '211餐盤怎麼分', '咖啡醇膽固醇沖泡方式', '綠拿鐵草酸腎結石', '茶包微粒失智與燙茶',
      '日本腸活料理減重迷思', '黃金果營養與黏液清潔', '中秋柚子藥物交互作用', '蛋黃酥吃多腸胃皮膚負擔', '長年菜芥菜營養抗凝血藥物'],
    tool: { text: '算 BMI 與腰高比', href: '/健康試算/#身體質量' } },
];

for (const g of GUIDES) for (const s of g.start) if (!g.slugs.includes(s)) throw new Error(`主題指南「${g.name}」：start 的「${s}」不在 slugs 裡`);
