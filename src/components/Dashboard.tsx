import React, { useMemo } from 'react';
import { DashboardStats } from '@/types';
import { FiCheckCircle, FiBook, FiUsers, FiAward, FiTrendingUp } from 'react-icons/fi';

interface DashboardProps {
  stats: DashboardStats;
  className?: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, className = '' }) => {
  const completionPercentage = useMemo(() => {
    return Math.round((stats.topicsCompleted / stats.totalTopics) * 100);
  }, [stats.topicsCompleted, stats.totalTopics]);

  const StatCard = ({ icon: Icon, label, value, subtext, color }: any) => (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
          {subtext && <p className="text-gray-500 text-sm mt-1">{subtext}</p>}
        </div>
        <div className={`${color} p-3 rounded-full text-white text-2xl`}>
          <Icon />
        </div>
      </div>
    </div>
  );

  return (
    <div className={`space-y-8 ${className}`}>
      {/* Overall Progress */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg p-8 text-white">
        <h2 className="text-3xl font-bold mb-4">Your Learning Progress</h2>
        <div className="flex items-center gap-6">
          <div className="flex-1">
            <div className="mb-2">
              <span className="text-2xl font-bold">{completionPercentage}%</span>
              <span className="text-blue-100 ml-2">Complete</span>
            </div>
            <div className="w-full bg-blue-400 rounded-full h-4">
              <div
                className="bg-white h-4 rounded-full transition-all duration-300"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
            <p className="text-blue-100 text-sm mt-2">
              {stats.topicsCompleted} of {stats.totalTopics} topics completed
            </p>
          </div>
          <div className="text-5xl">
            {completionPercentage === 100 ? '🎉' : completionPercentage >= 75 ? '🌟' : '📚'}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          icon={FiCheckCircle}
          label="Topics Completed"
          value={stats.topicsCompleted}
          subtext={`of ${stats.totalTopics} topics`}
          color="bg-green-500"
        />
        <StatCard
          icon={FiAward}
          label="Average Quiz Score"
          value={`${stats.averageQuizScore}%`}
          subtext="Based on all attempts"
          color="bg-blue-500"
        />
        <StatCard
          icon={FiBook}
          label="Activities Completed"
          value={stats.activitiesCompleted}
          subtext="Interactive learning"
          color="bg-purple-500"
        />
        <StatCard
          icon={FiUsers}
          label="Learning Objects Created"
          value={stats.learningObjectsCreated}
          subtext="Your created objects"
          color="bg-pink-500"
        />
        <StatCard
          icon={FiTrendingUp}
          label="Study Time"
          value={`${Math.round(stats.totalLearningTime / 60)}h`}
          subtext={`${stats.totalLearningTime} minutes`}
          color="bg-orange-500"
        />
        <StatCard
          icon={FiBook}
          label="Creative Works"
          value={stats.postersCreated + stats.mindMapsCreated}
          subtext={`${stats.postersCreated} posters, ${stats.mindMapsCreated} mind maps`}
          color="bg-indigo-500"
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Quick Stats</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600">Posters Created</span>
            <span className="font-bold text-gray-800">{stats.postersCreated}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600">Mind Maps Created</span>
            <span className="font-bold text-gray-800">{stats.mindMapsCreated}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-gray-600">Total Learning Time</span>
            <span className="font-bold text-gray-800">
              {Math.floor(stats.totalLearningTime / 3600)}h {Math.floor((stats.totalLearningTime % 3600) / 60)}m
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
