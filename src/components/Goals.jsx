import React, { useState } from 'react';
import { Plus, Target, Calendar, CheckCircle, Circle, Trash2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Goals = () => {
  const { state, addGoal, updateGoal } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetReduction: '',
    deadline: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    addGoal({
      title: formData.title,
      description: formData.description,
      targetReduction: parseInt(formData.targetReduction),
      deadline: formData.deadline,
      isActive: true
    });

    setFormData({ title: '', description: '', targetReduction: '', deadline: '' });
    setShowForm(false);
  };

  const toggleGoalStatus = (goalId) => {
    const goal = state.goals.find(g => g.id === goalId);
    if (goal) {
      updateGoal(goalId, { isActive: !goal.isActive });
    }
  };

  const updateProgress = (goalId, progress) => {
    updateGoal(goalId, { currentProgress: Math.min(100, Math.max(0, progress)) });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (deadline) => {
    return new Date(deadline) < new Date();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Goals</h1>
          <p className="text-gray-600 mt-2">Set and track your carbon reduction goals</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors duration-200 flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Goal</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Create New Goal</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Goal Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="e.g., Reduce car usage by 30%"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Reduction (%)
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={formData.targetReduction}
                  onChange={(e) => setFormData({ ...formData, targetReduction: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="25"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                rows={3}
                placeholder="Describe your goal and how you plan to achieve it..."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Deadline
              </label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors duration-200"
              >
                Create Goal
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-400 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.goals.map((goal) => (
          <div key={goal.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleGoalStatus(goal.id)}
                  className={`transition-colors duration-200 ${
                    goal.isActive ? 'text-emerald-600' : 'text-gray-400'
                  }`}
                >
                  {goal.isActive ? <CheckCircle className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                </button>
                <Target className="h-5 w-5 text-emerald-600" />
              </div>
              <div className="flex items-center space-x-1">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  isOverdue(goal.deadline) && goal.isActive
                    ? 'bg-red-100 text-red-800'
                    : goal.currentProgress === 100
                    ? 'bg-green-100 text-green-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {goal.currentProgress === 100 ? 'Completed' : 
                   isOverdue(goal.deadline) && goal.isActive ? 'Overdue' : 'Active'}
                </span>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">{goal.title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{goal.description}</p>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Progress</span>
                <span className="text-sm text-gray-600">{goal.currentProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${goal.currentProgress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Due: {formatDate(goal.deadline)}</span>
              </div>
              <span className="font-medium">{goal.targetReduction}% reduction</span>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="range"
                min="0"
                max="100"
                value={goal.currentProgress}
                onChange={(e) => updateProgress(goal.id, parseInt(e.target.value))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <button
                onClick={() => updateGoal(goal.id, { isActive: false })}
                className="text-gray-400 hover:text-red-600 transition-colors duration-200"
                title="Delete goal"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}

        {state.goals.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-gray-500">
            <Target className="h-12 w-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No goals yet</h3>
            <p className="text-center mb-4">Start setting carbon reduction goals to track your progress</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors duration-200"
            >
              Create Your First Goal
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Goals;