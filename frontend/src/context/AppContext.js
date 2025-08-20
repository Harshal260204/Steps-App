import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiService from '../services/ApiService';

// Initial state
const initialState = {
  user: null,
  steps: 0,
  dailyGoal: 10000,
  notificationsEnabled: true,
  startTime: '09:00',
  endTime: '20:00',
  userId: null,
};

// Action types
const ACTIONS = {
  SET_USER: 'SET_USER',
  SET_STEPS: 'SET_STEPS',
  ADD_STEPS: 'ADD_STEPS',
  SET_DAILY_GOAL: 'SET_DAILY_GOAL',
  SET_NOTIFICATIONS: 'SET_NOTIFICATIONS',
  SET_TIME_WINDOW: 'SET_TIME_WINDOW',
  RESET_STEPS: 'RESET_STEPS',
  SET_USER_ID: 'SET_USER_ID',
};

// Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_USER:
      return { ...state, user: action.payload };
    case ACTIONS.SET_STEPS:
      return { ...state, steps: action.payload };
    case ACTIONS.ADD_STEPS:
      return { ...state, steps: state.steps + action.payload };
    case ACTIONS.SET_DAILY_GOAL:
      return { ...state, dailyGoal: action.payload };
    case ACTIONS.SET_NOTIFICATIONS:
      return { ...state, notificationsEnabled: action.payload };
    case ACTIONS.SET_TIME_WINDOW:
      return { 
        ...state, 
        startTime: action.payload.startTime,
        endTime: action.payload.endTime,
      };
    case ACTIONS.RESET_STEPS:
      return { ...state, steps: 0 };
    case ACTIONS.SET_USER_ID:
      return { ...state, userId: action.payload };
    default:
      return state;
  }
};

// Create context
const AppContext = createContext();

// Provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [loading, setLoading] = useState(true);

  // Load saved data on app start
  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Load user ID from AsyncStorage
      const userId = await AsyncStorage.getItem('userId');
      if (userId) {
        dispatch({ type: ACTIONS.SET_USER_ID, payload: userId });
        
        // Fetch user data from backend
        try {
          const user = await ApiService.getUser(userId);
          dispatch({ type: ACTIONS.SET_USER, payload: user });
          
          // Update local state with user preferences
          if (user.dailyGoal) {
            dispatch({ type: ACTIONS.SET_DAILY_GOAL, payload: user.dailyGoal });
          }
          
          if (user.notificationSettings) {
            dispatch({ 
              type: ACTIONS.SET_NOTIFICATIONS, 
              payload: user.notificationSettings.enabled 
            });
            
            if (user.notificationSettings.startTime && user.notificationSettings.endTime) {
              dispatch({ 
                type: ACTIONS.SET_TIME_WINDOW, 
                payload: { 
                  startTime: user.notificationSettings.startTime,
                  endTime: user.notificationSettings.endTime
                }
              });
            }
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      }
      
      // Load other saved data
      const savedState = await AsyncStorage.getItem('appState');
      if (savedState) {
        const parsedState = JSON.parse(savedState);
        // Update state with saved data
        if (parsedState.steps !== undefined) {
          dispatch({ type: ACTIONS.SET_STEPS, payload: parsedState.steps });
        }
      }
    } catch (error) {
      console.error('Error initializing app:', error);
    } finally {
      setLoading(false);
    }
  };

  // Save data when it changes
  useEffect(() => {
    saveData();
  }, [state]);

  const saveData = async () => {
    try {
      // Save app state
      await AsyncStorage.setItem('appState', JSON.stringify({
        steps: state.steps,
        dailyGoal: state.dailyGoal,
        notificationsEnabled: state.notificationsEnabled,
        startTime: state.startTime,
        endTime: state.endTime,
      }));
      
      // Save user data to backend if user exists
      if (state.userId && state.user) {
        try {
          await ApiService.updateUser(state.userId, {
            ...state.user,
            dailyGoal: state.dailyGoal,
            notificationSettings: {
              enabled: state.notificationsEnabled,
              startTime: state.startTime,
              endTime: state.endTime,
            }
          });
        } catch (error) {
          console.error('Error saving user data:', error);
        }
      }
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  // Sync steps with backend
  useEffect(() => {
    if (state.userId && state.steps > 0) {
      syncStepsWithBackend();
    }
  }, [state.steps, state.userId]);

  const syncStepsWithBackend = async () => {
    try {
      // Check if we already have steps recorded for today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      // In a real app, you would check if steps for today already exist
      // and update them instead of creating new records
      await ApiService.addSteps({
        userId: state.userId,
        steps: state.steps,
        date: new Date(),
      });
    } catch (error) {
      console.error('Error syncing steps with backend:', error);
    }
  };

  // Action creators
  const setUser = (user) => dispatch({ type: ACTIONS.SET_USER, payload: user });
  const setSteps = (steps) => dispatch({ type: ACTIONS.SET_STEPS, payload: steps });
  const addSteps = (steps) => dispatch({ type: ACTIONS.ADD_STEPS, payload: steps });
  const setDailyGoal = (goal) => dispatch({ type: ACTIONS.SET_DAILY_GOAL, payload: goal });
  const setNotifications = (enabled) => dispatch({ type: ACTIONS.SET_NOTIFICATIONS, payload: enabled });
  const setTimeWindow = (startTime, endTime) => 
    dispatch({ type: ACTIONS.SET_TIME_WINDOW, payload: { startTime, endTime } });
  const resetSteps = () => dispatch({ type: ACTIONS.RESET_STEPS });
  const setUserId = (userId) => dispatch({ type: ACTIONS.SET_USER_ID, payload: userId });

  // Create user
  const createUser = async (userData) => {
    try {
      const user = await ApiService.createUser(userData);
      dispatch({ type: ACTIONS.SET_USER, payload: user });
      dispatch({ type: ACTIONS.SET_USER_ID, payload: user._id });
      return user;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  };

  if (loading) {
    return null; // Or a loading spinner component
  }

  return (
    <AppContext.Provider value={{
      ...state,
      setUser,
      setSteps,
      addSteps,
      setDailyGoal,
      setNotifications,
      setTimeWindow,
      resetSteps,
      setUserId,
      createUser,
    }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};