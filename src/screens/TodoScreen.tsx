import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  category: 'fitness' | 'sleep' | 'nutrition' | 'general';
}

const TodoScreen: React.FC = () => {
  const { theme } = useTheme();
  const [todos, setTodos] = useState<TodoItem[]>([
    {
      id: '1',
      text: 'Göğüs antrenmanı yap',
      completed: false,
      category: 'fitness',
    },
    {
      id: '2',
      text: '8 saat uyu',
      completed: true,
      category: 'sleep',
    },
    {
      id: '3',
      text: 'Protein shake iç',
      completed: false,
      category: 'nutrition',
    },
  ]);
  const [newTodo, setNewTodo] = useState('');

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
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    input: {
      flex: 1,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 8,
      padding: theme.spacing.sm,
      marginRight: theme.spacing.sm,
      color: theme.colors.text,
      backgroundColor: theme.colors.background,
    },
    addButton: {
      backgroundColor: theme.colors.primary,
      padding: theme.spacing.sm,
      borderRadius: 8,
    },
    todoItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: theme.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    todoText: {
      flex: 1,
      fontSize: 16,
      color: theme.colors.text,
      marginLeft: theme.spacing.sm,
    },
    completedText: {
      textDecorationLine: 'line-through',
      color: theme.colors.textSecondary,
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
    categoryIcon: {
      marginRight: theme.spacing.sm,
    },
  });

  const addTodo = () => {
    if (newTodo.trim()) {
      const todo: TodoItem = {
        id: Date.now().toString(),
        text: newTodo.trim(),
        completed: false,
        category: 'general',
      };
      setTodos([...todos, todo]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'fitness':
        return 'fitness';
      case 'sleep':
        return 'bed';
      case 'nutrition':
        return 'restaurant';
      default:
        return 'list';
    }
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Yapılacaklar Listesi</Text>
        <Text style={{ color: '#FFFFFF', opacity: 0.8 }}>
          Günlük hedeflerini takip et
        </Text>
      </View>

      <View style={styles.content}>
        {/* İstatistikler */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Bugünkü İlerleme</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{completedCount}</Text>
              <Text style={styles.statLabel}>Tamamlanan</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{totalCount}</Text>
              <Text style={styles.statLabel}>Toplam</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%
              </Text>
              <Text style={styles.statLabel}>Tamamlanma</Text>
            </View>
          </View>
        </View>

        {/* Yeni Görev Ekle */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Yeni Görev Ekle</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={newTodo}
              onChangeText={setNewTodo}
              placeholder="Yeni görev ekle..."
              placeholderTextColor={theme.colors.textSecondary}
            />
            <TouchableOpacity style={styles.addButton} onPress={addTodo}>
              <Ionicons name="add" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Görev Listesi */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Görevler</Text>
          <FlatList
            data={todos}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.todoItem}>
                <TouchableOpacity onPress={() => toggleTodo(item.id)}>
                  <Ionicons
                    name={item.completed ? 'checkmark-circle' : 'ellipse-outline'}
                    size={24}
                    color={item.completed ? theme.colors.success : theme.colors.primary}
                  />
                </TouchableOpacity>
                <Ionicons
                  name={getCategoryIcon(item.category) as any}
                  size={20}
                  color={theme.colors.textSecondary}
                  style={styles.categoryIcon}
                />
                <Text
                  style={[
                    styles.todoText,
                    item.completed && styles.completedText,
                  ]}
                >
                  {item.text}
                </Text>
                <TouchableOpacity onPress={() => deleteTodo(item.id)}>
                  <Ionicons
                    name="trash-outline"
                    size={20}
                    color={theme.colors.error}
                  />
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TodoScreen; 