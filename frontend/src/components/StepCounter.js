import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';
import { accelerometer, setUpdateIntervalForType, SensorTypes } from 'react-native-sensors';
import { useApp } from '../context/AppContext';

// Set update interval for accelerometer
setUpdateIntervalForType(SensorTypes.accelerometer, 100);

const StepCounter = ({ steps, onAddSteps }) => {
  const { addSteps } = useApp();
  const [sensorData, setSensorData] = useState({ x: 0, y: 0, z: 0 });
  const lastMagnitude = useRef(0);
  const stepThreshold = useRef(1.5);
  const lastStepTime = useRef(0);

  useEffect(() => {
    // Subscribe to accelerometer sensor
    const subscription = accelerometer.subscribe(({ x, y, z }) => {
      setSensorData({ x, y, z });
      
      // Simple step detection algorithm
      const magnitude = Math.sqrt(x * x + y * y + z * z);
      const delta = Math.abs(magnitude - lastMagnitude.current);
      const currentTime = Date.now();
      
      // If the change in magnitude is above threshold and enough time has passed, count as a step
      if (delta > stepThreshold.current && (currentTime - lastStepTime.current) > 200) {
        addSteps(1);
        onAddSteps(1);
        lastStepTime.current = currentTime;
      }
      
      lastMagnitude.current = magnitude;
    });

    // Cleanup subscription
    return () => {
      subscription.unsubscribe();
    };
  }, [onAddSteps, addSteps]);

  return (
    <View style={styles.container}>
      <Text style={styles.stepsText}>{steps.toLocaleString()}</Text>
      <Text style={styles.stepsLabel}>Steps</Text>
      
      {/* Sensor data display (for debugging) */}
      <View style={styles.sensorData}>
        <Text style={styles.sensorLabel}>Sensor Data:</Text>
        <Text style={styles.sensorValue}>X: {sensorData.x.toFixed(2)}</Text>
        <Text style={styles.sensorValue}>Y: {sensorData.y.toFixed(2)}</Text>
        <Text style={styles.sensorValue}>Z: {sensorData.z.toFixed(2)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 20,
  },
  stepsText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.primary,
  },
  stepsLabel: {
    fontSize: 18,
    color: colors.text,
    marginTop: 5,
  },
  sensorData: {
    marginTop: 20,
    padding: 10,
    backgroundColor: colors.cardBackground,
    borderRadius: 10,
  },
  sensorLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  sensorValue: {
    fontSize: 14,
    color: colors.text,
  },
});

export default StepCounter;