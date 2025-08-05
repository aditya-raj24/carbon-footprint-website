import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext(undefined);

const defaultUser = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  joinDate: '2024-01-15',
  preferences: {
    units: 'metric',
    notifications: true,
    theme: 'light'
  }
};

const initialState = {
  user: defaultUser,
  entries: [],
  goals: [],
  alerts: [],
  currentView: 'dashboard'
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'ADD_ENTRY':
      return { ...state, entries: [...state.entries, action.payload] };
    case 'ADD_GOAL':
      return { ...state, goals: [...state.goals, action.payload] };
    case 'UPDATE_GOAL':
      return {
        ...state,
        goals: state.goals.map(goal =>
          goal.id === action.payload.id ? { ...goal, ...action.payload.updates } : goal
        )
      };
    case 'ADD_ALERT':
      return { ...state, alerts: [action.payload, ...state.alerts] };
    case 'MARK_ALERT_READ':
      return {
        ...state,
        alerts: state.alerts.map(alert =>
          alert.id === action.payload ? { ...alert, isRead: true } : alert
        )
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null
      };
    case 'LOAD_DATA':
      return action.payload;
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const savedData = localStorage.getItem('carbonFootprintData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        dispatch({ type: 'LOAD_DATA', payload: parsedData });
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('carbonFootprintData', JSON.stringify(state));
  }, [state]);

  const setCurrentView = (view) => {
    dispatch({ type: 'SET_VIEW', payload: view });
  };

  const addEntry = (entry) => {
    const newEntry = {
      ...entry,
      id: Date.now().toString()
    };
    dispatch({ type: 'ADD_ENTRY', payload: newEntry });
  };

  const addGoal = (goal) => {
    const newGoal = {
      ...goal,
      id: Date.now().toString(),
      currentProgress: 0,
      createdAt: new Date().toISOString()
    };
    dispatch({ type: 'ADD_GOAL', payload: newGoal });
  };

  const updateGoal = (goalId, updates) => {
    dispatch({ type: 'UPDATE_GOAL', payload: { id: goalId, updates } });
  };

  const addAlert = (alert) => {
    const newAlert = {
      ...alert,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    dispatch({ type: 'ADD_ALERT', payload: newAlert });
  };

  const markAlertAsRead = (alertId) => {
    dispatch({ type: 'MARK_ALERT_READ', payload: alertId });
  };

  const updateUser = (updates) => {
    dispatch({ type: 'UPDATE_USER', payload: updates });
  };

  const getDashboardData = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Calculate total emissions
    const totalEmissions = state.entries.reduce((sum, entry) => sum + entry.emissions, 0);

    // Monthly emissions for the last 6 months
    const monthlyEmissions = [];
    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(currentYear, currentMonth - i, 1);
      const monthName = monthDate.toLocaleDateString('en-US', { month: 'short' });
      const monthEmissions = state.entries
        .filter(entry => {
          const entryDate = new Date(entry.date);
          return entryDate.getMonth() === monthDate.getMonth() && 
                 entryDate.getFullYear() === monthDate.getFullYear();
        })
        .reduce((sum, entry) => sum + entry.emissions, 0);
      
      monthlyEmissions.push({ month: monthName, emissions: monthEmissions });
    }

    // Category breakdown
    const categoryTotals = state.entries.reduce((acc, entry) => {
      acc[entry.category] = (acc[entry.category] || 0) + entry.emissions;
      return acc;
    }, {});

    const categoryBreakdown = Object.entries(categoryTotals).map(([category, emissions]) => ({
      category: category.charAt(0).toUpperCase() + category.slice(1),
      emissions,
      percentage: totalEmissions > 0 ? (emissions / totalEmissions) * 100 : 0
    }));

    // Weekly trend (last 7 days)
    const weeklyTrend = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      const dayEmissions = state.entries
        .filter(entry => {
          const entryDate = new Date(entry.date);
          return entryDate.toDateString() === date.toDateString();
        })
        .reduce((sum, entry) => sum + entry.emissions, 0);
      
      weeklyTrend.push({ day: dayName, emissions: dayEmissions });
    }

    return {
      totalEmissions,
      monthlyEmissions,
      categoryBreakdown,
      weeklyTrend
    };
  };

  const value = {
    state,
    setCurrentView,
    addEntry,
    addGoal,
    updateGoal,
    addAlert,
    markAlertAsRead,
    updateUser,
    getDashboardData
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}