import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { userId } = req.query;

  if (!userId || typeof userId !== 'string') {
    return res.status(400).json({ error: 'Invalid userId' });
  }

  try {
    // 查詢該使用者邀請的人數
    // const count = await db.referral.count({
    //   where: { inviterUserId: userId }
    // });

    const count = Math.floor(Math.random() * 10); // 示例資料

    res.status(200).json({ count });
  } catch (error) {
    console.error('查詢失敗', error);
    res.status(500).json({ error: 'Failed to get count' });
  }
}
