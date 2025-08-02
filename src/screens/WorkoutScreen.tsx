import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

const WorkoutScreen: React.FC = () => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      padding: theme.spacing.md,
      backgroundColor: theme.colors.primary,
    },
    headerText: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#FFFFFF',
    },
    content: {
      flex: 1,
      padding: theme.spacing.md,
    },
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: 12,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginBottom: theme.spacing.sm,
    },
    workoutItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: theme.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    workoutIcon: {
      marginRight: theme.spacing.sm,
    },
    workoutInfo: {
      flex: 1,
    },
    workoutName: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.colors.text,
    },
    workoutDetails: {
      fontSize: 14,
      color: theme.colors.textSecondary,
      marginTop: 2,
    },
    startButton: {
      backgroundColor: theme.colors.primary,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: 8,
    },
    startButtonText: {
      color: '#FFFFFF',
      fontWeight: 'bold',
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: theme.spacing.sm,
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: 20,
      fontWeight: 'bold',
      color: theme.colors.primary,
    },
    statLabel: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginTop: 4,
    },
  });

  const workouts = [
    {
      id: '1',
      name: 'Göğüs Antrenmanı',
      duration: '45 dk',
      calories: '320',
      icon: 'fitness',
    },
    {
      id: '2',
      name: 'Kardiyo',
      duration: '30 dk',
      calories: '280',
      icon: 'heart',
    },
    {
      id: '3',
      name: 'Bacak Antrenmanı',
      duration: '40 dk',
      calories: '350',
      icon: 'body',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Spor Ekranı</Text>
        <Text style={{ color: '#FFFFFF', opacity: 0.8 }}>
          Bugünkü antrenmanını planla
        </Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Haftalık İstatistikler */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Bu Hafta</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>4</Text>
              <Text style={styles.statLabel}>Antrenman</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>1,250</Text>
              <Text style={styles.statLabel}>Kalori</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>3.5</Text>
              <Text style={styles.statLabel}>Saat</Text>
            </View>
          </View>
        </View>

        {/* Antrenman Listesi */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Antrenman Programları</Text>
          {workouts.map((workout) => (
            <View key={workout.id} style={styles.workoutItem}>
              <Ionicons
                name={workout.icon as any}
                size={24}
                color={theme.colors.primary}
                style={styles.workoutIcon}
              />
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutName}>{workout.name}</Text>
                <Text style={styles.workoutDetails}>
                  {workout.duration} • {workout.calories} kalori
                </Text>
              </View>
              <TouchableOpacity style={styles.startButton}>
                <Text style={styles.startButtonText}>Başla</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Yeni Antrenman Ekle */}
        <TouchableOpacity style={styles.card}>
          <View style={{ alignItems: 'center', padding: theme.spacing.md }}>
            <Ionicons
              name="add-circle"
              size={32}
              color={theme.colors.primary}
              style={{ marginBottom: theme.spacing.sm }}
            />
            <Text style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
              Yeni Antrenman Ekle
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WorkoutScreen; 