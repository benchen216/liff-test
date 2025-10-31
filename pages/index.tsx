import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useLiff } from '../hooks/useLiff';
import InviteSection from '../components/InviteSection';
import InviteLeaderboard from '../components/InviteLeaderboard';

export default function Home() {
  const router = useRouter();
  const { isLoggedIn, profile, isLiffReady, error, logout, sendMessage, closeWindow } = useLiff();
  const [message, setMessage] = useState('');
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [showInviteSuccess, setShowInviteSuccess] = useState(false);

  useEffect(() => {
    if (isLiffReady && router.isReady) {
      // 從 URL 取得邀請碼
      const { ref } = router.query;

      if (ref && typeof ref === 'string') {
        setReferralCode(ref);
        handleReferral(ref);
      }
    }
  }, [isLiffReady, router.isReady, router.query]);

  const handleReferral = async (code: string) => {
    if (!profile?.userId) return;

    try {
      // 記錄邀請關係到後端
      const response = await fetch('/api/invite/accept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inviteeUserId: profile.userId,
          referralCode: code,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // 顯示歡迎訊息
        setShowInviteSuccess(true);
        setTimeout(() => setShowInviteSuccess(false), 5000);

        // 清除 URL 參數
        router.replace('/', undefined, { shallow: true });
      }
    } catch (error) {
      console.error('處理邀請失敗', error);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center p-6">
          <h1 className="text-2xl font-bold text-red-600 mb-4">錯誤</h1>
          <p className="text-gray-700">{error}</p>
        </div>
      </div>
    );
  }

  if (!isLiffReady) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600">載入中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-6">
      <div className="max-w-md mx-auto">
        {/* Referral Success Banner */}
        {showInviteSuccess && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4 rounded-lg">
            <p className="text-green-800 font-semibold">
              🎁 你是透過好友邀請加入的！已為你發送新人獎勵 10 點
            </p>
          </div>
        )}

        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">LINE LIFF Demo</h1>

          {isLoggedIn && profile && (
            <div className="flex items-center space-x-4">
              {profile.pictureUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.pictureUrl}
                  alt="Profile"
                  className="w-16 h-16 rounded-full"
                />
              )}
              <div>
                <p className="font-semibold text-gray-800">{profile.displayName}</p>
                <p className="text-sm text-gray-500">{profile.userId}</p>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">功能測試</h2>

          <div className="space-y-4">
            {/* Send Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                發送訊息到聊天室
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="輸入訊息..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button
                  onClick={() => sendMessage(message)}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                >
                  發送
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => sendMessage('Hello from LIFF!')}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                快速發送
              </button>
              <button
                onClick={closeWindow}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
              >
                關閉視窗
              </button>
            </div>

            <button
              onClick={logout}
              className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              登出
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800">💡 提示：某些功能（如發送訊息）僅在 LINE 應用程式內可用</p>
        </div>

        {/* Invite Section */}
        {isLoggedIn && profile && <InviteSection />}

        {/* Leaderboard */}
        {isLoggedIn && profile && (
          <div className="mt-6">
            <InviteLeaderboard currentUserId={profile.userId} />
          </div>
        )}
      </div>
    </div>
  );
}
