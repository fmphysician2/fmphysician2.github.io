// 血脂標準試算的判斷規則。
// 來源：健保署《藥品給付規定》115.12.23 更新，2.6.1 降膽固醇藥物給付規定表一（115/9/1）
// 與降三酸甘油酯藥物給付規定表。規定修訂時只改這個檔案，頁面表格與試算會一起更新。

export const RULE_VERSION = '2026年12月23日';

export type LevelId = 'extreme' | 'veryHigh' | 'high' | 'mid' | 'low' | 'none';
export interface Level { id: LevelId; name: string; who: string; ldl: number; nonHdl: number | null }

export const LEVELS: Level[] = [
  { id: 'extreme', name: '極高風險', who: '冠狀動脈疾病合併下列任一項：一年內心肌梗塞、心肌梗塞兩次以上、多支血管阻塞、急性冠心症加糖尿病、周邊動脈疾病或頸動脈狹窄；或周邊動脈疾病合併頸動脈狹窄', ldl: 55, nonHdl: 85 },
  { id: 'veryHigh', name: '非常高風險', who: '曾有急性冠心症、心導管介入或繞道手術、動脈硬化相關的缺血性中風、周邊動脈疾病，或影像檢查血管狹窄 50% 以上', ldl: 70, nonHdl: 100 },
  { id: 'high', name: '高風險', who: '糖尿病、慢性腎臟病、LDL-C 190 mg/dL 以上，或冠狀動脈鈣化分數 400 以上', ldl: 100, nonHdl: 130 },
  { id: 'mid', name: '中風險', who: '心血管風險因子 2 項以上', ldl: 115, nonHdl: 145 },
  { id: 'low', name: '低風險', who: '心血管風險因子 1 項', ldl: 130, nonHdl: 160 },
  { id: 'none', name: '0 項風險因子', who: '沒有任何一項心血管風險因子', ldl: 160, nonHdl: null },
];
export const TG_TARGET = 200;
export const TG_VERY_HIGH = 500;

export interface LipidInput {
  sex: 'm' | 'f'; age: number;
  ldl?: number; hdl?: number; tg?: number;
  // 疾病史
  mi1y?: boolean; mi2?: boolean; multi?: boolean; acs?: boolean; revasc?: boolean; cad50?: boolean;
  stroke?: boolean; carotid?: boolean; pad?: boolean;
  dm?: boolean; ckd?: boolean; cac?: boolean;
  // 風險因子
  htn?: boolean; family?: boolean; smoke?: boolean;
  // 代謝症候群的其他項目
  waist?: boolean; bp?: boolean; glucose?: boolean; tgMed?: boolean;
}

export function assess(i: LipidInput) {
  const cad = !!(i.mi1y || i.mi2 || i.multi || i.acs || i.revasc || i.cad50);
  const acs = !!(i.acs || i.mi1y || i.mi2); // 心肌梗塞屬於急性冠心症
  const cvd = !!(cad || i.stroke || i.carotid || i.pad);

  const lowHdl = i.hdl !== undefined && i.hdl < (i.sex === 'm' ? 40 : 50);
  const metItems = [
    i.waist && '腹部肥胖',
    (i.bp || i.htn) && '血壓偏高',
    i.glucose && '空腹血糖偏高',
    ((i.tg !== undefined && i.tg >= 150) || i.tgMed) && '三酸甘油酯偏高',
    lowHdl && 'HDL-C 偏低',
  ].filter(Boolean) as string[];
  const factors = [
    i.htn && '高血壓',
    i.age >= (i.sex === 'm' ? 45 : 55) && (i.sex === 'm' ? '男性 45 歲以上' : '女性 55 歲以上'),
    i.family && '早發性冠心病家族史',
    lowHdl && 'HDL-C 偏低',
    i.smoke && '抽菸',
    metItems.length >= 3 && `代謝症候群（${metItems.join('、')}）`,
  ].filter(Boolean) as string[];

  let id: LevelId;
  if (i.mi1y || i.mi2 || i.multi || (acs && i.dm) || (cad && (i.pad || i.carotid)) || (i.pad && i.carotid)) id = 'extreme';
  else if (cvd) id = 'veryHigh';
  else if (i.dm || i.ckd || i.cac || (i.ldl !== undefined && i.ldl >= 190)) id = 'high';
  else id = factors.length >= 2 ? 'mid' : factors.length === 1 ? 'low' : 'none';

  return {
    level: LEVELS.find((l) => l.id === id)!, factors, metItems, cvd,
    // 沒有心血管疾病與糖尿病、TG 達 500 時，規定表另列 <500 的標準
    tgExtra: !cvd && !i.dm && i.tg !== undefined && i.tg >= TG_VERY_HIGH,
  };
}
