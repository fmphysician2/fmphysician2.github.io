// BMI、腰圍、腰高比的目標建議。標準都是「小於」，剛好等於就算超標，所以目標不能直接捨去小數。
export interface BodyInput { h?: number; w?: number; c?: number; sex?: 'm' | 'f' }

const EPS = 1e-9;
/** BMI 小於 24 的最大整數公斤（150 公分是 53，不是 54：54 公斤的 BMI 剛好 24） */
export const maxWeight = (h: number) => Math.ceil(24 * (h / 100) ** 2 - EPS) - 1;
/** BMI 達 18.5 的最小整數公斤 */
export const minWeight = (h: number) => Math.ceil(18.5 * (h / 100) ** 2 - EPS);

/** 四捨五入到 d 位；進位後若會跨過標準線就改成捨去，數字才不會和判定矛盾（0.497 顯示 0.49，不顯示 0.50） */
export function showNum(v: number, d: number, lines: number[]) {
  const k = 10 ** d, r = Math.round(v * k + EPS) / k;
  return (lines.some((x) => v < x - EPS && r >= x - EPS) ? Math.floor(v * k + EPS) / k : r).toFixed(d);
}
export const waistLimit = (sex?: 'm' | 'f') => (sex ? (sex === 'm' ? 90 : 80) : undefined);

/** 肥胖或腰圍超標時，接到代謝症候群計算。同一頁就有時（健檢紅字），由 BodyCalc 改成捲到那一段 */
export function metabolicHint({ h, w, c, sex }: BodyInput): string {
  const link = '手邊有健檢報告，可以接著算<a href="/代謝症候群計算/">有沒有代謝症候群 →</a>';
  if (h && w && w / (h / 100) ** 2 >= 27) return `BMI 已達肥胖標準，也要留意血壓、血糖和血脂。${link}`;
  const limit = waistLimit(sex);
  return limit && c && c >= limit ? `腰圍超標是代謝症候群的其中一項。${link}` : '';
}

export function bodyGoal({ h, w, c, sex }: BodyInput): string {
  const sexLimit = waistLimit(sex);
  // 腰圍同時要符合腰高比小於 0.5，以及男性小於 90、女性小於 80，取較嚴格的
  const limit = Math.min(h ? h / 2 : Infinity, sexLimit ?? Infinity);
  const waistHigh = c === undefined || limit === Infinity ? undefined
    : c >= limit ? true
    : !sex && c >= 80 ? undefined // 腰高比合格，但沒選性別，還不能說腰圍在標準內
    : false;
  const bmi = h && w ? w / (h / 100) ** 2 : undefined;
  if (bmi === undefined && waistHigh === undefined) return '';

  const why = h && h / 2 <= (sexLimit ?? Infinity) ? '身高的一半' : sex === 'm' ? '男性標準' : '女性標準';
  const waistTo = `小於 ${Math.floor(limit * 10 + EPS) / 10} 公分（${why}）`;
  const waistCut = () => `腰圍還要減約 ${Math.max(1, Math.ceil(c! - limit - EPS))} 公分，目標${waistTo}。`;
  const elder = '65 歲以上請先和醫師討論。';

  if (bmi !== undefined && bmi < 18.5) {
    return waistHigh ? '體重偏輕但腰圍偏高，請和醫師討論。'
      : `體重偏輕，${minWeight(h!)} 公斤以上才到標準範圍。最近沒有刻意減重卻變瘦，請就醫檢查。`;
  }
  if (bmi !== undefined && bmi >= 24) {
    const to = maxWeight(h!);
    // BMI 會高估肌肉多的人，腰圍正常時提醒搭配體脂率
    const muscle = waistHigh === false ? '若平時有重訓習慣，可再搭配體脂率評估。' : '';
    // 要減的量超過體重 10% 時，先給階段目標
    if ((w! - to) / w! > 0.1) {
      return `先減 5%，約 ${Math.round(w! * 0.05)} 公斤，一階段一階段來，再往 ${to} 公斤以下努力。${waistHigh ? `腰圍的目標是${waistTo}。` : ''}${muscle}${elder}`;
    }
    const weightCut = `體重還要減約 ${Math.max(1, Math.ceil(w! - to - EPS))} 公斤，目標 ${to} 公斤以下。`;
    return `${waistHigh === false ? '腰圍在標準內。' : ''}${weightCut}${waistHigh ? waistCut() : muscle}${elder}`;
  }
  if (waistHigh) return `${bmi !== undefined ? '體重在標準內。' : ''}${waistCut()}${elder}`;
  if (bmi !== undefined && waistHigh === false) return '體重和腰圍都在標準範圍，繼續維持。';
  return bmi !== undefined ? '體重在標準範圍，繼續維持。' : '腰圍在標準範圍，繼續維持。';
}
