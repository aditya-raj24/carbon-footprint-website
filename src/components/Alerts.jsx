import React from 'react';
import { Bell, CheckCircle, AlertTriangle, Info, Award, X } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Alerts = () => {
  const { state, markAlertAsRead, addAlert } = useApp();
  const unreadAlerts = state.alerts.filter(alert => !alert.isRead);
  const readAlerts = state.alerts.filter(alert => alert.isRead);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'achievement':
        return <Award className="h-5 w-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      case 'reminder':
        return <Bell className="h-5 w-5 text-blue-600" />;
      default:
        return <Info className="h-5 w-5 text-gray-600" />;
    }
  };

  const getAlertStyle = (type, isRead) => {
    const baseStyle = isRead ? 'bg-gray-50 border-gray-200' : 'bg-white border-l-4';
    
    switch (type) {
      case 'achievement':
        return `${baseStyle} ${!isRead ? 'border-l-green-500' : ''}`;
      case 'warning':
        return `${baseStyle} ${!isRead ? 'border-l-yellow-500' : ''}`;
      case 'reminder':
        return `${baseStyle} ${!isRead ? 'border-l-blue-500' : ''}`;
      default:
        return `${baseStyle} ${!isRead ? 'border-l-gray-500' : ''}`;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  const markAllAsRead = () => {
    unreadAlerts.forEach(alert => markAlertAsRead(alert.id));
  };

  const addSampleAlerts = () => {
    const sampleAlerts = [
      {
        type: 'tip',
        title: 'Eco Tip',
        message: 'Consider using public transport tomorrow to reduce your carbon footprint!',
        isRead: false,
        priority: 'low'
      },
      {
        type: 'warning',
        title: 'High Emissions',
        message: 'Your emissions this week are 20% higher than usual. Consider reviewing your activities.',
        isRead: false,
        priority: 'medium'
      },
      {
        type: 'achievement',
        title: 'Goal Progress',
        message: 'Great job! You\'ve reached 75% of your monthly reduction goal.',
        isRead: false,
        priority: 'high'
      }
    ];

    sampleAlerts.forEach(alert => addAlert(alert));
  };

  const AlertCard = ({ alert, isRead }) => (
    <div className={`p-4 rounded-lg border shadow-sm hover:shadow-md transition-shadow duration-200 ${getAlertStyle(alert.type, isRead)}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <div className="flex-shrink-0 mt-0.5">
            {getAlertIcon(alert.type)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className={`text-sm font-medium ${isRead ? 'text-gray-600' : 'text-gray-900'}`}>
                {alert.title}
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500">
                  {formatDate(alert.createdAt)}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  alert.priority === 'high' ? 'bg-red-100 text-red-800' :
                  alert.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {alert.priority}
                </span>
              </div>
            </div>
            <p className={`text-sm mt-1 ${isRead ? 'text-gray-500' : 'text-gray-700'}`}>
              {alert.message}
            </p>
          </div>
        </div>
        {!isRead && (
          <button
            onClick={() => markAlertAsRead(alert.id)}
            className="ml-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            title="Mark as read"
          >
            <CheckCircle className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Alerts & Notifications</h1>
          <p className="text-gray-600 mt-2">Stay updated with your environmental progress</p>
        </div>
        <div className="flex space-x-3">
          {state.alerts.length === 0 && (
            <button
              onClick={addSampleAlerts}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
            >
              Add Sample Alerts
            </button>
          )}
          {unreadAlerts.length > 0 && (
            <button
              onClick={markAllAsRead}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors duration-200"
            >
              Mark All Read
            </button>
          )}
        </div>
      </div>

      {state.alerts.length === 0 ? (
        <div className="text-center py-12">
          <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No alerts yet</h3>
          <p className="text-gray-600 mb-4">You'll receive notifications about your environmental progress here</p>
          <button
            onClick={addSampleAlerts}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors duration-200"
          >
            View Sample Alerts
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {unreadAlerts.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Unread ({unreadAlerts.length})
                </h2>
              </div>
              <div className="space-y-3">
                {unreadAlerts.map((alert) => (
                  <AlertCard key={alert.id} alert={alert} isRead={false} />
                ))}
              </div>
            </div>
          )}

          {readAlerts.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Read ({readAlerts.length})
              </h2>
              <div className="space-y-3">
                {readAlerts.slice(0, 10).map((alert) => (
                  <AlertCard key={alert.id} alert={alert} isRead={true} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Alerts;