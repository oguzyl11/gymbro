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

const HomeScreen: React.FC = () => {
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
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: theme.spacing.sm,
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: 24,
      fontWeight: 'bold',
      color: theme.colors.primary,
    },
    statLabel: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginTop: 4,
    },
    quickActions: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: theme.spacing.md,
    },
    actionButton: {
      alignItems: 'center',
      padding: theme.spacing.md,
      backgroundColor: theme.colors.surface,
      borderRadius: 12,
      minWidth: 80,
    },
    actionIcon: {
      marginBottom: theme.spacing.xs,
    },
    actionText: {
      fontSize: 12,
      color: theme.colors.text,
      textAlign: 'center',
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>GYMBRO</Text>
        <Text style={{ color: '#FFFFFF', opacity: 0.8 }}>
          Hoş geldin! Bugün nasıl hissediyorsun?
        </Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Günlük Özet */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Günlük Özet</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>1,850</Text>
              <Text style={styles.statLabel}>Kalori</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>7.5</Text>
              <Text style={styles.statLabel}>Uyku (saat)</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>3/5</Text>
              <Text style={styles.statLabel}>Görevler</Text>
            </View>
          </View>
        </View>

        {/* Kalori Durumu */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Kalori Durumu</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>2,100</Text>
              <Text style={styles.statLabel}>Hedef</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>1,850</Text>
              <Text style={styles.statLabel}>Alınan</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>250</Text>
              <Text style={styles.statLabel}>Kalan</Text>
            </View>
          </View>
        </View>

        {/* Hızlı Erişim */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Hızlı Erişim</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons
                name="fitness"
                size={24}
                color={theme.colors.primary}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>Spor</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons
                name="list"
                size={24}
                color={theme.colors.primary}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>Görevler</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons
                name="bed"
                size={24}
                color={theme.colors.primary}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>Uyku</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons
                name="person"
                size={24}
                color={theme.colors.primary}
                style={styles.actionIcon}
              />
              <Text style={styles.actionText}>Profil</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen; 