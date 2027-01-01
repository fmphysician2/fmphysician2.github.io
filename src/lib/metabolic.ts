// 代謝症候群判定：五項符合三項以上。標準與膽固醇標準試算（lipid.ts）採用的同一份規定表一致，
// 修改數字時兩邊要一起改。
export interface MetInput {
  sex?: 'm' | 'f';
  waist?: number; sbp?: number; dbp?: number; glucose?: number; tg?: number; hdl?: number;
  bpMed?: boolean; glucoseMed?: boolean; tgMed?: boolean;
}
export interface MetItem { name: string; value: string; limit: string; hit?: boolean } // hit 為 undefined 代表資料不足

export function metabolic(i: MetInput) {
  const w = i.sex === 'm' ? 90 : 80, h = i.sex === 'm' ? 40 : 50;
  const bpHigh = (i.sbp !== undefined && i.sbp >= 130) || (i.dbp !== undefined && i.dbp >= 85);
  const bpFull = i.sbp !== undefined && i.dbp !== undefined;
  const over = (v: number | undefined, limit: number, med?: boolean) => med || (v === undefined ? undefined : v >= limit);
  const show = (v: number | undefined, med?: boolean) => (v !== undefined ? String(v) : med ? '用藥中' : '未填');
  const items: MetItem[] = [
    { name: '腰圍', value: show(i.waist), limit: i.sex ? `${w} 公分以上` : '要先選性別', hit: i.sex && over(i.waist, w) },
    { name: '血壓', value: i.sbp !== undefined || i.dbp !== undefined ? `${i.sbp ?? '–'}/${i.dbp ?? '–'}` : show(undefined, i.bpMed),
      limit: '收縮壓 130 以上，或舒張壓 85 以上', hit: i.bpMed || bpHigh || (bpFull ? false : undefined) },
    { name: '空腹血糖', value: show(i.glucose, i.glucoseMed), limit: '100 以上', hit: over(i.glucose, 100, i.glucoseMed) },
    { name: '三酸甘油酯', value: show(i.tg, i.tgMed), limit: '150 以上', hit: over(i.tg, 150, i.tgMed) },
    { name: 'HDL-C', value: show(i.hdl), limit: i.sex ? `低於 ${h}` : '要先選性別', hit: i.sex && i.hdl !== undefined ? i.hdl < h : undefined },
  ];
  const hits = items.filter((x) => x.hit === true).length;
  const ok = items.filter((x) => x.hit === false).length;
  // 已有三項符合就成立；已有三項正常就不可能成立；其餘情況資料不足，不下結論
  const result = hits >= 3 ? 'yes' : ok >= 3 ? 'no' : 'unknown';
  return { items, hits, result } as const;
}
