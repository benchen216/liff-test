import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { inviteeUserId, referralCode } = req.body;

  try {
    // 1. 解碼邀請碼找到邀請人
    const inviterUserId = atob(referralCode); // 簡化示例

    // 2. 檢查是否已經接受過此邀請
    // const existing = await db.referral.findFirst({
    //   where: { inviteeUserId, inviterUserId }
    // });
    // if (existing) {
    //   return res.status(400).json({ error: 'Already accepted' });
    // }

    // 3. 建立邀請關係
    // await db.referral.create({
    //   inviterUserId,
    //   inviteeUserId,
    //   createdAt: new Date(),
    // });

    // 4. 發送獎勵給雙方
    const reward = 10;
    // await giveReward(inviterUserId, reward);
    // await giveReward(inviteeUserId, reward);

    console.log('邀請接受成功:', { inviterUserId, inviteeUserId, reward });

    res.status(200).json({
      success: true,
      reward,
      message: '歡迎加入！',
    });
  } catch (error) {
    console.error('處理邀請失敗', error);
    res.status(500).json({ error: 'Failed to accept invite' });
  }
}
