// 公費健檢與癌篩的資格規則。規定修訂時只改這個檔案，查詢結果與頁面表格會一起更新。
// 來源：
// - 衛福部《醫事服務機構辦理預防保健服務注意事項》115.10.8 修正、116.1.1 生效（附表三之二、四之二、六之二、七之二、八之二、附件一）
// - 糞便潛血年齡條件：國健署同注意事項問答集（115.11.25 修正）
// - 口腔黏膜檢查：衛福部《醫事服務機構辦理口腔預防保健服務注意事項》
// 年齡一律用「就醫年－出生年」計算，不看生日，所以官方寫「74 歲」的項目實際上限是 75。
// 畫面上只寫官方年齡，避免讀者和宣傳單對不起來。
export const RULE_YEAR = 2027;
export const RULE_TEXT = '116 年 1 月 1 日';

export interface ScreeningInput {
  born: number; // 西元
  sex: 'm' | 'f';
  smoke?: boolean; heavy?: boolean; betel?: boolean; crc?: boolean; lung?: boolean; indigenous?: boolean; polio?: boolean;
}
export interface ScreeningItem { name: string; test: string; who: string; freq: string; notes: string[]; href: string; link: string }

const CHECK = '/健檢紅字/#健檢年齡', CANCER = '/健檢紅字/#癌篩年齡';
const LAST = '以年份計算，今年是最後一年符合，請先向院所確認。';
const NO_UTERUS = '已切除子宮的人，請先詢問醫師是否需要做。';

export function screening(i: ScreeningInput, year: number) {
  const age = year - i.born, f = i.sex === 'f';
  const items: ScreeningItem[] = [], maybe: string[] = [];
  const between = (a: number, b: number) => age >= a && age <= b;
  const last = () => (age === 75 ? [LAST] : []);
  const cancer = { href: CANCER, link: '看完整條件' };

  if (age >= 30) {
    const yearly = age >= 65 ? '65 歲以上' : i.indigenous && age >= 55 ? '55 歲以上原住民' : i.polio && age >= 35 ? '35 歲以上、罹患小兒麻痺者' : '';
    items.push({
      name: '成人健檢', test: '血壓、血糖、血脂、肝腎功能等',
      who: yearly || (age >= 40 ? '40–64 歲' : '30–39 歲'), freq: yearly ? '每年 1 次' : age >= 40 ? '每 3 年 1 次' : '每 5 年 1 次',
      notes: ['前一年已由糖尿病、初期腎病或糖腎共照計畫收案追蹤的人，不提供這一項。'], href: CHECK, link: '看檢查內容',
    });
    if (!yearly && between(55, 64)) maybe.push('原住民身分：成人健檢改為每年 1 次');
    if (!yearly && between(35, 64)) maybe.push('罹患小兒麻痺：成人健檢改為每年 1 次');
  }

  if (i.born <= 1986 && age <= 79) {
    items.push({ name: 'B、C 型肝炎', test: '抽血', who: '民國 75 年以前出生，至 79 歲', freq: '終身 1 次', notes: [], href: '/C型肝炎傳染與免費篩檢/', link: '看 C 型肝炎說明' });
  }

  if (f && age >= 25) {
    items.push({ name: '子宮頸癌', test: '子宮頸抹片', who: age >= 30 ? '30 歲以上女性' : '25–29 歲女性', freq: age >= 30 ? '每年 1 次' : '每 3 年 1 次', notes: [NO_UTERUS], ...cancer });
    for (const a of [35, 45, 65]) {
      if (age !== a && age !== a + 1) continue;
      items.push({
        name: '子宮頸癌', test: 'HPV 檢測', who: `${a} 歲女性`, freq: '當年 1 次',
        notes: age === a + 1 ? ['以年份計算，今年仍在補助範圍。去年已經做過的人，請先向院所確認。'] : [], ...cancer,
      });
    }
  }

  if (f && between(40, 75)) items.push({ name: '乳癌', test: '乳房 X 光攝影', who: '40–74 歲女性', freq: '每 2 年 1 次', notes: last(), ...cancer });

  if (between(45, 75)) {
    items.push({ name: '大腸癌', test: '糞便潛血檢查', who: '45–74 歲', freq: '每 2 年 1 次', notes: last(), ...cancer });
    items.push({ name: '胃癌', test: '幽門桿菌糞便抗原檢測', who: '45–74 歲', freq: '終身 1 次', notes: ['做過公費幽門桿菌檢測的人，不再提供。', ...last()], href: '/幽門桿菌篩檢補助與胃癌風險/', link: '看幽門桿菌說明' });
  } else if (between(40, 44)) {
    if (i.crc) items.push({ name: '大腸癌', test: '糞便潛血檢查', who: '40–44 歲，父母、子女或兄弟姊妹曾患大腸癌', freq: '每 2 年 1 次', notes: [], ...cancer });
    else maybe.push('家人得過大腸癌：糞便潛血檢查，每 2 年 1 次');
  }

  const fam = between(f ? 40 : 45, 75), heavy = between(50, 75);
  if ((fam && i.lung) || (heavy && i.heavy)) {
    items.push({
      name: '肺癌', test: '低劑量電腦斷層',
      who: fam && i.lung ? `${f ? '40–74 歲女性' : '45–74 歲男性'}，父母、子女或兄弟姊妹曾患肺癌` : '50–74 歲，吸菸史 20 包-年以上，仍在吸菸或戒菸未滿 15 年',
      freq: '每 2 年 1 次',
      notes: ['懷孕、得過肺癌，或 12 個月內做過胸部電腦斷層的人，不適用。', '有不明原因咳血，或一年內體重不明原因減輕超過 6 公斤，請直接就醫。', ...last()], ...cancer,
    });
  } else {
    if (fam) maybe.push('家人得過肺癌：低劑量電腦斷層，每 2 年 1 次');
    if (heavy) maybe.push('吸菸 20 包-年以上：低劑量電腦斷層，每 2 年 1 次');
  }

  // 「吸菸 20 包-年以上」可能是已戒菸的人，口腔癌規定的吸菸沒有註明含已戒，所以不用它判斷
  if (age >= 30) {
    if (i.smoke || i.betel) items.push({ name: '口腔癌', test: '口腔黏膜檢查', who: '30 歲以上，吸菸或嚼檳榔（含已戒檳榔）', freq: '每 2 年 1 次', notes: [], ...cancer });
    else maybe.push('吸菸或嚼檳榔（含已戒檳榔）：口腔黏膜檢查，每 2 年 1 次。已戒菸的人請向院所確認');
  } else if (age >= 18) {
    if (i.betel && i.indigenous) items.push({ name: '口腔癌', test: '口腔黏膜檢查', who: '18–29 歲原住民，嚼檳榔（含已戒）', freq: '每 2 年 1 次', notes: [], ...cancer });
    else maybe.push('原住民且嚼檳榔（含已戒）：口腔黏膜檢查，每 2 年 1 次');
  }
  return { age, items, maybe };
}

