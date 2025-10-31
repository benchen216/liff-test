import { useEffect, useState } from 'react';
import liff from '@line/liff';

export const useLiff = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [isLiffReady, setIsLiffReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initLiff = async () => {
      try {
        const liffId = process.env.NEXT_PUBLIC_LIFF_ID;
        if (!liffId) {
          throw new Error('LIFF ID is not set');
        }

        await liff.init({ liffId });
        setIsLiffReady(true);

        if (liff.isLoggedIn()) {
          setIsLoggedIn(true);
          const userProfile = await liff.getProfile();
          setProfile(userProfile);
        } else {
          liff.login();
        }
      } catch (err: any) {
        console.error('LIFF initialization failed', err);
        setError(err?.message ?? String(err));
      }
    };

    initLiff();
  }, []);

  const logout = () => {
    if (liff.isLoggedIn && liff.isLoggedIn()) {
      liff.logout();
      setIsLoggedIn(false);
      setProfile(null);
    }
  };

  const sendMessage = async (text: string) => {
    // if (!liff.isInClient()) {
    //   alert('此功能僅在 LINE 應用程式中可用');
    //   return;
    // }

    try {
      await liff.sendMessages([
        {
          type: 'text',
          text: text,
        },
      ]);
      alert('訊息已發送！');
    } catch (err) {
      console.error('發送訊息失敗', err);
    }
  };

  const closeWindow = () => {
    liff.closeWindow();
  };

  return {
    isLoggedIn,
    profile,
    isLiffReady,
    error,
    logout,
    sendMessage,
    closeWindow,
    liff,
  };
};
