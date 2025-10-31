# Next.js + LINE LIFF Demo

完整的 LINE LIFF 整合範例，包含使用者認證、訊息發送、以及完整的邀請好友系統。

## 📁 專案結構

```
liff-test/
├── hooks/
│   ├── useLiff.ts          # LIFF 初始化與認證
│   └── useShare.ts         # 分享功能封裝
├── components/
│   ├── InviteSection.tsx   # 邀請好友 UI 組件
│   └── InviteLeaderboard.tsx # 邀請排行榜組件
├── pages/
│   ├── index.tsx           # 主頁面（整合所有功能）
│   └── api/
│       ├── verify.ts       # 驗證 LINE Access Token
│       └── invite/
│           ├── track.ts    # 記錄分享行為
│           ├── accept.ts   # 處理邀請接受
│           ├── count.ts    # 查詢邀請統計
│           └── leaderboard.ts # 排行榜資料
├── utils/
│   └── flexMessages.ts     # LINE Flex Message 模板
├── types/
│   └── liff.d.ts          # LIFF TypeScript 型別定義
├── prisma/
│   └── schema.prisma      # 資料庫 Schema（可選）
└── next.config.js         # Next.js 設定
```

## 🚀 快速開始

### 1. 安裝依賴

```bash
npm install
```

### 2. 設定環境變數

複製 `.env.local.example` 為 `.env.local`：

```bash
cp .env.local.example .env.local
```

編輯 `.env.local` 並設定你的 LIFF ID：

```env
NEXT_PUBLIC_LIFF_ID=your-liff-id-here
```

### 3. 啟動開發伺服器

```bash
npm run dev
```

### 4. 本地測試設定

使用 ngrok 建立 HTTPS tunnel：

```bash
# 安裝 ngrok（如果尚未安裝）
npm install -g ngrok

# 啟動 ngrok
ngrok http 3000
```

將 ngrok 提供的 `https://` URL 設定到 LINE Developers Console 的 LIFF Endpoint URL。

## 📱 主要功能

### 1. LIFF 認證
- 自動初始化 LIFF SDK
- 使用者登入/登出
- 取得使用者個人資料（頭像、暱稱、userId）

### 2. 訊息功能
- 發送文字訊息到聊天室
- 快速訊息按鈕
- 僅在 LINE App 內可用

### 3. 邀請好友系統 ⭐

#### 3.1 邀請碼生成
- 每位使用者都有專屬邀請碼
- 基於 userId 自動生成（可改為後端生成）

#### 3.2 分享方式
- **ShareTargetPicker**: 選擇 LINE 好友/群組分享
- **Flex Message**: 美化的邀請訊息卡片
- **複製連結**: 分享到其他平台
- **複製邀請碼**: 手動輸入邀請碼

#### 3.3 邀請追蹤
- 記錄分享行為
- 追蹤邀請連結點擊
- 統計成功邀請人數
- 計算獎勵點數

#### 3.4 邀請排行榜
- 即時排名顯示
- 標記當前使用者
- 顯示邀請數量

## 🔧 API 路由說明

### `/api/verify` (POST)
驗證 LINE Access Token

**Request:**
```json
{
  "accessToken": "eyJhbGc..."
}
```

**Response:**
```json
{
  "userId": "U1234567890abcdef",
  "displayName": "John Doe",
  "pictureUrl": "https://...",
  "statusMessage": "Hello!"
}
```

### `/api/invite/track` (POST)
記錄邀請相關行為

**Request:**
```json
{
  "userId": "U1234567890abcdef",
  "inviteCode": "ABC12345",
  "action": "share"
}
```

### `/api/invite/accept` (POST)
處理使用者接受邀請

**Request:**
```json
{
  "inviteeUserId": "U9876543210fedcba",
  "referralCode": "ABC12345"
}
```

**Response:**
```json
{
  "success": true,
  "reward": 10,
  "message": "歡迎加入！"
}
```

### `/api/invite/count` (GET)
查詢使用者的邀請統計

**Query:** `?userId=U1234567890abcdef`

**Response:**
```json
{
  "count": 5
}
```

### `/api/invite/leaderboard` (GET)
取得邀請排行榜

