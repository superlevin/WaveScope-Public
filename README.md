# WaveScope

[產品網站](https://superlevin.github.io/WaveScope-Public/) · [下載 Windows 免安裝版](https://github.com/superlevin/WaveScope-Public/releases/tag/v1.21.0) · [所有版本](https://github.com/superlevin/WaveScope-Public/releases)

WaveScope 將無線電頻譜、通話紀錄與全台 22 縣市災情地圖放在同一套 Windows 工具中。支援 RTL2832U 搭配 FC0013、R820T2 或 R860，可查看即時瀑布圖、輪巡多個頻段、分析感測訊號並在本機執行 AI 語音辨識。網站中的通話、感測及災情範例為演練資料。

## 下載與啟動

1. 使用 Windows 10 / 11 x64，下載 [WaveScope-v1.21.0-windows-x64.zip](https://github.com/superlevin/WaveScope-Public/releases/download/v1.21.0/WaveScope-v1.21.0-windows-x64.zip)（約 1.14 GB）及 [SHA-256 校驗檔](https://github.com/superlevin/WaveScope-Public/releases/download/v1.21.0/WaveScope-v1.21.0-windows-x64.zip.sha256)。
2. 在 PowerShell 執行 `Get-FileHash .\WaveScope-v1.21.0-windows-x64.zip -Algorithm SHA256`，和校驗檔比對。
3. 完整解壓到獨立且可寫入的資料夾，閱讀使用說明，再開啟 `WaveScope.exe`。使用相容 NVIDIA 顯卡請安裝顯示驅動。沒有相容 GPU 時可用 CPU。
4. 從 v1.16.0 起，開啟 WaveScope 就會自動檢查公開版本，按雲朵圖示即可更新或管理備份。無須登入 GitHub。

## v1.21.0 新功能

- **DMR 數位語音**　進入「AI 自動搜尋 → DMR 數位語音」，可自訂頻率範圍、指定 TS1／TS2 與 CC 0–15，確認明碼後停留播放。錄音預設關閉，手動啟用後在本機產生繁中逐字稿，支援搜尋、校訂及點選回放。受保護及無法確認的通話會被略過。
- **AI 智慧增益**　感測中心依頻段學習輸入電平，追蹤 315 和 433.92 MHz，降低過載並過濾低可信度封包。可配對自有胎壓感測器、建立環境測站及查看異常摘要。切換到 DMR 前請先停止感測中心 USB 0 接收。
- **自動辨識接收器**　FC0013 支援 22–1100 MHz，R820T2／R860 顯示為 R820T 系列，支援 25–1750 MHz。實際可用頻率受天線與裝置影響。FC0013 已實機掃描，DMR 語音以離線樣本驗證，R820T2／R860 使用模擬接收器測試。
- **SHA-256**　`fad236759e49584e2c761dd39fdd543d59618fac71e698d44f4f7d3068726a1c`

## 淹水警戒同步與水利署備援

修正沒有新公告時誤報逾時的問題。展開「淹水警戒」可查看成功同步時間、最新 CAP 發布時間及備援狀態。NCDR 異常時會查詢水利署，恢復後自動切回。

[水利署公開 KML](https://data.gov.tw/dataset/5982) 在這次測試中已過期。程式拒用舊檔，兩個來源都無法提供有效資料時顯示狀態未知。水利署即時 API 另需官方授權，詳見[防災更新說明](https://github.com/superlevin/WaveScope-Public/releases/tag/v1.16.4)。

在「防災應變」選擇 22 個縣市及 368 個鄉鎮市區，查看當地雨量、淹水警戒和避難收容所。程式直接從 NCDR 公開 API 取得水利署示警，無須登入。切換縣市會使用快取，資料過期會停止警戒著色。未列警戒不代表安全。

啟動時會向 GitHub 檢查更新，正式防災頁會向政府資料服務查詢。語音辨識與翻譯預設在本機執行，選擇並確認雲端功能後會依模式傳送語音或文字。請勿分享使用過的資料夾和備份。

## 一鍵啟用 USB 自動復原

首次啟動時，只接上一支 RTL-SDR。確認 WinUSB 就緒後，在監控台按「一鍵啟用 USB 自動復原」，再以目前登入帳戶同意 Windows 權限提示。設定完成後立即生效。已設定的電腦無須重複授權。

若選「稍後設定」，仍可使用基本重連。之後可從「掃頻設定 → USB 自動復原」重新偵測、啟用或查看恢復次數。連續兩次傳輸失敗時，Windows 專用工作只會重啟綁定的接收器。中斷期間無法補錄，裝置重啟也不保證硬體會完全斷電。詳見 [Release 設定說明](https://github.com/superlevin/WaveScope-Public/releases/tag/v1.21.0)。

## 從舊版升級

v1.16.0 起的免安裝版啟動後會檢查新版，按左上角雲朵圖示，選「下載並更新」即可。

v1.15.0 及更早版本首次切換至公開更新需手動升級。先在「掃頻設定」選「結束服務」，備份舊資料夾。將新版完整解壓到新的獨立資料夾，首次開啟前把舊版 data 內除 models 外的內容複製到新版 data，保留新版內附模型。以新版 WaveScope.exe 啟動並核對資料，請勿同時啟動兩版。

請只收聽及記錄獲授權的通訊。災情與收容所開設狀況請以主管機關正式公告為準。第三方元件請參閱 ZIP 中的 `third_party` 授權文件。

## 網站

這裡提供靜態形象網站與 Windows 下載。GitHub 的 Source code 為網站檔案。直接開啟 `index.html` 即可預覽，不需安裝套件或建置工具。
