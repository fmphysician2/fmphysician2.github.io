# 家醫科醫師x2｜余貴華醫師、陳爰邑醫師的衛教網站

> 這個 repo 是網站原始碼。衛教文章請到正式網站閱讀：
> **<https://fmphysician2.github.io>**

余貴華醫師、陳爰邑醫師是台灣桃園的家庭醫學科專科醫師夫妻檔，撰寫慢性病與代謝管理、預防篩檢、全家防疫、用藥與保健等衛教文章，共 100 篇以上；衛教內容曾獲自由時報健康網、TVBS、三立新聞網、ETtoday 等媒體引用 40 篇以上。

臉書粉專「家醫科醫師x2．健康和日常都有意思」與以下社群由兩位醫師經營：

- Facebook：<https://www.facebook.com/fmphysician2>
- Instagram：<https://www.instagram.com/fmphysician2/>
- Threads：<https://www.threads.com/@fmphysician2>
- linkgoods 連結整理：<https://linkgoods.com/fmphysician2>

- 余貴華醫師：家庭醫學專科醫師、肥胖症專科醫師，自 110 年度起獲健保署糖尿病品質卓越獎 4 次、連續 4 年獲健保署糖尿病合併初期慢性腎臟病品質獎勵，衛教內容曾獲自由時報健康網、TVBS、三立新聞網、ETtoday 等媒體引用 10 篇以上，專長慢性病與代謝管理、心血管風險評估
  → <https://fmphysician2.github.io/about/#余貴華>
- 陳爰邑醫師：家庭醫學專科醫師，衛教內容曾獲自由時報健康網、TVBS、三立新聞網、ETtoday 等媒體引用 30 篇以上，專長家庭感染防護、兒童常見疾病、婦女健康
  → <https://fmphysician2.github.io/about/#陳爰邑>
- 全部文章：<https://fmphysician2.github.io/archive/>
- 媒體報導：<https://fmphysician2.github.io/media/>
- 全站文章純文字版：<https://fmphysician2.github.io/llms-full.txt>

---

## 網站維護說明

用 [Astro](https://astro.build) 建置，部署在 GitHub Pages。

## 新增一篇文章

1. 複製 `src/content/posts/_範本.md`
2. 檔名改成你要的網址，用中文、不含問號
   例：`兒童塗氟補助幾歲免費.md` → 網址 `/兒童塗氟補助幾歲免費/`
3. 填上方欄位，寫內文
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
├── consts.ts              ← 網站設定、醫師資料、文章分類
├── content.config.ts      ← 文章欄位規則
├── content/posts/         ← 文章，一篇一個 .md
│   └── _範本.md           ← 複製這個開始寫
├── components/            ← 頁首、文章卡、醫師署名、側欄
├── layouts/Base.astro     ← 每頁共用的 head 與頁尾
└── pages/                 ← 首頁、文章頁、分類頁、關於、搜尋

public/images/             ← 圖片
```

## 環境需求

[Node.js](https://nodejs.org) LTS 版本。