**Query:** `?userId=U1234567890abcdef`

**Response:**
```json
{
  "leaderboard": [
    {
      "rank": 1,
      "displayName": "小明",
      "inviteCount": 15,
      "isCurrentUser": false
    }
  ]
}
```

## 🎨 Flex Message 自訂

編輯 `utils/flexMessages.ts` 來自訂邀請訊息的外觀：

```typescript
export const createInviteFlexMessage = (
  inviterName: string,
  inviteCode: string,
  liffId: string
) => {
  // 自訂你的 Flex Message 結構
  return { ... };
};
```

參考 [LINE Flex Message Simulator](https://developers.line.biz/flex-simulator/) 設計訊息卡片。

## 🗄️ 資料庫整合（可選）

專案包含 Prisma Schema 範例（`prisma/schema.prisma`），可用於：

1. 安裝 Prisma：
```bash
npm install @prisma/client
npm install -D prisma
```

2. 初始化資料庫：
```bash
npx prisma migrate dev --name init
```

3. 在 API 路由中使用 Prisma Client：
```typescript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
```

## 📊 邀請系統流程

```
1. 使用者 A 點擊「分享給 LINE 好友」
   ↓
2. 選擇好友/群組（ShareTargetPicker）
   ↓
3. 發送包含邀請連結的 Flex Message
   ↓
4. 好友 B 點擊連結，開啟 LIFF App（帶有 ?ref=邀請碼）
   ↓
5. 系統記錄邀請關係到資料庫
   ↓
6. 發送獎勵給使用者 A 和 B
```

## 🔐 安全性建議

- ✅ 驗證邀請碼的有效性
- ✅ 防止同一使用者重複接受邀請
- ✅ 設定邀請冷卻時間
- ✅ 記錄所有邀請行為以供審計
- ✅ 使用後端 API 驗證 Access Token
- ✅ 不要在前端暴露敏感資料

## 🚀 部署

### Vercel 部署

```bash
# 安裝 Vercel CLI
npm i -g vercel

# 部署
vercel

# 設定環境變數
vercel env add NEXT_PUBLIC_LIFF_ID production
```

記得在 LINE Developers Console 更新 LIFF Endpoint URL 為 Vercel 的網址。

## 📝 LINE Developers Console 設定

1. 前往 [LINE Developers Console](https://developers.line.biz/)
2. 建立 Provider 和 LIFF App
3. 設定以下資訊：
   - **Endpoint URL**: 你的網站網址
   - **Scope**: `profile`, `openid`, `chat_message.write`
   - **Size**: Full / Tall / Compact
4. 複製 LIFF ID 到 `.env.local`

## 🐛 常見問題

### Q: shareTargetPicker 無法使用？
**A:** 確認：
- 在 LINE 應用程式內執行
- LINE 版本已更新至最新
- 使用 `liff.isApiAvailable('shareTargetPicker')` 檢查

### Q: 邀請連結帶的參數無法讀取？
**A:** 確認：
- 使用 Next.js Router 的 `query` 取得參數
- 等待 `router.isReady` 為 `true`
- URL 格式正確：`https://liff.line.me/{liffId}?ref={code}`

### Q: 如何防止刷邀請？
**A:** 建議實作：
- 限制同一邀請人只能邀請同一人一次
- 設定邀請冷卻時間（如 24 小時）
- 要求新使用者完成特定任務後才給獎勵
- 監控異常邀請行為

## 📚 相關資源

- [LINE LIFF 官方文件](https://developers.line.biz/en/docs/liff/)
- [Flex Message Simulator](https://developers.line.biz/flex-simulator/)
- [Next.js 文件](https://nextjs.org/docs)

## ✅ 功能測試清單

- [ ] LIFF 初始化成功
- [ ] 使用者登入/登出正常
- [ ] 取得個人資料成功
- [ ] 在 LINE App 內測試發送訊息
- [ ] 測試 shareTargetPicker 分享
- [ ] 測試 Flex Message 顯示
- [ ] 驗證邀請連結參數正確
- [ ] 測試邀請關係建立
- [ ] 驗證獎勵發放機制
- [ ] 測試排行榜顯示
- [ ] 檢查重複邀請防護

## 📄 授權

MIT License

