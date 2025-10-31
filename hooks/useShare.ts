import { useState } from 'react';
import liff from '@line/liff';

export const useShare = () => {
  const [isSharing, setIsSharing] = useState(false);

  const shareInvite = async (inviteCode?: string) => {
    // 檢查是否在 LINE 內
    if (!liff.isInClient()) {
      alert('此功能僅在 LINE 應用程式中可用');
      return false;
    }

    // 檢查 API 是否可用
    if (!liff.isApiAvailable('shareTargetPicker')) {
      alert('您的 LINE 版本不支援此功能，請更新至最新版本');
      return false;
    }

    setIsSharing(true);

    try {
      const liffId = process.env.NEXT_PUBLIC_LIFF_ID;
      const inviteUrl = inviteCode
        ? `https://liff.line.me/${liffId}?ref=${inviteCode}`
        : `https://liff.line.me/${liffId}`;

      const result = await liff.shareTargetPicker([
        {
          type: 'text',
          text: `🎉 邀請你一起加入！\n點擊連結立即開始：\n${inviteUrl}`,
        },
      ]);

      if (result) {
        console.log('分享成功');
        return true;
      } else {
        console.log('使用者取消分享');
        return false;
      }
    } catch (error) {
      console.error('分享失敗', error);
      alert('分享失敗，請稍後再試');
      return false;
    } finally {
      setIsSharing(false);
    }
  };

  return { shareInvite, isSharing };
};
