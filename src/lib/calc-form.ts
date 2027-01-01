// 三個試算工具共用的讀值與防呆。數字超出合理範圍時不計算，並在欄位下方提示單位與範例。
// 提示文字來自欄位上的 data-tip，範圍來自 min、max。
// rules：min、max 不夠用的欄位，可另外傳入檢查函式。
export function calcForm(f: HTMLFormElement, rules: Record<string, (v: number) => boolean> = {}) {
  const el = (n: string) => f.elements.namedItem(n) as HTMLInputElement;
  const fields = [...f.querySelectorAll<HTMLInputElement>('input[type=number]')];
  const bad = (i: HTMLInputElement) => {
    if (i.validity.badInput) return true;
    if (i.value === '') return false;
    const v = parseFloat(i.value);
    return !(v >= +i.min && v <= +i.max) || (i.name in rules && !rules[i.name](v));
  };
  const num = (n: string) => (el(n).value === '' || bad(el(n)) ? undefined : parseFloat(el(n).value));
  // data-inch：公分欄位填到 20–49，多半是吋，直接換算給讀者看
  const tip = (i: HTMLInputElement) => {
    const v = parseFloat(i.value);
    return 'inch' in i.dataset && v >= 20 && v < +i.min ? `請輸入公分。如果是 ${v} 吋，約為 ${Math.round(v * 2.54)} 公分。` : i.dataset.tip ?? '請確認這個數字';
  };
  const mark = (i: HTMLInputElement, on: boolean) => {
    const id = `${f.id}-${i.name}-err`;
    let p = document.getElementById(id);
    if (on && !p) {
      p = document.createElement('span');
      p.id = id;
      p.className = 'calc-err';
      i.after(p);
      i.setAttribute('aria-invalid', 'true');
      i.setAttribute('aria-describedby', id);
    }
    if (on && p) p.textContent = tip(i);
    else if (!on && p) {
      p.remove();
      i.removeAttribute('aria-invalid');
      i.removeAttribute('aria-describedby');
    }
  };
  fields.forEach((i) => {
    // 離開欄位才提示，打字途中（例如 165 剛打到 1）不打擾；已經提示過的，改對就立刻消失
    i.addEventListener('blur', () => mark(i, bad(i)));
    i.addEventListener('input', () => { if (!bad(i) || i.hasAttribute('aria-invalid')) mark(i, bad(i)); });
  });
  f.addEventListener('reset', () => fields.forEach((i) => mark(i, false)));
  f.addEventListener('submit', (e) => e.preventDefault());
  const radio = (n: string) => ((f.elements.namedItem(n) as RadioNodeList).value || undefined) as 'm' | 'f' | undefined;
  const touched = () => fields.some((i) => i.value !== '' || i.validity.badInput) || !!f.querySelector('input:checked');
  return { el, num, radio, touched };
}
export const need = (list: (string | false | undefined)[], tail = '') => {
  const l = list.filter(Boolean);
  return l.length ? `<p class="calc-need">還缺：${l.join('、')}${tail}</p>` : '';
};
