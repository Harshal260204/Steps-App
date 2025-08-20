import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import { colors } from '../../styles/colors';
import NotificationService from '../services/NotificationService';
import { useApp } from '../context/AppContext';

const SettingsScreen = () => {
  const { dailyGoal, setDailyGoal, notificationsEnabled, setNotifications, setTimeWindow } = useApp();
  const [localDailyGoal, setLocalDailyGoal] = useState(dailyGoal);
  const [localNotificationsEnabled, setLocalNotificationsEnabled] = useState(notificationsEnabled);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('20:00');

  const saveSettings = () => {
    // Update global state
    setDailyGoal(localDailyGoal);
    setNotifications(localNotificationsEnabled);
    setTimeWindow(startTime, endTime);
    
    // Handle notifications
    if (localNotificationsEnabled) {
      // Schedule notifications
      const now = new Date();
      const notificationTime = new Date(now);
      notificationTime.setHours(9, 0, 0, 0); // 9 AM
      
      NotificationService.scheduleNotification({
        title: 'Steps Tracker',
        message: 'Time to take a walk!',
        date: notificationTime,
      });
      
      Alert.alert('Settings Saved', 'Your settings have been saved successfully. Notifications are enabled.');
    } else {
      // Cancel all notifications
      NotificationService.cancelAllNotifications();
      Alert.alert('Settings Saved', 'Your settings have been saved successfully. Notifications are disabled.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      
      <View style={styles.settingItem}>
        <Text style={styles.settingLabel}>Daily Step Goal</Text>
        <View style={styles.goalContainer}>
          <TouchableOpacity 
            style={styles.goalButton}
            onPress={() => setLocalDailyGoal(Math.max(1000, localDailyGoal - 1000))}
          >
            <Text style={styles.goalButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.goalValue}>{localDailyGoal}</Text>
          <TouchableOpacity 
            style={styles.goalButton}
            onPress={() => setLocalDailyGoal(localDailyGoal + 1000)}
          >
            <Text style={styles.goalButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.settingItem}>
        <Text style={styles.settingLabel}>Enable Notifications</Text>
        <Switch
          value={localNotificationsEnabled}
          onValueChange={setLocalNotificationsEnabled}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor={localNotificationsEnabled ? colors.gold : colors.background}
        />
      </View>
      
      <View style={styles.settingItem}>
        <Text style={styles.settingLabel}>Notification Time Window</Text>
        <View style={styles.timeContainer}>
          <View style={styles.timeBox}>
            <Text style={styles.timeLabel}>Start</Text>
            <Text style={styles.timeValue}>{startTime}</Text>
          </View>
          <View style={styles.timeBox}>
            <Text style={styles.timeLabel}>End</Text>
            <Text style={styles.timeValue}>{endTime}</Text>
          </View>
        </View>
      </View>
      
      <TouchableOpacity style={styles.saveButton} onPress={saveSettings}>
        <Text style={styles.saveButtonText}>Save Settings</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 30,
    textAlign: 'center',
  },
  settingItem: {
    backgroundColor: colors.cardBackground,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  settingLabel: {
    fontSize: 18,
    color: colors.text,
    marginBottom: 10,
  },
  goalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  goalButton: {
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalButtonText: {
    color: colors.background,
    fontSize: 20,
    fontWeight: 'bold',
  },
  goalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeBox: {
    alignItems: 'center',
    flex: 1,
  },
  timeLabel: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 5,
  },
  timeValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  saveButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 30,
  },
  saveButtonText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SettingsScreen;