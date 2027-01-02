// 媒體報導清單。新增報導時，在 MEDIA 最上方加一筆即可；媒體報導頁、首頁跑馬燈、篇數與醫師介紹頁都會自動更新。
// 第一次出現的媒體，要先在 OUTLETS 加一行，否則建置會失敗並提醒。
// post：對應的網站文章 slug（檔名，不含 .md）；沒有對應文章就留空字串。
// 只收錄確實引用余貴華或陳爰邑醫師的報導；客座醫師的文章、身分標示有誤的報導不收錄。
// 每次更新這份清單，都要一併檢查 README.md 的引用篇數（開頭總數「媒體引用 40 篇以上」、余貴華醫師那一行「媒體引用 10 篇以上」、陳爰邑醫師那一行「媒體引用 30 篇以上」這類寫法）與媒體名稱是否需要更新。

export type MediaItem = {
  date: string; // YYYY-MM-DD
  outlet: string;
  title: string; // 媒體原標題
  url: string;
  doctors: ('余貴華' | '陳爰邑')[];
  post: string;
};

const LTN = '自由時報 自由健康網';
const TVBS = 'TVBS';
const SETN = '三立新聞網';
const ETT = 'ETtoday 健康雲';

// 媒體名稱與網址；順序就是媒體報導頁的顯示順序，short 用在醫師介紹頁。
export const OUTLETS = [
  { key: LTN, short: '自由時報健康網', heading: '自由時報 自由健康網', pub: '自由時報', url: 'https://www.ltn.com.tw/' },
  { key: TVBS, short: 'TVBS', heading: 'TVBS', pub: 'TVBS', url: 'https://www.tvbs.com.tw/' },
  { key: SETN, short: '三立新聞網', heading: '三立新聞網 SETN', pub: '三立新聞網', url: 'https://www.setn.com/' },
  { key: ETT, short: 'ETtoday', heading: 'ETtoday 健康雲', pub: 'ETtoday 新聞雲', url: 'https://www.ettoday.net/' },
];

