# 🚀 快速開始指南

## 專案已建立完成！

你的 Next.js + LINE LIFF 邀請系統已經準備就緒，包含以下功能：

✅ LIFF 使用者認證  
✅ 取得使用者個人資料  
✅ 發送訊息到聊天室  
✅ 邀請好友系統（ShareTargetPicker）  
✅ Flex Message 美化訊息  
✅ 邀請碼生成與追蹤  
✅ 邀請排行榜  
✅ 完整的 API 路由  

## 📁 專案結構

```
liff-test/
├── 📂 hooks/                  # React Hooks
│   ├── useLiff.ts            # LIFF 認證與初始化
│   └── useShare.ts           # 分享功能
├── 📂 components/             # React 組件
│   ├── InviteSection.tsx     # 邀請好友 UI
│   └── InviteLeaderboard.tsx # 排行榜
├── 📂 pages/                  # Next.js 頁面
│   ├── index.tsx             # 主頁面
│   └── api/                  # API 路由
│       ├── verify.ts         # 驗證 Access Token
│       └── invite/
│           ├── track.ts      # 記錄分享
│           ├── accept.ts     # 接受邀請
│           ├── count.ts      # 統計數據
│           └── leaderboard.ts # 排行榜
├── 📂 utils/                  # 工具函數
│   └── flexMessages.ts       # Flex Message 模板
├── 📂 types/                  # TypeScript 型別
│   └── liff.d.ts             # LIFF 型別定義
├── 📂 prisma/                 # 資料庫 Schema
│   └── schema.prisma         # Prisma Schema
├── 📄 README.md               # 完整文件
├── 📄 TESTING.md              # 測試指南
└── 📄 .env.local.example      # 環境變數範例
```

## 🎯 接下來要做什麼？

### 步驟 1：設定環境變數

```bash
# 複製環境變數範例檔
cp .env.local.example .env.local

# 編輯 .env.local，設定你的 LIFF ID
nano .env.local
```

在 `.env.local` 中設定：
```env
NEXT_PUBLIC_LIFF_ID=你的-LIFF-ID
```

