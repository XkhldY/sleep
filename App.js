import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './screens/HomeScreen';
import MeditationScreen from './screens/MeditationScreen';
import SleepSoundsScreen from './screens/SleepSoundsScreen';
import TimerScreen from './screens/TimerScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Meditation') {
              iconName = focused ? 'flower' : 'flower-outline';
            } else if (route.name === 'Sleep Sounds') {
              iconName = focused ? 'musical-notes' : 'musical-notes-outline';
            } else if (route.name === 'Timer') {
              iconName = focused ? 'timer' : 'timer-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#6B46C1',
          tabBarInactiveTintColor: '#9CA3AF',
          headerStyle: {
            backgroundColor: '#1F2937',
          },
          headerTintColor: '#F9FAFB',
          tabBarStyle: {
            backgroundColor: '#111827',
            borderTopColor: '#374151',
          },
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Meditation" component={MeditationScreen} />
        <Tab.Screen name="Sleep Sounds" component={SleepSoundsScreen} />
        <Tab.Screen name="Timer" component={TimerScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
