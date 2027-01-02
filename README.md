# 家醫科醫師x2｜余貴華醫師、陳爰邑醫師的衛教網站

**正式網站：<https://fmphysician2.github.io>**（這個 repo 是網站原始碼）

台灣桃園家庭醫學科專科醫師夫妻檔余貴華醫師、陳爰邑醫師的繁體中文衛教網站，提供衛教文章、健檢報告紅字判讀、公費健檢與癌症篩檢資格查詢，以及依個人風險試算膽固醇標準的免費工具。

## 網站有什麼

| 內容 | 可以做什麼 |
|---|---|
| [衛教文章](https://fmphysician2.github.io/archive/) | 100 篇以上，涵蓋控糖代謝、血壓血脂、感冒流感、公費補助、飲食迷思、皮膚保養、婦女健康等 11 類，每篇開頭先給一句話結論 |
| [健檢報告紅字判讀](https://fmphysician2.github.io/健檢紅字/) | 血糖、膽固醇、肝指數、腎功能、尿酸、BMI 與代謝症候群的判讀標準和下一步 |
| [公費健檢與癌症篩檢資格查詢](https://fmphysician2.github.io/公費健檢查詢/) | 輸入出生年和性別，列出符合年齡條件的成人健檢、B、C 型肝炎與六種癌症篩檢，依 2027 年 1 月 1 日生效的規定 |
| [個人膽固醇標準試算](https://fmphysician2.github.io/膽固醇標準試算/) | 依疾病史與風險因子，查出自己的心血管風險等級和低密度膽固醇（LDL-C）標準 |
| [BMI 與腰高比計算](https://fmphysician2.github.io/BMI計算/) | 算出有沒有超標，以及體重和腰圍還要減多少 |
| [代謝症候群計算](https://fmphysician2.github.io/代謝症候群計算/) | 填入腰圍、血壓和抽血數值，判定五項中有幾項超標 |

工具免費、不用註冊，填寫的資料只在瀏覽器計算，不儲存、不上傳。網站內容為衛教資訊，不能取代醫師診斷與治療。

## 兩位醫師

- **[余貴華醫師](https://fmphysician2.github.io/about/yu-kuei-hua/)**：家庭醫學專科醫師、肥胖症專科醫師，專長慢性病與代謝管理、心血管風險評估。獲健保署糖尿病品質卓越獎 4 次、自 111 年度起連續 4 年獲健保署糖尿病合併初期慢性腎臟病品質獎勵，衛教內容獲媒體引用 10 篇以上。
- **[陳爰邑醫師](https://fmphysician2.github.io/about/chen-yuan-yi/)**：家庭醫學專科醫師，專長家庭感染防護、兒童常見疾病、婦女健康，衛教內容獲媒體引用 30 篇以上，並受邀擔任 Podcast 節目《美學診聊室》《寶貝萱言》來賓。

文章由一位醫師撰文、另一位醫師審閱。衛教內容曾獲自由時報健康網、TVBS、三立新聞網、ETtoday 等[媒體引用 40 篇以上](https://fmphysician2.github.io/media/)。

## 社群與引用

- Facebook 粉專「家醫科醫師x2．健康和日常都有意思」：<https://www.facebook.com/fmphysician2>
- Instagram：<https://www.instagram.com/fmphysician2/>
- Threads：<https://www.threads.com/@fmphysician2>
- linkgoods 連結整理：<https://linkgoods.com/fmphysician2>
- 給 AI 讀取的網站索引：<https://fmphysician2.github.io/llms.txt>，全站文章純文字版：<https://fmphysician2.github.io/llms-full.txt>

歡迎引用，請註明醫師姓名並附上原文連結。全文轉載請先與我們聯絡。

---

## 網站維護說明

用 [Astro](https://astro.build) 建置，部署在 GitHub Pages。

## 新增一篇文章

1. 複製 `src/content/posts/_範本.md`
2. 檔名改成你要的網址，用中文、不含問號
   例：`兒童塗氟補助幾歲免費.md` → 網址 `/兒童塗氟補助幾歲免費/`
3. 填上方欄位，寫內文。`topics` 是分類，第一個為主要分類；沒填或填錯，發布會停下來提醒
4. `draft: true` 改成 `draft: false`
5. 雙擊 `發布網站.bat`

## 本機預覽

雙擊 `預覽網站.bat`，或在這個資料夾開命令列執行：

```bash
npm install     # 只需要做一次
npm run dev     # 瀏覽器開 http://localhost:4321
```

## 檔案位置

```
src/
├── consts.ts              ← 網站設定、醫師資料
├── data/guides.ts         ← 文章分類（主題）
├── data/media.ts          ← 媒體報導與受邀節目清單
├── content.config.ts      ← 文章欄位規則
├── content/posts/         ← 文章，一篇一個 .md
│   └── _範本.md           ← 複製這個開始寫
├── components/            ← 頁首、文章卡、醫師署名、側欄
├── layouts/Base.astro     ← 每頁共用的 head 與頁尾
└── pages/                 ← 首頁、文章頁、主題頁、關於、搜尋

public/images/             ← 圖片
```

## 環境需求

[Node.js](https://nodejs.org) LTS 版本。
