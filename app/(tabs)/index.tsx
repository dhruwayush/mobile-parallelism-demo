import React, { useMemo, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

type Habit = {
  id: string;
  name: string;
  history: Record&lt;string, boolean>;
};

function getTodayKey() {
  const today = new Date();
  const year = today.getFullYear();
  const month = `${today.getMonth() + 1}`.padStart(2, '0');
  const day = `${today.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createHabit(name: string): Habit {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name: name.trim(),
    history: {},
  };
}

type HabitItemProps = {
  habit: Habit;
  todayKey: string;
  onToggleToday: (id: string) => void;
};

function HabitItem({ habit, todayKey, onToggleToday }: HabitItemProps) {
  const completedToday = !!habit.history[todayKey];

  return (
    <Pressable
      onPress={() => onToggleToday(habit.id)}
      style={[styles.habitRow, completedToday && styles.habitRowCompleted]}>
      <View style={[styles.checkbox, completedToday && styles.checkboxChecked]}>
        {completedToday && <View style={styles.checkboxInner} />}
      </View>
      <ThemedText style={[styles.habitName, completedToday && styles.habitNameCompleted]}>
        {habit.name}
      </ThemedText>
    </Pressable>
  );
}

export default function HomeScreen() {
  const [habits, setHabits] = useState&lt;Habit[]>([]);
  const [newHabitName, setNewHabitName] = useState('');

  const todayKey = useMemo(getTodayKey, []);

  const completedCount = useMemo(
    () => habits.filter((h) => h.history[todayKey]).length,
    [habits, todayKey],
  );
  const progress = habits.length === 0 ? 0 : Math.round((completedCount / habits.length) * 100);

  function handleAddHabit() {
    const trimmed = newHabitName.trim();
    if (!trimmed) return;
    setHabits((prev) => [...prev, createHabit(trimmed)]);
    setNewHabitName('');
  }

  function handleToggleToday(id: string) {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit;
        const nextHistory = { ...habit.history };
        if (nextHistory[todayKey]) {
          delete nextHistory[todayKey];
        } else {
          nextHistory[todayKey] = true;
        }
        return { ...habit, history: nextHistory };
      }),
    );
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={<View />}>
      <ThemedView style={styles.headerContainer}>
        <ThemedText type="title">Today&apos;s habits</ThemedText>
        <ThemedText type="subtitle">{todayKey}</ThemedText>
        <View style={styles.progressRow}>
          <ThemedText type="defaultSemiBold">
            {completedCount} / {habits.length || 0} completed
          </ThemedText>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
        </View>
      </ThemedView>

      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        keyboardVerticalOffset={80}
        style={styles.keyboardContainer}>
        <ThemedView style={styles.inputRow}>
          <TextInput
            value={newHabitName}
            onChangeText={setNewHabitName}
            placeholder="Add a new habit (e.g. Drink water)"
            placeholderTextColor="#999"
            onSubmitEditing={handleAddHabit}
            returnKeyType="done"
            style={styles.input}
          />
          <Pressable
            onPress={handleAddHabit}
            style={({ pressed }) => [
              styles.addButton,
              (!newHabitName.trim() || pressed) && styles.addButtonDisabled,
            ]}
            disabled={!newHabitName.trim()}>
            <ThemedText type="defaultSemiBold" style={styles.addButtonText}>
              Add
            </ThemedText>
          </Pressable>
        </ThemedView>
      </KeyboardAvoidingView>

      <ThemedView style={styles.listContainer}>
        {habits.length === 0 ? (
          <ThemedText style={styles.emptyText}>
            Start by adding a habit you want to build.
          </ThemedText>
        ) : (
          <FlatList
            data={habits}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <HabitItem habit={item} todayKey={todayKey} onToggleToday={handleToggleToday} />
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            contentContainerStyle={styles.listContent}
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
  progressRow: {
    gap: 8,
  },
  progressBarBackground: {
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.08)',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 8,
    borderRadius: 999,
    backgroundColor: '#34C759',
  },
  keyboardContainer: {
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.04)',
    fontSize: 16,
  },
  addButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#007AFF',
  },
  addButtonDisabled: {
    backgroundColor: '#A0BFE8',
  },
  addButtonText: {
    color: '#fff',
  },
  listContainer: {
    marginTop: 12,
    flex: 1,
  },
  listContent: {
    paddingBottom: 40,
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  habitRowCompleted: {
    opacity: 0.7,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    borderColor: '#34C759',
    backgroundColor: 'rgba(52,199,89,0.15)',
  },
  checkboxInner: {
    width: 12,
    height: 12,
    borderRadius: 999,
    backgroundColor: '#34C759',
  },
  habitName: {
    fontSize: 16,
    flexShrink: 1,
  },
  habitNameCompleted: {
    textDecorationLine: 'line-through',
  },
});
