import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Leaf, 
  Target,
  Calendar,
  Award
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Dashboard = () => {
  const { state, getDashboardData } = useApp();
  const dashboardData = getDashboardData();
  const activeGoals = state.goals.filter(goal => goal.isActive);
  const recentEntries = state.entries.slice(-5).reverse();

  const StatCard = ({ title, value, icon, trend, trendUp }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {trend && (
            <div className={`flex items-center mt-2 text-sm ${
              trendUp ? 'text-red-600' : 'text-green-600'
            }`}>
              {trendUp ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
              {trend}
            </div>
          )}
        </div>
        <div className="text-emerald-600">
          {icon}
        </div>
      </div>
    </div>
  );

  const CategoryChart = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Emissions by Category</h3>
      <div className="space-y-4">
        {dashboardData.categoryBreakdown.map((category, index) => (
          <div key={category.category} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${
                ['bg-emerald-500', 'bg-blue-500', 'bg-orange-500', 'bg-purple-500'][index % 4]
              }`} />
              <span className="text-sm font-medium text-gray-700">{category.category}</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    ['bg-emerald-500', 'bg-blue-500', 'bg-orange-500', 'bg-purple-500'][index % 4]
                  }`}
                  style={{ width: `${category.percentage}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 w-12 text-right">
                {category.emissions.toFixed(1)} kg
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const WeeklyTrendChart = () => {
    const maxEmissions = Math.max(...dashboardData.weeklyTrend.map(d => d.emissions));
    
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Trend</h3>
        <div className="flex items-end justify-between h-32 space-x-2">
          {dashboardData.weeklyTrend.map((day, index) => (
            <div key={day.day} className="flex flex-col items-center flex-1">
              <div 
                className="bg-emerald-500 rounded-t w-full transition-all duration-300 hover:bg-emerald-600"
                style={{ 
                  height: maxEmissions > 0 ? `${(day.emissions / maxEmissions) * 100}%` : '2px',
                  minHeight: '2px'
                }}
              />
              <span className="text-xs text-gray-600 mt-2">{day.day}</span>
              <span className="text-xs text-gray-500">{day.emissions.toFixed(1)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Track your carbon footprint and environmental impact</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Emissions"
          value={`${dashboardData.totalEmissions.toFixed(1)} kg`}
          icon={<Leaf className="h-8 w-8" />}
          trend="12% from last month"
          trendUp={false}
        />
        <StatCard
          title="Active Goals"
          value={activeGoals.length.toString()}
          icon={<Target className="h-8 w-8" />}
        />
        <StatCard
          title="Entries This Month"
          value={state.entries.filter(entry => {
            const entryDate = new Date(entry.date);
            const now = new Date();
            return entryDate.getMonth() === now.getMonth() && entryDate.getFullYear() === now.getFullYear();
          }).length.toString()}
          icon={<Calendar className="h-8 w-8" />}
        />
        <StatCard
          title="Eco Score"
          value="B+"
          icon={<Award className="h-8 w-8" />}
          trend="Improved"
          trendUp={false}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <CategoryChart />
        <WeeklyTrendChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-3">
            {recentEntries.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900 capitalize">{entry.type}</p>
                  <p className="text-xs text-gray-600">{entry.category} • {new Date(entry.date).toLocaleDateString()}</p>
                </div>
                <span className="text-sm font-semibold text-red-600">
                  +{entry.emissions.toFixed(1)} kg CO₂
                </span>
              </div>
            ))}
            {recentEntries.length === 0 && (
              <p className="text-gray-500 text-center py-4">No recent activities</p>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Goals</h3>
          <div className="space-y-3">
            {activeGoals.slice(0, 3).map((goal) => (
              <div key={goal.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-900">{goal.title}</p>
                  <span className="text-xs text-gray-600">{goal.currentProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${goal.currentProgress}%` }}
                  />
                </div>
              </div>
            ))}
            {activeGoals.length === 0 && (
              <p className="text-gray-500 text-center py-4">No active goals</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;