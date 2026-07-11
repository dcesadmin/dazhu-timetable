# 桃園市立大竹國民小學課表查詢系統

本資料由 `1140827班級課表.pdf` 解析產生，採用 timetable-demo 相同的 `teachername + sXY/cXY` CSV 欄位架構。

- 班級數：57
- 教師數：95
- 課程格數：1430
- 登入帳號：`teacher`
- 登入密碼：`114`
- 亦可使用「訪客登入」免密碼查詢。

## 本機預覽

```bash
python -m http.server 8000
```

瀏覽 `http://localhost:8000`。不可直接雙擊 HTML，因瀏覽器會阻擋 `fetch()` 讀取 CSV/JSON。

## GitHub Pages 部署

1. 建立新的 GitHub repository。
2. 將本資料夾全部檔案推送至 `main` 分支。
3. Repository Settings > Pages > Source 選擇 **GitHub Actions**。
4. 推送後工作流程會自動部署，網址會顯示於 Actions 與 Pages 設定頁。

部署工作流程已放在 `.github/workflows/pages.yml`。
