import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

type HabitSummary = {
  id: string;
  name: string;
  totalCompletions: number;
  longestStreak: number;
};

type ProgressScreenProps = {
  // In a fuller app, we would share state between tabs (e.g. via context or a store).
  // For now, this screen shows static examples to illustrate the layout.
};

function SummaryCard({
  title,
  value,
  description,
}: {
  title: string;
  value: string;
  description: string;
}) {
  return (
    <ThemedView style={styles.summaryCard}>
      <ThemedText type="subtitle">{title}</ThemedText>
      <ThemedText type="title" style={styles.summaryValue}>
        {value}
      </ThemedText>
      <ThemedText style={styles.summaryDescription}>{description}</ThemedText>
    </ThemedView>
  );
}

export default function TabTwoScreen(_props: ProgressScreenProps) {
  const [exampleHabits] = useState&lt;HabitSummary[]>([
    { id: '1', name: 'Drink water', totalCompletions: 24, longestStreak: 7 },
    { id: '2', name: 'Read 10 pages', totalCompletions: 15, longestStreak: 4 },
    { id: '3', name: 'Walk 5,000 steps', totalCompletions: 10, longestStreak: 3 },
  ]);

  const totals = useMemo(() => {
    if (exampleHabits.length === 0) return { total: 0, bestStreak: 0 };
    const total = exampleHabits.reduce((sum, h) => sum + h.totalCompletions, 0);
    const bestStreak = exampleHabits.reduce(
      (max, h) => (h.longestStreak > max ? h.longestStreak : max),
      0,
    );
    return { total, bestStreak };
  }, [exampleHabits]);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={<View />}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Progress</ThemedText>
        <ThemedText>
          As you complete habits over time, this screen can show your overall streaks and trends.
        </ThemedText>
      </ThemedView>

      <View style={styles.summaryRow}>
        <SummaryCard
          title="Total completions"
          value={totals.total.toString()}
          description="Across all habits"
        />
        <SummaryCard
          title="Best streak"
          value={`${totals.bestStreak} days`}
          description="Longest run for a single habit"
        />
      </View>

      <ThemedText type="subtitle" style={styles.sectionTitle}>
        By habit
      </ThemedText>
      <FlatList
        data={exampleHabits}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <ThemedView style={styles.habitRow}>
            <ThemedText style={styles.habitName}>{item.name}</ThemedText>
            <View style={styles.habitStats}>
              <ThemedText style={styles.habitStatText}>
                {item.totalCompletions} completions
              </ThemedText>
              <ThemedText style={styles.habitStatText}>
                Best streak: {item.longestStreak} days
              </ThemedText>
            </View>
          </ThemedView>
        )}
      />
      <ThemedText style={styles.footerHint}>
        Tip: To keep the example simple, the Home tab keeps its own in-memory habits. In a real app
        you would store habits in a shared context or database and read them here.
      </ThemedText>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    gap: 8,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.04)',
  },
  summaryValue: {
    marginTop: 4,
  },
  summaryDescription: {
    marginTop: 4,
    fontSize: 13,
  },
  sectionTitle: {
    marginBottom: 8,
  },
  listContent: {
    paddingBottom: 24,
  },
  separator: {
    height: 10,
  },
  habitRow: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.02)',
  },
  habitName: {
    fontSize: 16,
    marginBottom: 4,
  },
  habitStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 4,
  },
  habitStatText: {
    fontSize: 13,
  },
  footerHint: {
    marginTop: 16,
    fontSize: 13,
  },
});
