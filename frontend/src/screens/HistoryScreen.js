import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, RefreshControl } from 'react-native';
import { LineChart, BarChart, ProgressCircle } from 'react-native-svg-charts';
import { colors } from '../../styles/colors';
import { useApp } from '../context/AppContext';

const { width } = Dimensions.get('window');

const HistoryScreen = () => {
  const { steps, dailyGoal } = useApp();
  const [stepsData, setStepsData] = useState([
    { date: 'Mon', steps: 8500 },
    { date: 'Tue', steps: 12000 },
    { date: 'Wed', steps: 7500 },
    { date: 'Thu', steps: 10500 },
    { date: 'Fri', steps: 9200 },
    { date: 'Sat', steps: 15000 },
    { date: 'Sun', steps: 6800 },
  ]);
  
  const [dailyAverage, setDailyAverage] = useState(0);
  const [weeklyTotal, setWeeklyTotal] = useState(0);
  const [goalCompletion, setGoalCompletion] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Calculate weekly total
    const total = stepsData.reduce((sum, day) => sum + day.steps, 0);
    setWeeklyTotal(total);
    
    // Calculate daily average
    const average = total / stepsData.length;
    setDailyAverage(Math.round(average));
    
    // Calculate goal completion percentage
    const completion = (total / (dailyGoal * stepsData.length)) * 100;
    setGoalCompletion(Math.min(100, Math.round(completion)));
  }, [stepsData, dailyGoal]);

  // Add today's steps to the data
  useEffect(() => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    const updatedData = [...stepsData];
    
    // Find if today already exists in data
    const todayIndex = updatedData.findIndex(item => item.date === today);
    
    if (todayIndex !== -1) {
      // Update today's steps
      updatedData[todayIndex].steps = steps;
    } else {
      // Add today's data
      updatedData.push({ date: today, steps });
    }
    
    setStepsData(updatedData);
  }, [steps]);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate fetching new data
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  // Data for charts
  const lineChartData = stepsData.map(item => item.steps);
  const barChartData = stepsData.map(item => item.steps);

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <Text style={styles.title}>Steps History</Text>
      
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{weeklyTotal.toLocaleString()}</Text>
          <Text style={styles.statLabel}>Weekly Total</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{dailyAverage.toLocaleString()}</Text>
          <Text style={styles.statLabel}>Daily Average</Text>
        </View>
      </View>
      
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Weekly Progress</Text>
        <View style={styles.progressContainer}>
          <ProgressCircle
            style={styles.progressCircle}
            progress={goalCompletion / 100}
            progressColor={colors.primary}
            backgroundColor={colors.border}
            strokeWidth={10}
          />
          <View style={styles.progressInfo}>
            <Text style={styles.progressValue}>{goalCompletion}%</Text>
            <Text style={styles.progressLabel}>Goal Completed</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Weekly Steps</Text>
        <LineChart
          style={styles.chart}
          data={lineChartData}
          svg={{ stroke: colors.primary, strokeWidth: 2 }}
          contentInset={{ top: 20, bottom: 20 }}
        />
        <View style={styles.xAxis}>
          {stepsData.map((item, index) => (
            <Text key={index} style={styles.xAxisLabel}>
              {item.date}
            </Text>
          ))}
        </View>
      </View>
      
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Daily Steps</Text>
        <BarChart
          style={styles.chart}
          data={barChartData}
          svg={{ fill: colors.primary }}
          contentInset={{ top: 20, bottom: 20 }}
        />
        <View style={styles.xAxis}>
          {stepsData.map((item, index) => (
            <Text key={index} style={styles.xAxisLabel}>
              {item.date}
            </Text>
          ))}
        </View>
      </View>
      
      <View style={styles.dataTable}>
        <Text style={styles.tableTitle}>Daily Breakdown</Text>
        {stepsData.map((item, index) => (
          <View key={index} style={styles.tableRow}>
            <Text style={styles.tableCell}>{item.date}</Text>
            <Text style={styles.tableCell}>{item.steps.toLocaleString()}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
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
    marginBottom: 20,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statBox: {
    backgroundColor: colors.cardBackground,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 10,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 16,
    color: colors.text,
    marginTop: 5,
  },
  chartContainer: {
    backgroundColor: colors.cardBackground,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
    textAlign: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  progressCircle: {
    height: 150,
    width: 150,
  },
  progressInfo: {
    marginLeft: 20,
    alignItems: 'center',
  },
  progressValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  progressLabel: {
    fontSize: 16,
    color: colors.text,
    marginTop: 5,
  },
  chart: {
    height: 200,
  },
  xAxis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  xAxisLabel: {
    color: colors.text,
    fontSize: 12,
    width: width / 8,
    textAlign: 'center',
  },
  dataTable: {
    backgroundColor: colors.cardBackground,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  tableTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tableCell: {
    fontSize: 16,
    color: colors.text,
  },
});

export default HistoryScreen;