/** 輸入民國或西元都可以：3 位數以內當民國，4 位數當西元 */
export const toYear = (v: number) => (v > 0 && v < 1000 ? v + 1911 : v);

// 頁面上的總表，只寫官方年齡
export const TABLE: [string, string, string][] = [
  ['成人健檢', '30–39 歲', '每 5 年 1 次'],
  ['成人健檢', '40–64 歲', '每 3 年 1 次'],
  ['成人健檢', '65 歲以上、55 歲以上原住民、35 歲以上小兒麻痺者', '每年 1 次'],
  ['B、C 型肝炎抽血', '民國 75 年以前出生，至 79 歲', '終身 1 次'],
  ['子宮頸抹片', '25–29 歲女性', '每 3 年 1 次'],
  ['子宮頸抹片', '30 歲以上女性', '每年 1 次'],
  ['HPV 檢測', '35、45、65 歲女性', '當年 1 次'],
  ['乳房 X 光攝影', '40–74 歲女性', '每 2 年 1 次'],
  ['糞便潛血檢查（大腸癌）', '45–74 歲；40–44 歲且父母、子女或兄弟姊妹曾患大腸癌', '每 2 年 1 次'],
  ['幽門桿菌糞便抗原（胃癌）', '45–74 歲', '終身 1 次'],
  ['低劑量電腦斷層（肺癌）', '40–74 歲女性、45–74 歲男性，且父母、子女或兄弟姊妹曾患肺癌；50–74 歲，吸菸史 20 包-年以上，仍在吸菸或戒菸未滿 15 年', '每 2 年 1 次'],
  ['口腔黏膜檢查（口腔癌）', '30 歲以上，吸菸或嚼檳榔（含已戒檳榔）；18–29 歲原住民，嚼檳榔（含已戒）', '每 2 年 1 次'],
];
