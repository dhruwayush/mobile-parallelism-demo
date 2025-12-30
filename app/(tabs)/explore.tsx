import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

const SAMPLE_HISTORY = [
  { date: 'Mon', completed: 3, total: 5 },
  { date: 'Tue', completed: 4, total: 5 },
  { date: 'Wed', completed: 2, total: 5 },
  { date: 'Thu', completed: 5, total: 5 },
  { date: 'Fri', completed: 4, total: 6 },
  { date: 'Sat', completed: 3, total: 4 },
  { date: 'Sun', completed: 2, total: 3 },
];

export default function ProgressScreen() {
  const weeklySummary = useMemo(() => {
    const totalCompleted = SAMPLE_HISTORY.reduce((sum, day) => sum + day.completed, 0);
    const totalHabits = SAMPLE_HISTORY.reduce((sum, day) => sum + day.total, 0);
    const percentage = totalHabits === 0 ? 0 : Math.round((totalCompleted / totalHabits) * 100);

    return { totalCompleted, totalHabits, percentage };
  }, []);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={260}
          color="#808080"
          name="chart.bar.fill"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Progress</ThemedText>
        <ThemedText type="default">
          A simple overview of how consistently you&apos;re completing habits this week.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.summaryCard}>
        <ThemedText type="subtitle">This week</ThemedText>
        <ThemedText type="defaultSemiBold" style={styles.summaryNumber}>
          {weeklySummary.percentage}%
        </ThemedText>
        <ThemedText type="default">
          {weeklySummary.totalHabits === 0
            ? 'Start tracking habits on the Home tab to see your progress here.'
            : `${weeklySummary.totalCompleted} of ${weeklySummary.totalHabits} check-ins completed`}
        </ThemedText>
        <View style={styles.summaryBarTrack}>
          <View
            style={[
              styles.summaryBarFill,
              { width: `${weeklySummary.percentage}%` },
            ]}
          />
        </View>
      </ThemedView>

      <ThemedView style={styles.historyCard}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Example week
        </ThemedText>
        <ThemedText type="default" style={styles.sectionDescription}>
          Each bar shows how many of your habits you completed that day.
        </ThemedText>
        <View style={styles.historyRow}>
          {SAMPLE_HISTORY.map((day) => {
            const percent =
              day.total === 0 ? 0 : Math.round((day.completed / day.total) * 100);
            return (
              <View key={day.date} style={styles.historyColumn}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      { height: `${percent}%` },
                    ]}
                  />
                </View>
                <ThemedText type="default" style={styles.historyLabel}>
                  {day.date}
                </ThemedText>
              </View>
            );
          })}
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -70,
    left: -10,
    position: 'absolute',
  },
  titleContainer: {
    gap: 8,
    marginBottom: 16,
  },
  summaryCard: {
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(37,99,235,0.05)',
    marginBottom: 16,
    gap: 8,
  },
  summaryNumber: {
    fontSize: 32,
  },
  summaryBarTrack: {
    marginTop: 4,
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.06)',
    overflow: 'hidden',
  },
  summaryBarFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#22C55E',
  },
  historyCard: {
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.02)',
    gap: 12,
  },
  sectionTitle: {
    marginBottom: 2,
  },
  sectionDescription: {
    marginBottom: 6,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 8,
  },
  historyColumn: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  barTrack: {
    width: '100%',
    height: 80,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.04)',
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  barFill: {
    width: '100%',
    borderRadius: 999,
    backgroundColor: '#2563EB',
  },
  historyLabel: {
    fontSize: 12,
  },
});
