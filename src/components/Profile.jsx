import React, { useState } from 'react';
import { User, Settings, BarChart3, Calendar, Award, Edit2, Save, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Profile = () => {
  const { state, updateUser, getDashboardData } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: state.user?.name || '',
    email: state.user?.email || ''
  });

  const dashboardData = getDashboardData();
  const memberSince = state.user?.joinDate ? new Date(state.user.joinDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long'
  }) : '';

  const handleSave = () => {
    if (state.user) {
      updateUser({
        name: formData.name,
        email: formData.email
      });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: state.user?.name || '',
      email: state.user?.email || ''
    });
    setIsEditing(false);
  };

  const toggleNotifications = () => {
    if (state.user) {
      updateUser({
        preferences: {
          ...state.user.preferences,
          notifications: !state.user.preferences.notifications
        }
      });
    }
  };

  const changeUnits = (units) => {
    if (state.user) {
      updateUser({
        preferences: {
          ...state.user.preferences,
          units
        }
      });
    }
  };

  const getEcoRating = () => {
    if (dashboardData.totalEmissions < 100) return { rating: 'A+', color: 'text-green-600', bg: 'bg-green-100' };
    if (dashboardData.totalEmissions < 200) return { rating: 'A', color: 'text-green-600', bg: 'bg-green-100' };
    if (dashboardData.totalEmissions < 300) return { rating: 'B+', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (dashboardData.totalEmissions < 400) return { rating: 'B', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (dashboardData.totalEmissions < 500) return { rating: 'C+', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { rating: 'C', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const ecoRating = getEcoRating();
  const activeGoals = state.goals.filter(goal => goal.isActive).length;
  const completedGoals = state.goals.filter(goal => goal.currentProgress === 100).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
        <p className="text-gray-600 mt-2">Manage your account and track your environmental impact</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-emerald-600 hover:text-emerald-700 transition-colors duration-200 flex items-center space-x-1"
                >
                  <Edit2 className="h-4 w-4" />
                  <span>Edit</span>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="text-emerald-600 hover:text-emerald-700 transition-colors duration-200 flex items-center space-x-1"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="text-gray-600 hover:text-gray-700 transition-colors duration-200 flex items-center space-x-1"
                  >
                    <X className="h-4 w-4" />
                    <span>Cancel</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{state.user?.name}</h3>
                <p className="text-gray-600">Member since {memberSince}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                ) : (
                  <p className="text-gray-900">{state.user?.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                ) : (
                  <p className="text-gray-900">{state.user?.email}</p>
                )}
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center space-x-2">
              <Settings className="h-5 w-5" />
              <span>Preferences</span>
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Units</label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => changeUnits('metric')}
                    className={`px-4 py-2 rounded-lg border transition-colors duration-200 ${
                      state.user?.preferences.units === 'metric'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Metric (kg, km)
                  </button>
                  <button
                    onClick={() => changeUnits('imperial')}
                    className={`px-4 py-2 rounded-lg border transition-colors duration-200 ${
                      state.user?.preferences.units === 'imperial'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Imperial (lbs, miles)
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Notifications</label>
                    <p className="text-sm text-gray-600">Receive alerts and reminders</p>
                  </div>
                  <button
                    onClick={toggleNotifications}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                      state.user?.preferences.notifications ? 'bg-emerald-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        state.user?.preferences.notifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          {/* Eco Rating */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Eco Rating</span>
            </h3>
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${ecoRating.bg} mb-3`}>
                <span className={`text-2xl font-bold ${ecoRating.color}`}>{ecoRating.rating}</span>
              </div>
              <p className="text-sm text-gray-600">Based on your carbon footprint</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Quick Stats</span>
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Emissions</span>
                <span className="font-semibold text-gray-900">
                  {dashboardData.totalEmissions.toFixed(1)} kg CO₂
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Active Goals</span>
                <span className="font-semibold text-gray-900">{activeGoals}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Completed Goals</span>
                <span className="font-semibold text-gray-900">{completedGoals}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Entries</span>
                <span className="font-semibold text-gray-900">{state.entries.length}</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Activity</span>
            </h3>
            <div className="space-y-3">
              {state.entries.slice(-3).reverse().map((entry) => (
                <div key={entry.id} className="text-sm">
                  <p className="font-medium text-gray-900 capitalize">{entry.type}</p>
                  <p className="text-gray-600">
                    {new Date(entry.date).toLocaleDateString()} • {entry.emissions.toFixed(1)} kg CO₂
                  </p>
                </div>
              ))}
              {state.entries.length === 0 && (
                <p className="text-gray-500 text-sm">No recent activity</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;