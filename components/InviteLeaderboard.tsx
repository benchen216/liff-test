import { useEffect, useState } from 'react';

interface LeaderboardEntry {
  rank: number;
  displayName: string;
  inviteCount: number;
  isCurrentUser: boolean;
}

export default function InviteLeaderboard({ currentUserId }: { currentUserId: string }) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    loadLeaderboard();
  }, [currentUserId]);

  const loadLeaderboard = async () => {
    try {
      const response = await fetch(`/api/invite/leaderboard?userId=${currentUserId}`);
      const data = await response.json();
      setLeaderboard(data.leaderboard);
    } catch (error) {
      console.error('載入排行榜失敗', error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">🏆 邀請排行榜</h2>

      <div className="space-y-2">
        {leaderboard.map((entry) => (
          <div
            key={entry.rank}
            className={`flex items-center justify-between p-3 rounded-lg ${
              entry.isCurrentUser
                ? 'bg-green-50 border-2 border-green-500'
                : 'bg-gray-50'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">
                {entry.rank === 1
                  ? '🥇'
                  : entry.rank === 2
                  ? '🥈'
                  : entry.rank === 3
                  ? '🥉'
                  : `#${entry.rank}`}
              </span>
              <div>
                <p className="font-semibold text-gray-800">
                  {entry.displayName}
                  {entry.isCurrentUser && (
                    <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded">
                      你
                    </span>
                  )}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-green-600">{entry.inviteCount}</p>
              <p className="text-xs text-gray-500">邀請數</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
