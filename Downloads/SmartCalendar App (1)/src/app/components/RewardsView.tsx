import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Star, Gift, Trophy, Plus, CheckCircle2, Clock } from 'lucide-react';
import { translations, Language } from '../utils/translations';

interface RewardsViewProps {
  currentUser: any;
  familyMembers: any[];
  language: Language;
}

// Mock rewards data
const mockRewards = [
  {
    id: '1',
    title: '去游乐园玩',
    description: '全家一起去游乐园玩一天',
    cost: 50,
    icon: '🎡',
    category: 'family'
  },
  {
    id: '2',
    title: '新玩具',
    description: '可以选择一个喜欢的玩具',
    cost: 30,
    icon: '🎁',
    category: 'toy'
  },
  {
    id: '3',
    title: '电影票',
    description: '看一场最新电影',
    cost: 20,
    icon: '🎬',
    category: 'entertainment'
  },
  {
    id: '4',
    title: '冰淇淋',
    description: '吃一次冰淇淋',
    cost: 10,
    icon: '🍦',
    category: 'food'
  },
  {
    id: '5',
    title: '额外游戏时间',
    description: '多玩30分钟游戏',
    cost: 15,
    icon: '🎮',
    category: 'entertainment'
  },
  {
    id: '6',
    title: '晚睡30分钟',
    description: '周末可以晚睡30分钟',
    cost: 25,
    icon: '🌙',
    category: 'privilege'
  },
];

// Mock redemption history
const mockHistory = [
  {
    id: 'h1',
    rewardTitle: '冰淇淋',
    cost: 10,
    date: '2024-12-15',
    status: 'completed',
    memberId: '3'
  },
  {
    id: 'h2',
    rewardTitle: '电影票',
    cost: 20,
    date: '2024-12-10',
    status: 'completed',
    memberId: '4'
  },
  {
    id: 'h3',
    rewardTitle: '额外游戏时间',
    cost: 15,
    date: '2024-12-08',
    status: 'completed',
    memberId: '3'
  },
];

export function RewardsView({ currentUser, familyMembers, language }: RewardsViewProps) {
  const [selectedReward, setSelectedReward] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'rewards' | 'history'>('rewards');

  const t = translations[language];

  const canAfford = (cost: number) => {
    if (currentUser.role === 'child') {
      return currentUser.stars >= cost;
    }
    return false;
  };

  const handleRedeem = (rewardId: string, cost: number) => {
    if (canAfford(cost)) {
      alert(`成功兑换奖励！消耗 ${cost} 星星`);
      // In real app, would update state here
    }
  };

  // Get member history
  const userHistory = currentUser.role === 'parent' 
    ? mockHistory 
    : mockHistory.filter(h => h.memberId === currentUser.id);

  return (
    <div className="space-y-4">
      {/* Stats Card */}
      <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl flex items-center justify-center shadow-lg">
                <Star className="w-8 h-8 text-white fill-current" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t.myStars}</p>
                {currentUser.role === 'child' ? (
                  <p className="text-3xl font-bold text-yellow-600">{currentUser.stars}</p>
                ) : (
                  <p className="text-sm text-gray-500">{t.parentAccount}</p>
                )}
              </div>
            </div>

            {currentUser.role === 'child' && (
              <div className="text-right">
                <p className="text-xs text-gray-500">{t.weeklyEarned}</p>
                <div className="flex items-center gap-1 justify-end">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-yellow-600">+12</span>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button
          variant={viewMode === 'rewards' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setViewMode('rewards')}
          className="gap-2"
        >
          <Gift className="w-4 h-4" />
          {t.rewardStore}
        </Button>
        <Button
          variant={viewMode === 'history' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setViewMode('history')}
          className="gap-2"
        >
          <Clock className="w-4 h-4" />
          {t.redemptionHistory}
        </Button>
      </div>

      {/* Rewards Grid */}
      {viewMode === 'rewards' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mockRewards.map(reward => {
            const affordable = canAfford(reward.cost);
            const isChild = currentUser.role === 'child';

            return (
              <Card 
                key={reward.id}
                className={`hover:shadow-md transition-shadow cursor-pointer ${
                  !affordable && isChild ? 'opacity-50' : ''
                }`}
                onClick={() => setSelectedReward(reward.id)}
              >
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {/* Icon and Title */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="text-4xl mb-2">{reward.icon}</div>
                        <h3 className="font-bold text-lg">{reward.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{reward.description}</p>
                      </div>
                    </div>

                    {/* Cost */}
                    <div className="flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-bold text-lg">{reward.cost}</span>
                        <span className="text-sm text-gray-500">{t.stars}</span>
                      </div>

                      {isChild && (
                        affordable ? (
                          <Button 
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRedeem(reward.id, reward.cost);
                            }}
                          >
                            {t.redeem}
                          </Button>
                        ) : (
                          <Badge variant="secondary">
                            {t.stillNeed} {reward.cost - currentUser.stars}
                          </Badge>
                        )
                      )}
                    </div>

                    {/* Progress bar for child */}
                    {isChild && !affordable && (
                      <Progress 
                        value={(currentUser.stars / reward.cost) * 100} 
                        className="h-2"
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* History View */}
      {viewMode === 'history' && (
        <div className="space-y-3">
          {userHistory.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-gray-500">
                <Gift className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>{t.noRedemptionHistory}</p>
              </CardContent>
            </Card>
          ) : (
            userHistory.map(item => {
              const member = familyMembers.find(m => m.id === item.memberId);
              return (
                <Card key={item.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">{item.rewardTitle}</p>
                          <div className="flex items-center gap-2 mt-1">
                            {currentUser.role === 'parent' && member && (
                              <Badge variant="outline" className="text-xs gap-1">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: member.color }} />
                                {member.name}
                              </Badge>
                            )}
                            <span className="text-sm text-gray-500">{item.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-gray-600">
                          <Star className="w-4 h-4 fill-gray-400 text-gray-400" />
                          <span className="font-medium">-{item.cost}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      )}

      {/* Leaderboard for Parents */}
      {currentUser.role === 'parent' && viewMode === 'rewards' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              {t.leaderboard}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {familyMembers
              .filter(m => m.role === 'child')
              .sort((a, b) => (b.stars || 0) - (a.stars || 0))
              .map((member, index) => (
                <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                      index === 0 ? 'bg-yellow-400' : index === 1 ? 'bg-gray-400' : 'bg-orange-400'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: member.color }} />
                      <span className="font-medium">{member.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold">{member.stars}</span>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>
      )}

      {/* Add Reward Button (Parent Only) */}
      {currentUser.role === 'parent' && viewMode === 'rewards' && (
        <Button className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg">
          <Plus className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
}