export const MEDIA: MediaItem[] = [
  { date: '2026-12-08', outlet: TVBS, title: '吃補鐵軟糖能治經痛？有效靠這2招！補鐵隨餐喝「2飲料」最雷', url: 'https://health.tvbs.com.tw/regimen/368002', doctors: ['陳爰邑'], post: '補鐵軟糖經痛缺鐵' },
  { date: '2026-10-05', outlet: TVBS, title: '她喝「日本神湯」瘦8公斤！醫揭腸活3大關鍵，這類人喝多恐傷身', url: 'https://health.tvbs.com.tw/nutrition/366467', doctors: ['陳爰邑'], post: '日本腸活料理減重迷思' },
  { date: '2026-02-24', outlet: TVBS, title: '超多人衝急診！諾羅病毒中鏢4症狀　「酒精殺不死」改用1物', url: 'https://news.tvbs.com.tw/health/3134851', doctors: ['余貴華'], post: '諾羅病毒酒精無效' },
  { date: '2026-09-13', outlet: ETT, title: 'HPV病毒「男女都可能感染」！醫建議接種疫苗：可預防癌症', url: 'https://health.ettoday.net/news/3236477', doctors: ['陳爰邑'], post: 'HPV疫苗男生也要打' },
  { date: '2026-07-29', outlet: ETT, title: '先洗頭還是身體？　醫揭「背痘狂冒」真相', url: 'https://health.ettoday.net/news/3209752', doctors: ['陳爰邑'], post: '洗澡順序跟背後長痘痘有關嗎' },
  { date: '2026-02-24', outlet: ETT, title: '連假放完腸胃考驗來了！「諾羅病毒中鏢」4症狀　醫：酒精無效', url: 'https://health.ettoday.net/news/3122092', doctors: ['余貴華'], post: '諾羅病毒酒精無效' },
  { date: '2026-02-10', outlet: ETT, title: '「1萬用神藥」爆紅！網猛擦私密處、痘痘　醫搖頭：皮膚會變薄', url: 'https://health.ettoday.net/news/3114409', doctors: ['陳爰邑'], post: '美康藥膏成分風險' },
  { date: '2026-07-29', outlet: SETN, title: '背痘狂冒！更衣、剪髮都沒用　家醫科醫師揭1意想不到元凶', url: 'https://www.setn.com/news/1880699', doctors: ['陳爰邑'], post: '洗澡順序跟背後長痘痘有關嗎' },
  { date: '2026-07-24', outlet: SETN, title: '心臟出事前毫無預警？醫師揭4非典型症狀：斑塊一破15分鐘心肌壞死', url: 'https://www.setn.com/news/1877967', doctors: ['余貴華', '陳爰邑'], post: '心肌梗塞非典型症狀' },
  { date: '2026-07-09', outlet: SETN, title: '巴威颱風進逼囤食材怕壞？醫師曝「保存全攻略」：顧好全家人胃', url: 'https://www.setn.com/news/1869798', doctors: ['陳爰邑'], post: '' },
  { date: '2026-06-25', outlet: SETN, title: '吃生蠔險丟命！50歲男敗血性休克　醫示警「4類人」別生食', url: 'https://www.setn.com/news/1862392', doctors: ['陳爰邑'], post: '' },
  { date: '2026-02-11', outlet: SETN, title: '私密處、痘痘救星？爆紅「萬用神藥」網狂擦　醫師搖頭曝下場', url: 'https://www.setn.com/news/1793745', doctors: ['陳爰邑'], post: '美康藥膏成分風險' },
  { date: '2026-12-06', outlet: LTN, title: '健康網》喉嚨痛別只靠鹽水漱口！ 醫教4招緩解不適', url: 'https://health.ltn.com.tw/article/breakingnews/5664530', doctors: ['陳爰邑'], post: '喉嚨痛鹽水漱口有效嗎' },
  { date: '2026-11-25', outlet: LTN, title: '健康網》喝綠拿鐵「排毒」釀腎結石？醫3建議：天天換菜', url: 'https://health.ltn.com.tw/article/breakingnews/5651936', doctors: ['陳爰邑'], post: '綠拿鐵草酸腎結石' },
  { date: '2026-11-23', outlet: LTN, title: '健康網》抗生素別當萬靈丹！ 醫警：感冒亂吃「這些器官」恐遭殃', url: 'https://health.ltn.com.tw/article/breakingnews/5650620', doctors: ['陳爰邑'], post: '感冒抗生素四不一要' },
  { date: '2026-11-19', outlet: LTN, title: '健康網》喝茶恐吞入塑膠微粒傷大腦！ 醫揭喝茶反而要提防它', url: 'https://health.ltn.com.tw/article/breakingnews/5645035', doctors: ['陳爰邑'], post: '茶包微粒失智與燙茶' },
  { date: '2026-11-18', outlet: LTN, title: '健康網》走路不必硬拚1萬步！ 研究揭不到5千步快走也有益', url: 'https://health.ltn.com.tw/article/breakingnews/5643930', doctors: ['陳爰邑'], post: '走路步速降低死亡風險' },
  { date: '2026-11-11', outlet: LTN, title: '健康網》流感季 孩子喉嚨痛？醫：謹記4危險警訊', url: 'https://health.ltn.com.tw/article/breakingnews/5636136', doctors: ['陳爰邑'], post: '孩子喉嚨痛急診警訊' },
  { date: '2026-11-06', outlet: LTN, title: '健康網》早餐吃飽不代表營養足夠！ 醫教黃金搭法', url: 'https://health.ltn.com.tw/article/breakingnews/5630255', doctors: ['陳爰邑'], post: '早餐營養三個問題' },
  { date: '2026-11-03', outlet: LTN, title: '健康網》哈佛研究：護膝不是久坐不動 醫推4招找回保護力', url: 'https://health.ltn.com.tw/article/breakingnews/5626901', doctors: ['陳爰邑'], post: '退化性關節炎護膝運動' },
  { date: '2026-10-31', outlet: LTN, title: '健康網》看懂糖化血色素 降低糖尿病風險', url: 'https://health.ltn.com.tw/article/breakingnews/5624324', doctors: ['余貴華'], post: '糖尿病前期生活型態多病共存' },
  { date: '2026-10-15', outlet: LTN, title: '健康網》傷寒恐釀小腸穿孔！醫談預防3招', url: 'https://health.ltn.com.tw/article/breakingnews/5607061', doctors: ['陳爰邑'], post: '本土傷寒首例慢性帶菌' },
  { date: '2026-10-02', outlet: LTN, title: '健康網》腹瀉群聚多諾羅 醫：4大警訊速就醫', url: 'https://health.ltn.com.tw/article/breakingnews/5593249', doctors: ['陳爰邑'], post: '新型諾羅病毒GII17' },
  { date: '2026-09-27', outlet: LTN, title: '健康網》吃柚子前要注意 醫：正在吃降血壓藥物要當心', url: 'https://health.ltn.com.tw/article/breakingnews/5587068', doctors: ['陳爰邑'], post: '中秋柚子藥物交互作用' },
  { date: '2026-09-26', outlet: LTN, title: '健康網》「聽不到」是失智推手 醫：聽損恐釀失智、跌倒、憂鬱', url: 'https://health.ltn.com.tw/article/breakingnews/5582552', doctors: ['陳爰邑'], post: '聽力退化失智推手' },
  { date: '2026-09-24', outlet: LTN, title: '健康網》別一口氣吃6顆蛋黃酥！醫建議留意腸胃與心血管', url: 'https://health.ltn.com.tw/article/breakingnews/5583920', doctors: ['陳爰邑'], post: '蛋黃酥吃多腸胃皮膚負擔' },
  { date: '2026-09-12', outlet: LTN, title: '健康網》男生也該打HPV 醫：能防癌的疫苗', url: 'https://health.ltn.com.tw/article/breakingnews/5571453', doctors: ['陳爰邑'], post: 'HPV疫苗男生也要打' },
  { date: '2026-08-21', outlet: LTN, title: '健康網》咖啡釀壞膽固醇增加 免驚！醫：這樣煮更好', url: 'https://health.ltn.com.tw/article/breakingnews/5545406', doctors: ['陳爰邑'], post: '咖啡醇膽固醇沖泡方式' },
  { date: '2026-07-26', outlet: LTN, title: '健康網》醫談進食控糖關鍵：這樣吃主導血糖', url: 'https://health.ltn.com.tw/article/breakingnews/5517428', doctors: ['余貴華'], post: 'CGM控糖三大關鍵' },
  { date: '2026-07-24', outlet: LTN, title: '健康網》心梗未必胸口痛 醫揭下巴、牙齦痛麻4大隱形警訊', url: 'https://health.ltn.com.tw/article/breakingnews/5490120', doctors: ['余貴華', '陳爰邑'], post: '心肌梗塞非典型症狀' },
  { date: '2026-07-21', outlet: LTN, title: '健康網》疾管署預估新冠8月達高峰 醫：新變異株更會傳染', url: 'https://health.ltn.com.tw/article/breakingnews/5512715', doctors: ['陳爰邑'], post: '' },
  { date: '2026-07-17', outlet: LTN, title: '健康網》腸病毒疫情升溫 醫：大人恐「家戶傳染」給兒童', url: 'https://health.ltn.com.tw/article/breakingnews/5507670', doctors: ['陳爰邑'], post: '腸病毒會被大人帶回家嗎' },
  { date: '2026-06-30', outlet: LTN, title: '健康網》雨後要當心！醫談：4傳染病、防護指南', url: 'https://health.ltn.com.tw/article/breakingnews/5488760', doctors: ['陳爰邑'], post: '' },
  { date: '2026-06-19', outlet: LTN, title: '健康網》有三高怕吃「三高粽」 醫5招享受美味粽子', url: 'https://health.ltn.com.tw/article/breakingnews/5476600', doctors: ['陳爰邑'], post: '' },
  { date: '2026-05-23', outlet: LTN, title: '健康網》2月女嬰染百日咳 醫建議接種「金孫疫苗」', url: 'https://health.ltn.com.tw/article/breakingnews/5446934', doctors: ['陳爰邑'], post: '' },
  { date: '2026-05-17', outlet: LTN, title: '健康網》Apple Watch「高血壓通知」上線 醫：沒示警不代表正常', url: 'https://health.ltn.com.tw/article/breakingnews/5439070', doctors: ['余貴華'], post: 'AppleWatch高血壓通知準確嗎' },
  { date: '2026-04-18', outlet: LTN, title: '健康網》諾羅病毒、沙門氏菌大不同 醫談檢查法', url: 'https://health.ltn.com.tw/article/breakingnews/5407856', doctors: ['陳爰邑'], post: '' },
  { date: '2026-04-02', outlet: LTN, title: '健檢好好看》看ApoB 識別可能被低估之心血管風險', url: 'https://health.ltn.com.tw/article/breakingnews/5390351', doctors: ['余貴華'], post: 'ApoB載脂蛋白心血管風險評估' },
  { date: '2026-04-01', outlet: LTN, title: '健康網》「仙桃」是超級食物！醫提醒腎臟病患小心', url: 'https://health.ltn.com.tw/article/breakingnews/5389801', doctors: ['陳爰邑'], post: '' },
  { date: '2026-03-31', outlet: LTN, title: '健康網》皮蛇疫苗不只防神經痛！ 研究：失智風險大降逾5成', url: 'https://health.ltn.com.tw/article/breakingnews/5388881', doctors: ['余貴華'], post: '帶狀疱疹疫苗失智症風險' },
  { date: '2026-03-27', outlet: LTN, title: '健康網》清明掃墓預防蜱蟲 醫師提野外活動3要', url: 'https://health.ltn.com.tw/article/breakingnews/5383966', doctors: ['陳爰邑'], post: '' },
  { date: '2026-02-27', outlet: LTN, title: '健康網》嚴防諾羅病毒 醫：若感染了別吃這些食物', url: 'https://health.ltn.com.tw/article/breakingnews/5352775', doctors: ['余貴華'], post: '諾羅病毒酒精無效' },
  { date: '2026-02-27', outlet: LTN, title: '健康網》上吐下瀉別亂餓肚子 腸胃炎期間最NG飲食清單曝光', url: 'https://health.ltn.com.tw/article/breakingnews/5351284', doctors: ['余貴華'], post: '諾羅病毒酒精無效' },
  { date: '2026-01-11', outlet: LTN, title: '健康網》毋通！1顆釋迦280大卡卻連嗑4顆 醫授不爆卡吃法', url: 'https://health.ltn.com.tw/article/breakingnews/5301107', doctors: ['陳爰邑'], post: '' },
  { date: '2025-11-20', outlet: LTN, title: '健康網》想打日版流感疫苗？醫：在台打就好！這時間接種才有防護力', url: 'https://health.ltn.com.tw/article/breakingnews/5252262', doctors: ['余貴華', '陳爰邑'], post: '' },
];

