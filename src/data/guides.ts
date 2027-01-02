// 文章分類＝主題。側欄、/主題/ 各頁、醫師撰寫領域、首頁「從主題開始看」都用這一份。
// 文章開頭的 topics 決定分類：第一個是主要分類（算篇數用），後面可再加其他適合的主題。
// 新文章只要寫 topics，就會自動排進主題頁「接著看」的最後面；沒寫或寫錯，建置會失敗並提醒。
// name 統一 4 個字、note 統一 7 個字，卡片才會對齊。name 就是網址，上線後不要改。
// card：要不要放進首頁的主題卡片（目前 7 張）。
// start：先讀這 3 篇。slugs：手排的閱讀順序，要包含 start 的 3 篇。
import { TOPICS } from '../consts';

const from = (...ids: string[]) => ids.flatMap((id) => {
  const t = TOPICS.find((x) => x.id === id);
  if (!t) throw new Error(`主題指南：找不到 TOPICS「${id}」`);
  return t.slugs;
});

export interface Guide {
  name: string; note: string; title: string; intro: string; card: boolean;
  start: [string, string, string]; slugs: string[];
  tool?: { text: string; href: string };
}

type PostLike = { id: string; data: { slug?: string; pubDate: Date; topics: string[] } };
const slugOf = (p: PostLike) => p.data.slug ?? p.id;

// 主題的完整文章清單：手排的順序在前，之後加入的文章依日期接在後面。
export function guideSlugs(g: Guide, posts: PostLike[]): string[] {
  const all = posts.filter((p) => p.data.topics.includes(g.name))
    .sort((a, b) => a.data.pubDate.valueOf() - b.data.pubDate.valueOf()).map(slugOf);
  const stray = g.slugs.find((s) => !all.includes(s));
  if (stray) throw new Error(`主題「${g.name}」排了「${stray}」，但找不到這篇文章，或它的 topics 沒有寫「${g.name}」`);
  return [...new Set([...g.slugs, ...all])];
}

// 各分類的篇數，只算主要分類，加起來等於總篇數。
export function topicCounts(posts: PostLike[]): Record<string, number> {
  const c: Record<string, number> = {};
  for (const p of posts) c[p.data.topics[0]] = (c[p.data.topics[0]] ?? 0) + 1;
  return c;
}

