import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { userId, inviteCode, action } = req.body;

  try {
    // 儲存到資料庫（這裡用假資料示意）
    // await db.inviteLog.create({
    //   userId,
    //   inviteCode,
    //   action,
    //   timestamp: new Date(),
    // });

    console.log('記錄分享:', { userId, inviteCode, action });

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('記錄失敗', error);
    res.status(500).json({ error: 'Failed to track invite' });
  }
}