// 受邀節目（Podcast）。和新聞引用分開算。新增時在 PODCASTS 最上方加一筆，
// 關於我們、媒體報導頁最下方、首頁跑馬燈（最新 4 集）都會自動更新。
// title 照節目原標題；date 用台灣時間；兩個平台沒有的那個留空字串。
export type Podcast = {
  date: string; show: string; minutes: number; title: string;
  doctors: ('余貴華' | '陳爰邑')[]; apple: string; spotify: string;
};
export const PODCASTS: Podcast[] = [
  { date: '2025-09-08', show: '美學診聊室', minutes: 22, title: 'EP.302｜睡不著就靠安眠藥？這些生活習慣，讓你一覺到天亮！ ft.家醫科陳爰邑醫師', doctors: ['陳爰邑'], apple: 'https://podcasts.apple.com/tw/podcast/id1618729242?i=1000725496457', spotify: 'https://open.spotify.com/episode/08asadrN78neLG8plOGq9I' },
  { date: '2025-09-01', show: '美學診聊室', minutes: 22, title: 'EP.301｜減重減過頭，也會導致骨質疏鬆？！ ft.家醫科陳爰邑醫師', doctors: ['陳爰邑'], apple: 'https://podcasts.apple.com/tw/podcast/id1618729242?i=1000724361686', spotify: 'https://open.spotify.com/episode/49ltN6QA1lMeVLLzG29jpb' },
  { date: '2025-07-19', show: '寶貝萱言', minutes: 40, title: '談兒童肥胖(家醫科醫師-陳爰邑 )', doctors: ['陳爰邑'], apple: 'https://podcasts.apple.com/tw/podcast/id1604183020?i=1000725115785', spotify: 'https://open.spotify.com/episode/32oIfm4deE4gn5hgJJ2exQ' },
  { date: '2025-04-12', show: '寶貝萱言', minutes: 38, title: '小手病菌大麻煩-腸病毒(家庭醫學科醫師-陳爰邑)', doctors: ['陳爰邑'], apple: 'https://podcasts.apple.com/tw/podcast/id1558025852?i=1000705244191', spotify: 'https://open.spotify.com/episode/2bVEIRKlZ1oEVLWpTrPiXA' },
];
export const podcastUrl = (p: Podcast) => p.apple || p.spotify;
// 短標題：拿掉集數和來賓名，跑馬燈用
export const podcastShort = (p: Podcast) => p.title.replace(/^EP\.\d+｜/, '').replace(/\s*(ft\.|[（(][^（()）]*醫師).*$/, '');
// 結構化資料；@id 各頁相同，搜尋引擎才知道是同一集
export const podcastSchema = (p: Podcast, doctorId: (name: string) => string) => ({
  '@type': 'PodcastEpisode', '@id': podcastUrl(p), name: p.title, url: podcastUrl(p),
  ...(p.apple && p.spotify ? { sameAs: p.spotify } : {}),
  datePublished: p.date, timeRequired: `PT${p.minutes}M`, inLanguage: 'zh-Hant-TW',
  partOfSeries: { '@type': 'PodcastSeries', name: p.show },
  contributor: p.doctors.map((d) => ({ '@id': doctorId(d) })),
});

// 某位醫師的報導與節目（新到舊）、「獲哪些媒體引用幾篇」的文字。個人頁與 llms.txt 共用。
const byDate = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);
export const mediaOf = (name: string) => MEDIA.filter((m) => (m.doctors as string[]).includes(name)).sort(byDate);
export const podcastsOf = (name: string) => PODCASTS.filter((p) => (p.doctors as string[]).includes(name)).sort(byDate);
export const citedText = (name: string) => {
  const list = mediaOf(name);
  const joined = OUTLETS.filter((o) => list.some((m) => m.outlet === o.key)).map((o) => o.short).join('、');
  return `衛教內容曾獲${joined}${/[A-Za-z]$/.test(joined) ? ' ' : ''}引用 ${list.length} 篇`; // 英文媒體名結尾時空一格
};