export const GUIDES: Guide[] = [
  { name: '控糖代謝', note: '糖尿病與胰島素', card: true, title: '控糖與代謝：血糖、糖尿病前期與用藥',
    intro: '給健檢血糖偏高、家裡有人有糖尿病，或正在控糖的人。從血糖怎麼看、生活怎麼調整，一路看到連續血糖監測和用藥。',
    start: ['糖尿病沒有症狀定期驗血糖', '糖尿病前期生活型態多病共存', 'CGM控糖三大關鍵'],
    slugs: [...from('metabolic-glucose'), '瘦瘦針眼中風NAION風險'], tool: { text: '算算看有沒有代謝症候群', href: '/代謝症候群計算/' } },
  { name: '血壓血脂', note: '三高用藥與心臟', card: true, title: '血壓、血脂與心臟：用藥、標準與警訊',
    intro: '給有高血壓、膽固醇偏高，或擔心心臟的人。包括吃藥時間、健保給付標準、新藥進展，還有容易被忽略的心臟警訊。',
    start: ['血壓藥早晚吃', '血脂健保給付門檻放寬', '心肌梗塞非典型症狀'],
    slugs: [...from('metabolic-cardio'), '熬夜追劇心肌梗塞風險'], tool: { text: '查我的膽固醇標準', href: '/膽固醇標準試算/' } },
  { name: '腎臟保健', note: '血尿與腎臟用藥', card: true, title: '腎臟保健：血尿、護腎用藥與腎結石',
    intro: '給尿液檢查有紅字，或有糖尿病、高血壓而擔心腎臟的人。',
    start: ['健檢尿液潛血血尿風險分級', '控糖保腎四大支柱', '血壓藥傷腎積極降壓'],
    slugs: from('kidney'), tool: { text: '腎功能紅字怎麼看', href: '/健檢紅字/#腎功能' } },
  { name: '肝臟保健', note: '脂肪肝與BC肝', card: true, title: '肝臟保健：脂肪肝、肝纖維化與 B、C 型肝炎',
    intro: '給肝指數有紅字、超音波發現脂肪肝，或想了解 B、C 型肝炎的人。',
    start: ['脂肪肝會變成肝癌嗎', 'FIB4指數評估肝纖維化', 'C型肝炎傳染與免費篩檢'],
    slugs: [...from('liver'), '排糖藥糖心腎脂肪肝保護'], tool: { text: '肝指數紅字怎麼看', href: '/健檢紅字/#肝指數' } },
  { name: '感冒流感', note: '疫苗與喉嚨照護', card: true, title: '感冒、流感與喉嚨痛：疫苗、用藥與居家照護',
    intro: '給家裡有人感冒、正在安排疫苗，或孩子喉嚨痛的家庭。先看警訊和用藥，再看疫苗與其他傳染病。',
    start: ['孩子喉嚨痛急診警訊', '感冒抗生素四不一要', '公費流感藥物擴大2026'],
    slugs: from('cold-sore-throat', 'flu-season') },
  { name: '公費補助', note: '疫苗篩檢與補助', card: true, title: '公費補助：疫苗、篩檢與健保給付',
    intro: '整理各年齡可以用到的公費疫苗、免費篩檢和健保給付。補助條件會調整，實際資格以主管機關公告為準。',
    start: ['HPV疫苗男生也要打', '窩溝封填與塗氟補助升級', '幽門桿菌篩檢補助與胃癌風險'],
    slugs: ['HPV疫苗男生也要打', '窩溝封填與塗氟補助升級', '兒童塗氟補助幾歲免費', '散瞳劑納健保0.05阿托品', '試管嬰兒補助3.0升級',
      'C型肝炎傳染與免費篩檢', '幽門桿菌篩檢補助與胃癌風險', '幽門桿菌檢測停藥時間', '大腸鏡切除息肉後多久追蹤', '帶狀皰疹疫苗桃園補助'],
    tool: { text: '查我符合哪些免費健檢和癌篩', href: '/公費健檢查詢/' } },
  { name: '飲食迷思', note: '吃這個真的好嗎', card: true, title: '飲食迷思：早餐、咖啡、蔬果與節慶食物',
    intro: '給想吃得健康，又常被各種說法搞混的人。從每天的早餐和咖啡，到中秋、過年的應景食物。',
    start: ['早餐營養三個問題', '咖啡色吐司假全麥看成分表', '211餐盤怎麼分'],
    slugs: ['早餐營養三個問題', '咖啡色吐司假全麥看成分表', '211餐盤怎麼分', '咖啡醇膽固醇沖泡方式', '綠拿鐵草酸腎結石', '茶包微粒失智與燙茶',
      '日本腸活料理減重迷思', '黃金果營養與黏液清潔', '中秋柚子藥物交互作用', '蛋黃酥吃多腸胃皮膚負擔', '長年菜芥菜營養抗凝血藥物'],
    tool: { text: '算 BMI 與腰高比', href: '/BMI計算/' } },
  { name: '感染防疫', note: '旅遊與食物傳染', card: false, title: '感染防疫：出國旅遊、蚊蟲叮咬與食物傳染',
    intro: '整理感冒流感以外的傳染病。出國前、到戶外活動，或擔心食物與家人互相傳染時，可以先看這裡。',
    start: ['美國麻疹暴增出國前確認', '恙蟲病花東金門出遊注意', '幽門桿菌家庭同步除菌'],
    slugs: ['美國麻疹暴增出國前確認', '恙蟲病花東金門出遊注意', '幽門桿菌家庭同步除菌', '伊波拉邦迪布焦病毒株', '本土傷寒首例慢性帶菌', '萊姆病牛眼疹', '沙門氏菌感染性動脈瘤'] },
  { name: '皮膚保養', note: '痘痘紅疹與藥膏', card: false, title: '皮膚保養：痘痘、紅疹、防曬與藥膏使用',
    intro: '給長痘痘、皮膚突然起紅疹，或想知道手邊藥膏能不能擦的人。',
    start: ['美康藥膏成分風險', '隱翅蟲皮膚炎碰到怎麼辦', '洗澡順序跟背後長痘痘有關嗎'],
    slugs: ['美康藥膏成分風險', '隱翅蟲皮膚炎碰到怎麼辦', '洗澡順序跟背後長痘痘有關嗎', '思媚藥膏壬二酸正確用法', '毛毛蟲皮膚炎', '皮膚光老化單側UVA', '手汗症Oxybutynin老藥新用'] },
  { name: '婦女健康', note: '經痛與更年期', card: false, title: '婦女健康：經痛、缺鐵與更年期',
    intro: '給有經痛、擔心缺鐵，或正在經歷更年期的人。',
    start: ['更年期疼痛日常保養', '補鐵軟糖經痛缺鐵', '維生素D經痛'],
    slugs: ['更年期疼痛日常保養', '補鐵軟糖經痛缺鐵', '維生素D經痛'] },
  { name: '日常保健', note: '活動用藥與長輩', card: false, title: '日常保健：活動、用藥與家人照顧',
    intro: '從走路、久坐和膝蓋保養，到常見藥品、孩子用 3C 與長輩聽力。',
    start: ['走路步速降低死亡風險', '退化性關節炎護膝運動', '聽力退化失智推手'],
    slugs: ['走路步速降低死亡風險', '退化性關節炎護膝運動', '聽力退化失智推手', '三手菸陽台抽菸有毒殘留', '久坐11小時死亡風險', '便祕藥IBAT抑制劑跟番瀉葉比較', '兒童3C使用5C原則', '帶狀疱疹疫苗失智症風險', '日本B群B6藥品劑量', '暈車藥服用時間與預防方法', '骨鬆針拔牙時機'] },
];

for (const g of GUIDES) for (const s of g.start) if (!g.slugs.includes(s)) throw new Error(`主題指南「${g.name}」：start 的「${s}」不在 slugs 裡`);
