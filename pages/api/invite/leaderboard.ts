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
    // 查詢排行榜資料
    // const topUsers = await db.user.findMany({
    //   select: {
    //     lineUserId: true,
    //     displayName: true,
    //     _count: {
    //       select: { invitedUsers: true }
    //     }
    //   },
    //   orderBy: {
    //     invitedUsers: { _count: 'desc' }
    //   },
    //   take: 10
    // });

    // 示例資料
    const mockLeaderboard = [
      { displayName: '小明', inviteCount: 15, lineUserId: 'user1' },
      { displayName: '小華', inviteCount: 12, lineUserId: 'user2' },
      { displayName: '小美', inviteCount: 10, lineUserId: 'user3' },
      { displayName: '大雄', inviteCount: 8, lineUserId: userId },
      { displayName: '靜香', inviteCount: 5, lineUserId: 'user5' },
    ];

    const leaderboard = mockLeaderboard.map((entry, index) => ({
      rank: index + 1,
      displayName: entry.displayName,
      inviteCount: entry.inviteCount,
      isCurrentUser: entry.lineUserId === userId,
    }));

    res.status(200).json({ leaderboard });
  } catch (error) {
    console.error('查詢排行榜失敗', error);
    res.status(500).json({ error: 'Failed to get leaderboard' });
  }
}
