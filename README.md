# 水果串串串

雙擊 index.html 即可離線遊玩。改完檔案後存檔，回到瀏覽器按 Ctrl + F5。
金幣與升級進度由瀏覽器保存在本機。沿用原本的瀏覽器與路徑，有助於保留進度。

## 常改的地方

| 想改什麼 | 檔案 |
| --- | --- |
| 難度、速度、商店價格 | settings.js |
| 選單、遊戲文字、角色名稱 | languages.js |
| 語言選單及記憶偏好 | js/i18n.js |
| 頁面結構、外觀 | index.html、css/style.css |
| 金幣與三張水果九宮格 | images/ |
| 每個角色在圖片中的座標 | js/sprites.js |
| 選角、重設與商店 | js/menu.js |
| 本機進度 | js/save.js |
| 設定檢查、啟動及每幀更新 | js/config.js、js/main.js |
| 鍵盤、滑鼠和觸控 | js/controls.js |
| 移動、碰撞、勝負與獎勵 | js/game.js |
| 場景和分數繪製 | js/render.js |

## 新增語言

1. 在 languages.js 複製整個 "en" 區塊，在同一層用半形逗號隔開。
2. 把複本的 "en" 改為新語言代碼，例如 "ja"。把 label 改成「日本語」。
3. 翻譯右側文字。保留左側欄位名稱、花括號中的變數和 outfits 的三列九個角色順序。
4. 重新整理，首頁選單會自動加入新語言。漏填的整個欄位會使用繁體中文。

## 圖片與分享

同樣尺寸和排列的圖片可直接覆蓋 images 裡的同名檔案。若改了排列或留白，請同步調整 js/sprites.js。
執行 build.ps1 會建立或更新 FruitParty.zip。分享時請先完整解壓縮再開啟 index.html。
平常修改不必打包。原開發資料夾的 dev 只存放舊版參考檔案，不參與遊戲。

## 測試

原開發環境在 FruitParty 目錄執行 node test.cjs。測試使用本機 Codex 執行環境的 Playwright 與 Edge，另開獨立的瀏覽器環境。
