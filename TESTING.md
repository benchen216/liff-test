# LIFF 邀請功能測試指南

## 快速測試步驟

### 1. 本地開發設定

```bash
# 啟動開發伺服器
npm run dev

# 另開終端機，啟動 ngrok
ngrok http 3000
```

複製 ngrok 提供的 HTTPS URL（例如：`https://abc123.ngrok.io`）

### 2. LINE Developers Console 設定

1. 前往 https://developers.line.biz/console/
2. 選擇你的 Provider > LIFF
3. 點擊你的 LIFF App
4. 更新 **Endpoint URL** 為 ngrok URL
5. 確認 **Scope** 包含：
   - ✅ profile
   - ✅ openid  
   - ✅ chat_message.write
6. 儲存變更

### 3. 測試功能

#### 3.1 基本 LIFF 功能
- [ ] 開啟 LIFF App，確認自動登入
- [ ] 確認顯示使用者頭像、暱稱
- [ ] 測試「登出」按鈕
- [ ] 測試「關閉視窗」按鈕

#### 3.2 訊息發送功能（須在 LINE App 內）
- [ ] 輸入文字訊息並發送
- [ ] 測試「快速發送」按鈕
- [ ] 確認訊息出現在聊天室

#### 3.3 邀請功能 - 分享
- [ ] 檢查邀請碼是否正確顯示
- [ ] 點擊「分享給 LINE 好友」
- [ ] 選擇好友或群組
- [ ] 確認 Flex Message 正確顯示
- [ ] 檢查「已邀請人數」是否增加

#### 3.4 邀請功能 - 複製
- [ ] 點擊「複製」邀請碼按鈕
- [ ] 確認複製成功提示
- [ ] 點擊「複製邀請連結」
- [ ] 確認連結格式正確：`https://liff.line.me/{liffId}?ref={code}`

#### 3.5 邀請功能 - 接受邀請
測試流程：
1. 使用者 A 分享邀請給使用者 B
2. 使用者 B 點擊連結開啟 LIFF
3. 確認顯示「你是透過好友邀請加入的」橫幅
4. 檢查使用者 A 的「已邀請人數」增加
5. 檢查雙方的「獲得獎勵」增加

#### 3.6 排行榜
- [ ] 確認排行榜顯示
- [ ] 檢查當前使用者是否有標記「你」
- [ ] 確認排名和邀請數正確

### 4. API 端點測試

使用 `curl` 或 Postman 測試：

```bash
# 測試記錄分享
curl -X POST http://localhost:3000/api/invite/track \
  -H "Content-Type: application/json" \
  -d '{"userId":"test123","inviteCode":"ABC12345","action":"share"}'

# 測試接受邀請
curl -X POST http://localhost:3000/api/invite/accept \
  -H "Content-Type: application/json" \
  -d '{"inviteeUserId":"user456","referralCode":"ABC12345"}'

# 測試查詢統計
curl http://localhost:3000/api/invite/count?userId=test123

# 測試排行榜
curl http://localhost:3000/api/invite/leaderboard?userId=test123
```

### 5. 除錯技巧

#### 5.1 檢查 LIFF 初始化
開啟瀏覽器開發者工具（F12），查看 Console：

```javascript
// 應該看到
LIFF initialized successfully

// 如果失敗
LIFF initialization failed: [錯誤訊息]
```

#### 5.2 檢查 URL 參數
在 `pages/index.tsx` 中加入：

```typescript
useEffect(() => {
  console.log('Router query:', router.query);
}, [router.query]);
```

#### 5.3 檢查 shareTargetPicker 可用性
```typescript
const isAvailable = liff.isApiAvailable('shareTargetPicker');
console.log('shareTargetPicker available:', isAvailable);
```

### 6. 常見問題排查

#### 問題：LIFF init failed
**檢查項目：**
- [ ] `.env.local` 中的 `NEXT_PUBLIC_LIFF_ID` 是否正確
- [ ] LINE Developers Console 的 Endpoint URL 是否與當前網址一致
- [ ] 是否在 HTTPS 環境（ngrok 或 Vercel）

#### 問題：無法使用 shareTargetPicker
**檢查項目：**
- [ ] 是否在 LINE App 內開啟（非瀏覽器）
- [ ] LINE App 版本是否為最新
- [ ] 使用 `liff.isInClient()` 和 `liff.isApiAvailable()` 確認

#### 問題：邀請參數無法讀取
**檢查項目：**
- [ ] 是否等待 `router.isReady` 為 `true`
- [ ] URL 格式是否正確
- [ ] 在 Console 檢查 `router.query.ref`

#### 問題：API 回傳錯誤
**檢查項目：**
- [ ] 檢查 Network tab 看實際的請求/回應
- [ ] 確認 Request Body 格式正確
- [ ] 查看伺服器端 Console 的錯誤訊息

### 7. 效能測試

測試大量邀請的情況：

```javascript
// 在瀏覽器 Console 執行
async function testMultipleInvites() {
  for (let i = 0; i < 10; i++) {
    await fetch('/api/invite/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'test123',
        inviteCode: 'ABC12345',
        action: 'share'
      })
    });
  }
  console.log('測試完成');
}

testMultipleInvites();
```

### 8. 手機測試建議

1. **使用 LINE 的 QR Code**
   - 在 LINE Developers Console 找到 LIFF App 的 QR Code
   - 用 LINE 掃描開啟

2. **或使用連結**
   - 將 LIFF URL 傳送到 LINE 的「我的記事本」
   - 從記事本點擊開啟

3. **測試不同裝置**
   - iOS 和 Android 行為可能不同
   - 測試不同螢幕尺寸

### 9. 部署前檢查清單

- [ ] 所有功能在開發環境測試通過
- [ ] 環境變數已設定
- [ ] API 端點正常運作
- [ ] 錯誤處理完善
- [ ] 使用者體驗流暢
- [ ] 無 Console 錯誤
- [ ] 載入速度可接受
- [ ] 手機瀏覽體驗良好

### 10. 監控建議

部署後應監控：
- 邀請轉換率（分享數 vs 接受數）
- API 回應時間
- 錯誤率
- 使用者留存率

## 測試工具推薦

- **LINE LIFF Inspector**: Chrome 擴充功能，用於除錯 LIFF
- **ngrok**: 本地 HTTPS tunnel
- **Postman**: API 測試
- **Chrome DevTools**: 網頁除錯
- **React Developer Tools**: React 組件除錯

## 取得幫助

遇到問題時：
1. 查看 Console 錯誤訊息
2. 檢查 Network tab
3. 參考 LINE LIFF 官方文件
4. 查看本專案的 README.md
5. 檢查 GitHub Issues

---

**祝測試順利！** 🚀
