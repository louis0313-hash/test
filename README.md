# 聯大文創系網

國立聯合大學文化創意與數位行銷學系形象網站靜態範本，使用 HTML、CSS、JavaScript，無需建置步驟，可直接部署到 Render Static Site。

## 本機預覽

直接以瀏覽器開啟 `index.html`。Google Fonts 需連線才會載入；沒有網路時會使用系統字型。

## 上傳到 GitHub（瀏覽器方式）

1. 在 GitHub 建立新的 repository。
2. 解壓縮 `nuac-creative-site.zip`，進入 `nuac-creative-site` 資料夾。
3. 在 repository 選擇 **Add file → Upload files**，把資料夾內的 `index.html`、`style.css`、`script.js`、`render.yaml`、`README.md` 上傳至 repository 根目錄並提交。

若電腦已安裝 Git，也可在此資料夾使用命令列：

在 GitHub 建立空白 repository，再於此資料夾執行：

```bash
git init
git add .
git commit -m "建立聯大文創系網"
git branch -M main
git remote add origin https://github.com/你的帳號/你的repository.git
git push -u origin main
```

## 部署到 Render

1. 登入 Render，選擇 **New + → Static Site**。
2. 連結剛建立的 GitHub repository。
3. 設定 **Build Command** 為空白，**Publish Directory** 設為 `.`。
4. 建立服務。之後推送到 `main` 即會自動重新部署。

## 編輯作品資料

在 `script.js` 的 `projects` 陣列調整作品名稱、年份、作者、分類、描述和搜尋關鍵字。分類名稱要與 `index.html` 的篩選按鈕相同。作品插畫目前為 CSS 示意圖，可在 `style.css` 以授權圖片替換。

## 上線前請確認

- 作品、學生姓名與圖片均已取得同意或授權；目前作品與姓名都是示範資料。
- 確認系所資訊與系辦聯絡方式；目前連結至 [系所官方網站](https://ccdm.nuu.edu.tw/)。
- 作品圖片或個人資料若有授權限制，請在頁面加上必要標示。
