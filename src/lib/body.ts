// BMI、腰圍、腰高比的目標建議。標準都是「小於」，剛好等於就算超標，所以目標不能直接捨去小數。
export interface BodyInput { h?: number; w?: number; c?: number; sex?: 'm' | 'f' }

const EPS = 1e-9;
/** BMI 小於 24 的最大整數公斤（150 公分是 53，不是 54：54 公斤的 BMI 剛好 24） */
export const maxWeight = (h: number) => Math.ceil(24 * (h / 100) ** 2 - EPS) - 1;
/** BMI 達 18.5 的最小整數公斤 */
export const minWeight = (h: number) => Math.ceil(18.5 * (h / 100) ** 2 - EPS);

export function bodyGoal({ h, w, c, sex }: BodyInput): string {
  const sexLimit = sex ? (sex === 'm' ? 90 : 80) : undefined;
  // 腰圍同時要符合腰高比小於 0.5，以及男性小於 90、女性小於 80，取較嚴格的
  const limit = Math.min(h ? h / 2 : Infinity, sexLimit ?? Infinity);
  const waistHigh = c === undefined || limit === Infinity ? undefined
    : c >= limit ? true
    : !sex && c >= 80 ? undefined // 腰高比合格，但沒選性別，還不能說腰圍在標準內
    : false;
  const bmi = h && w ? w / (h / 100) ** 2 : undefined;
  if (bmi === undefined && waistHigh === undefined) return '';

  const waistTo = `小於 ${Math.floor(limit + EPS)} 公分`;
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
    if (waistHigh) return `體重降到 ${to} 公斤以下、腰圍${waistTo}，就回到標準範圍。${elder}`;
    return `${waistHigh === false ? '腰圍在標準內。' : ''}體重降到 ${to} 公斤以下，BMI 就回到標準範圍。${muscle}${elder}`;
  }
  if (waistHigh) return `${bmi !== undefined ? '體重在標準內，但腰圍偏高。' : ''}先把腰圍減到${waistTo}。${elder}`;
  if (bmi !== undefined && waistHigh === false) return '體重和腰圍都在標準範圍，繼續維持。';
  return bmi !== undefined ? '體重在標準範圍，繼續維持。' : '腰圍在標準範圍，繼續維持。';
}
