import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import StepProgressBar from '../components/StepProgressBar';
import StepCounter from '../components/StepCounter';
import { colors } from '../../styles/colors';
import { useApp } from '../context/AppContext';

const HomeScreen = ({ navigation }) => {
  const { 
    steps, 
    dailyGoal, 
    addSteps, 
    resetSteps, 
    user, 
    createUser,
    setUserId
  } = useApp();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [showUserForm, setShowUserForm] = useState(false);

  useEffect(() => {
    // Reset steps at midnight
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    
    const timeout = setTimeout(() => {
      resetSteps();
    }, midnight.getTime() - now.getTime());
    
    return () => clearTimeout(timeout);
  }, [resetSteps]);

  useEffect(() => {
    // Show user form if no user exists
    if (!user) {
      setShowUserForm(true);
    }
  }, [user]);

  const handleAddSteps = (count) => {
    addSteps(count);
  };

  const navigateToHistory = () => {
    navigation.navigate('History');
  };

  const navigateToSettings = () => {
    navigation.navigate('Settings');
  };

  const handleCreateUser = async () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Error', 'Please enter both name and email');
      return;
    }

    try {
      await createUser({
        name: name.trim(),
        email: email.trim(),
        dailyGoal: 10000,
      });
      
      setShowUserForm(false);
      Alert.alert('Success', 'User created successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to create user. Please try again.');
    }
  };

  // Calculate progress percentage
  const progress = Math.min(100, (steps / dailyGoal) * 100);

  if (showUserForm) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Welcome to Steps Tracker</Text>
        
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Create Your Profile</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TouchableOpacity 
            style={styles.button}
            onPress={handleCreateUser}
          >
            <Text style={styles.buttonText}>Create Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today's Steps</Text>
      
      <StepCounter steps={steps} onAddSteps={handleAddSteps} />
      
      <StepProgressBar progress={progress} />
      
      <View style={styles.goalContainer}>
        <Text style={styles.goalText}>Daily Goal: {dailyGoal} steps</Text>
        <Text style={styles.stepsText}>{steps} / {dailyGoal}</Text>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.button}
          onPress={navigateToHistory}
        >
          <Text style={styles.buttonText}>View History</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={navigateToSettings}
        >
          <Text style={styles.buttonText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 30,
  },
  formContainer: {
    width: '100%',
    backgroundColor: colors.cardBackground,
    padding: 30,
    borderRadius: 10,
    alignItems: 'center',
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
    color: colors.text,
  },
  goalContainer: {
    alignItems: 'center',
    marginVertical: 30,
  },
  goalText: {
    fontSize: 18,
    color: colors.text,
    marginBottom: 10,
  },
  stepsText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 30,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 30,
    minWidth: 120,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;