> 💡 **如何取得 LIFF ID？**  
> 前往 [LINE Developers Console](https://developers.line.biz/) → 選擇 Provider → LIFF → 複製 LIFF ID

### 步驟 2：啟動開發伺服器

```bash
# 如果尚未安裝依賴
npm install

# 啟動開發伺服器
npm run dev
```

開啟瀏覽器：http://localhost:3000

### 步驟 3：本地測試（使用 ngrok）

```bash
# 安裝 ngrok（如果尚未安裝）
npm install -g ngrok

# 在另一個終端機啟動 ngrok
ngrok http 3000
```

複製 ngrok 提供的 HTTPS URL（例如：`https://abc123.ngrok-free.app`）

### 步驟 4：更新 LINE Developers Console

1. 前往 [LINE Developers Console](https://developers.line.biz/console/)
2. 選擇你的 Provider → LIFF
3. 點擊你的 LIFF App
4. 更新 **Endpoint URL** 為 ngrok 的 HTTPS URL
5. 確認 **Scope** 包含：
   - ✅ `profile`
   - ✅ `openid`
   - ✅ `chat_message.write`
6. 儲存變更

### 步驟 5：測試功能

在 LINE App 中開啟你的 LIFF：

**方式 1：使用 LIFF URL**
```
https://liff.line.me/{你的-LIFF-ID}
```

**方式 2：掃描 QR Code**  
在 LINE Developers Console 找到 LIFF App 的 QR Code

**測試項目：**
- [ ] 確認自動登入成功
- [ ] 查看個人資料顯示
- [ ] 測試發送訊息（需在 LINE App 內）
- [ ] 測試邀請好友分享
- [ ] 測試複製邀請連結
- [ ] 查看邀請排行榜

## 📱 主要功能說明

### 1️⃣ LIFF 認證
- 自動初始化並登入
- 取得使用者的頭像、暱稱、userId

### 2️⃣ 邀請好友系統
- **分享方式 1**：ShareTargetPicker（選擇 LINE 好友）
- **分享方式 2**：Flex Message（美化訊息卡片）
- **分享方式 3**：複製連結
- **分享方式 4**：複製邀請碼

### 3️⃣ 邀請追蹤
- 記錄每次分享行為
- 統計邀請人數
- 計算獎勵點數
- 顯示排行榜

### 4️⃣ 邀請流程

```
使用者 A 點擊「分享給 LINE 好友」
          ↓
    選擇好友 B 並發送
          ↓
   好友 B 點擊連結
          ↓
  LIFF 開啟（帶有 ?ref=邀請碼）
          ↓
    系統記錄邀請關係
          ↓
   發送獎勵給 A 和 B
```

## 🎨 自訂 Flex Message

編輯 `utils/flexMessages.ts` 來自訂邀請訊息外觀：

```typescript
export const createInviteFlexMessage = (
  inviterName: string,
  inviteCode: string,
  liffId: string
) => {
  // 在這裡自訂你的 Flex Message
  return { ... };
};
```

使用 [Flex Message Simulator](https://developers.line.biz/flex-simulator/) 設計訊息。

## 🗄️ 資料庫整合（選用）

如果需要持久化資料，可使用 Prisma：

```bash
# 安裝 Prisma
npm install @prisma/client
npm install -D prisma

# 設定資料庫 URL（在 .env 中）
echo "DATABASE_URL=postgresql://..." >> .env

# 執行 Migration
npx prisma migrate dev --name init

# 生成 Prisma Client
npx prisma generate
```

然後在 API 路由中使用：

```typescript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// 範例：記錄邀請
await prisma.referral.create({
  data: {
    inviterId: inviterUserId,
    inviteeId: inviteeUserId,
  }
});
```

## 🚀 部署到 Vercel

```bash
# 安裝 Vercel CLI
npm i -g vercel

# 登入 Vercel
vercel login

# 部署
vercel

# 設定環境變數
vercel env add NEXT_PUBLIC_LIFF_ID
```

部署後，記得更新 LINE Developers Console 的 Endpoint URL 為 Vercel 網址！

## 📚 相關文件

- 📖 [README.md](./README.md) - 完整功能文件
- 🧪 [TESTING.md](./TESTING.md) - 詳細測試指南
- 🗄️ [prisma/schema.prisma](./prisma/schema.prisma) - 資料庫 Schema

## 🆘 遇到問題？

### 問題：LIFF init failed
**解決方式：**
- 檢查 `.env.local` 的 `NEXT_PUBLIC_LIFF_ID` 是否正確
- 確認 Endpoint URL 與當前網址一致
- 必須使用 HTTPS（ngrok 或 Vercel）

### 問題：shareTargetPicker 無法使用
**解決方式：**
- 必須在 LINE App 內開啟（不是瀏覽器）
- 更新 LINE App 到最新版本
- 使用 `liff.isApiAvailable('shareTargetPicker')` 檢查

### 問題：邀請連結參數無法讀取
**解決方式：**
- 確認 URL 格式：`https://liff.line.me/{liffId}?ref={code}`
- 等待 `router.isReady` 為 `true`
- 在 Console 檢查 `router.query`

## ✅ 功能檢查清單

基本功能：
- [ ] LIFF 初始化成功
- [ ] 使用者登入/登出
- [ ] 顯示個人資料
- [ ] 發送訊息（在 LINE App 內）

邀請功能：
- [ ] 產生邀請碼
- [ ] ShareTargetPicker 分享
- [ ] Flex Message 顯示正確
- [ ] 複製邀請連結
- [ ] 處理邀請參數
- [ ] 記錄邀請關係
- [ ] 統計數據正確
- [ ] 排行榜顯示

## 🎉 完成！

你的 LINE LIFF 邀請系統已經準備好了！

**下一步建議：**
1. ✅ 設定環境變數並測試基本功能
2. 🎨 自訂 Flex Message 的外觀
3. 🗄️ 整合資料庫（如需持久化）
4. 🔐 加強安全性（驗證、防刷）
5. 📊 加入分析追蹤
6. 🚀 部署到正式環境

需要更多幫助？查看 [README.md](./README.md) 或 [TESTING.md](./TESTING.md)！

---

**祝開發順利！** 🚀💚
