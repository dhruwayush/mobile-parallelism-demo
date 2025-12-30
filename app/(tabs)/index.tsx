import { Image } from 'expo-image';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

type Habit = {
  id: string;
  name: string;
  completed: boolean;
};

export default function HomeScreen() {
  const [habits, setHabits] = useState<Habit[]>([
    { id: '1', name: 'Drink water', completed: false },
    { id: '2', name: 'Read for 10 minutes', completed: false },
  ]);
  const [newHabitName, setNewHabitName] = useState('');

  const stats = useMemo(() => {
    if (habits.length === 0) {
      return { completedCount: 0, total: 0, percentage: 0 };
    }

    const completedCount = habits.filter((h) => h.completed).length;
    const percentage = Math.round((completedCount / habits.length) * 100);

    return { completedCount, total: habits.length, percentage };
  }, [habits]);

  const handleAddHabit = () => {
    const trimmed = newHabitName.trim();
    if (!trimmed) return;

    setHabits((current) => [
      ...current,
      {
        id: Date.now().toString(),
        name: trimmed,
        completed: false,
      },
    ]);
    setNewHabitName('');
  };

  const toggleHabit = (id: string) => {
    setHabits((current) =>
      current.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  };

  const clearCompletions = () => {
    setHabits((current) => current.map((habit) => ({ ...habit, completed: false })));
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.headerContainer}>
        <ThemedText type="title">Today&apos;s habits</ThemedText>
        <ThemedText type="default">
          {stats.total === 0
            ? 'Add your first habit to get started.'
            : `${stats.completedCount} of ${stats.total} completed`}
        </ThemedText>
        {stats.total > 0 && (
          <View style={styles.progressContainer}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${stats.percentage}%` }]} />
            </View>
            <ThemedText type="defaultSemiBold" style={styles.progressLabel}>
              {stats.percentage}%
            </ThemedText>
          </View>
        )}
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle" style={styles.cardTitle}>
          Add a habit
        </ThemedText>
        <View style={styles.inputRow}>
          <TextInput
            value={newHabitName}
            onChangeText={setNewHabitName}
            placeholder="e.g. Meditate for 5 minutes"
            placeholderTextColor="#999"
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={handleAddHabit}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add habit"
            onPress={handleAddHabit}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
            ]}>
            <ThemedText type="defaultSemiBold" style={styles.addButtonText}>
              Add
            </ThemedText>
          </Pressable>
        </View>
      </ThemedView>

      <ThemedView style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <ThemedText type="subtitle" style={styles.cardTitle}>
            Your habits
          </ThemedText>
          {habits.some((h) => h.completed) && (
            <Pressable onPress={clearCompletions} style={styles.clearButton}>
              <ThemedText type="defaultSemiBold" style={styles.clearButtonText}>
                Reset today
              </ThemedText>
            </Pressable>
          )}
        </View>

        {habits.length === 0 ? (
          <ThemedText type="default" style={styles.emptyText}>
            You don&apos;t have any habits yet. Add one above to begin tracking.
          </ThemedText>
        ) : (
          <FlatList
            data={habits}
            keyExtractor={(item) => item.id}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => toggleHabit(item.id)}
                style={({ pressed }) => [
                  styles.habitRow,
                  item.completed && styles.habitRowCompleted,
                  pressed && styles.habitRowPressed,
                ]}>
                <View
                  style={[
                    styles.checkbox,
                    item.completed && styles.checkboxChecked,
                  ]}>
                  {item.completed && (
                    <ThemedText
                      type="defaultSemiBold"
                      style={styles.checkboxTick}>
                      ✓
                    </ThemedText>
                  )}
                </View>
                <ThemedText
                  type="default"
                  style={[
                    styles.habitName,
                    item.completed && styles.habitNameCompleted,
                  ]}>
                  {item.name}
                </ThemedText>
              </Pressable>
            )}
          />
        )}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    gap: 8,
    marginBottom: 16,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  card: {
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.02)',
    marginBottom: 16,
    gap: 12,
  },
  cardTitle: {
    marginBottom: 4,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  addButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonPressed: {
    opacity: 0.85,
  },
  addButtonText: {
    color: '#fff',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clearButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(37,99,235,0.06)',
  },
  clearButtonText: {
    fontSize: 12,
    color: '#2563EB',
  },
  emptyText: {
    marginTop: 4,
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 10,
  },
  habitRowCompleted: {
    backgroundColor: 'rgba(34,197,94,0.08)',
  },
  habitRowPressed: {
    opacity: 0.8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  checkboxTick: {
    color: '#fff',
    fontSize: 14,
  },
  habitName: {
    flex: 1,
  },
  habitNameCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.04)',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  progressTrack: {
    flex: 1,
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.06)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#22C55E',
  },
  progressLabel: {
    minWidth: 40,
    textAlign: 'right',
  },
});
