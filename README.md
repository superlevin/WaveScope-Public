# WaveScope

[產品網站](https://superlevin.github.io/WaveScope-Public/) · [下載 Windows 免安裝版](https://github.com/superlevin/WaveScope-Public/releases/tag/v1.15.0) · [所有版本](https://github.com/superlevin/WaveScope-Public/releases)

WaveScope 將無線電頻譜、通話紀錄與台中市災情地圖放在同一套 Windows 工具中。可搭配 RTL-SDR FC0013 觀察頻譜與瀑布圖、輪巡多個頻段，並在本機執行 AI 語音辨識。網站中的通話及災情範例為演練資料。

## 下載與啟動

1. 使用 Windows 10 / 11 x64，下載 [WaveScope-v1.15.0-windows-x64.zip](https://github.com/superlevin/WaveScope-Public/releases/download/v1.15.0/WaveScope-v1.15.0-windows-x64.zip)（約 1.18 GB）及 [SHA-256 校驗檔](https://github.com/superlevin/WaveScope-Public/releases/download/v1.15.0/WaveScope-v1.15.0-windows-x64.zip.sha256)。
2. 在 PowerShell 執行 `Get-FileHash .\WaveScope-v1.15.0-windows-x64.zip -Algorithm SHA256`，和校驗檔比對。
3. 完整解壓到獨立且可寫入的資料夾，閱讀使用說明，再開啟 `WaveScope.exe`。使用相容 NVIDIA 顯卡請安裝顯示驅動。沒有相容 GPU 時可用 CPU。
4. v1.15.0 內建更新仍需原私人庫權限。沒有權限時請至此庫 Releases 查看新版。手動更新前請先結束程式並備份原目錄。

請只收聽及記錄獲授權的通訊。災情與收容所開設狀況請以主管機關正式公告為準。第三方元件請參閱 ZIP 中的 `third_party` 授權文件。

## 網站

這裡提供靜態形象網站與 Windows 下載。GitHub 的 Source code 為網站檔案。直接開啟 `index.html` 即可預覽，不需安裝套件或建置工具。
