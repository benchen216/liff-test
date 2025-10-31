import { useState, useEffect } from 'react';
import { useShare } from '../hooks/useShare';
import { useLiff } from '../hooks/useLiff';
import { createInviteFlexMessage } from '../utils/flexMessages';
import liff from '@line/liff';

export default function InviteSection() {
  const { profile } = useLiff();
  const { shareInvite, isSharing } = useShare();
  const [inviteCode, setInviteCode] = useState<string>('');
  const [shareCount, setShareCount] = useState(0);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    // 生成或取得使用者的邀請碼
    if (profile?.userId) {
      const code = generateInviteCode(profile.userId);
      setInviteCode(code);
      loadShareCount(profile.userId);
    }
  }, [profile]);

  const generateInviteCode = (userId: string): string => {
    // 簡單的邀請碼生成（實際應該由後端生成）
    return btoa(userId).substring(0, 8).toUpperCase();
  };

  const loadShareCount = async (userId: string) => {
    // 從後端 API 取得分享次數
    try {
      const response = await fetch(`/api/invite/count?userId=${userId}`);
      const data = await response.json();
      setShareCount(data.count || 0);
    } catch (error) {
      console.error('載入分享次數失敗', error);
    }
  };

  const handleShare = async () => {
    const liffId = process.env.NEXT_PUBLIC_LIFF_ID!;

    try {
      // 使用 Flex Message 分享
      const flexMessage = createInviteFlexMessage(
        profile?.displayName || '好友',
        inviteCode,
        liffId
      );

      const result = await liff.shareTargetPicker([flexMessage as any]);

      if (result) {
        // 記錄分享行為
        await fetch('/api/invite/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: profile?.userId,
            inviteCode,
            action: 'share',
          }),
        });

        setShareCount((prev) => prev + 1);
        alert('✅ 邀請已發送！');
      }
    } catch (error) {
      console.error('分享失敗', error);
      // 降級方案：使用純文字分享
      await shareInvite(inviteCode);
    }
  };

  const handleCopyLink = () => {
    const liffId = process.env.NEXT_PUBLIC_LIFF_ID;
    const inviteUrl = `https://liff.line.me/${liffId}?ref=${inviteCode}`;

    navigator.clipboard.writeText(inviteUrl).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(inviteCode).then(() => {
      alert('✅ 邀請碼已複製！');
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">🎁 邀請好友</h2>

      {/* 邀請碼顯示 */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 mb-4">
        <p className="text-sm text-gray-600 mb-2">你的專屬邀請碼</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-green-600 tracking-wider">
            {inviteCode}
          </span>
          <button
            onClick={handleCopyCode}
            className="px-3 py-1 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition"
          >
            複製
          </button>
        </div>
      </div>

      {/* 統計資訊 */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-blue-50 rounded-lg p-3 text-center">
          <p className="text-sm text-gray-600">已邀請人數</p>
          <p className="text-2xl font-bold text-blue-600">{shareCount}</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-3 text-center">
          <p className="text-sm text-gray-600">獲得獎勵</p>
          <p className="text-2xl font-bold text-purple-600">{shareCount * 10}</p>
        </div>
      </div>

      {/* 分享按鈕 */}
      <div className="space-y-3">
        <button
          onClick={handleShare}
          disabled={isSharing}
          className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {isSharing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>分享中...</span>
            </>
          ) : (
            <>
              <span>📤</span>
              <span>分享給 LINE 好友</span>
            </>
          )}
        </button>

        <button
          onClick={handleCopyLink}
          className="w-full px-4 py-3 bg-white border-2 border-green-500 text-green-600 rounded-lg font-semibold hover:bg-green-50 transition flex items-center justify-center space-x-2"
        >
          <span>🔗</span>
          <span>{copySuccess ? '✅ 已複製！' : '複製邀請連結'}</span>
        </button>
      </div>

      {/* 說明文字 */}
      <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
        <p className="text-xs text-yellow-800">
          💡 邀請好友成功加入，你和好友都能獲得 10 點獎勵！
        </p>
      </div>
    </div>
  );
}
