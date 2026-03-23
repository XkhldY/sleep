import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const features = [
    {
      title: 'Guided Meditation',
      description: 'Relax your mind with guided meditation sessions',
      icon: 'flower',
      color: '#8B5CF6',
      screen: 'Meditation',
    },
    {
      title: 'Sleep Sounds',
      description: 'Peaceful sounds to help you drift off',
      icon: 'musical-notes',
      color: '#3B82F6',
      screen: 'Sleep Sounds',
    },
    {
      title: 'Sleep Timer',
      description: 'Set a timer for your sleep routine',
      icon: 'timer',
      color: '#10B981',
      screen: 'Timer',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good Evening</Text>
        <Text style={styles.subtitle}>Time to relax and unwind</Text>
      </View>

      <View style={styles.featuresContainer}>
        {features.map((feature, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.featureCard, { backgroundColor: feature.color }]}
            onPress={() => navigation.navigate(feature.screen)}
          >
            <Ionicons name={feature.icon} size={48} color="white" />
            <Text style={styles.featureTitle}>{feature.title}</Text>
            <Text style={styles.featureDescription}>{feature.description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.tipContainer}>
        <Ionicons name="bulb" size={24} color="#F59E0B" />
        <View style={styles.tipTextContainer}>
          <Text style={styles.tipTitle}>Sleep Tip</Text>
          <Text style={styles.tipText}>
            Try to maintain a consistent sleep schedule, even on weekends. This helps regulate your body's internal clock.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    padding: 24,
    paddingTop: 32,
  },
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F9FAFB',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  featuresContainer: {
    padding: 16,
    gap: 16,
  },
  featureCard: {
    padding: 24,
    borderRadius: 16,
    minHeight: 160,
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 16,
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  tipContainer: {
    margin: 16,
    padding: 20,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 16,
  },
  tipTextContainer: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F9FAFB',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 20,
  },
});
