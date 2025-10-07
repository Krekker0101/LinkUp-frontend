import React from 'react';
import { Trophy, Star, Target, Award } from 'lucide-react';

export const AchievementsPage: React.FC = () => {
  const achievements = [
    {
      id: 1,
      name: 'First Message',
      description: 'Send your first message',
      icon: '💬',
      points: 10,
      completed: true,
      rarity: 'common',
    },
    {
      id: 2,
      name: 'Chat Master',
      description: 'Send 100 messages',
      icon: '🎯',
      points: 50,
      completed: true,
      rarity: 'rare',
    },
    {
      id: 3,
      name: 'Social Butterfly',
      description: 'Join 10 different rooms',
      icon: '🦋',
      points: 100,
      completed: false,
      rarity: 'epic',
    },
    {
      id: 4,
      name: 'Legendary Chatter',
      description: 'Send 1000 messages',
      icon: '👑',
      points: 500,
      completed: false,
      rarity: 'legendary',
    },
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-secondary-600';
      case 'rare': return 'text-primary-600';
      case 'epic': return 'text-purple-600';
      case 'legendary': return 'text-warning-600';
      default: return 'text-secondary-600';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-secondary-900">Achievements</h1>
        <p className="text-secondary-600">Track your progress and unlock rewards</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`card ${achievement.completed ? 'ring-2 ring-success-200' : ''}`}
          >
            <div className="card-body text-center">
              <div className="text-4xl mb-4">{achievement.icon}</div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                {achievement.name}
              </h3>
              <p className="text-secondary-600 mb-4">
                {achievement.description}
              </p>
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${getRarityColor(achievement.rarity)}`}>
                  {achievement.rarity.toUpperCase()}
                </span>
                <span className="text-sm font-medium text-secondary-500">
                  {achievement.points} pts
                </span>
              </div>
              {achievement.completed && (
                <div className="mt-4 flex items-center justify-center text-success-600">
                  <Trophy className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium">Completed!</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
