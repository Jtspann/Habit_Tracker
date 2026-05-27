import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { useApp } from '../../src/context';
import { getStreak, getBestStreak, last7Days } from '../../src/utils';
import MiniBarChart from '../../src/components/MiniBarChart';

const DAY_LABELS = ['', '', '', '', '', '', ''];

export default function StatsScreen() {
  const { state } = useApp();
  const { habits, logs } = state;
  const days = last7Days();
  const dayLabels = days.map(d => {
    const date = new Date(d + 'T00:00:00');
    return ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][date.getDay()];
  });

  const habitStats = useMemo(() =>
    habits.map(habit => {
      const habitLogs = logs.filter(l => l.habitId === habit.id);
      const completedDates = habitLogs
        .filter(l => l.count >= habit.targetCount)
        .map(l => l.date);

      const streak = getStreak(completedDates);
      const bestStreak = getBestStreak(completedDates);

      const totalDays = Math.max(
        1,
        Math.ceil((Date.now() - new Date(habit.createdAt + 'T00:00:00').getTime()) / 86_400_000),
      );
      const rate = Math.round((completedDates.length / totalDays) * 100);

      const chartData = days.map(day => {
        const log = habitLogs.find(l => l.date === day);
        if (!log) return 0;
        return Math.min(log.count / habit.targetCount, 1);
      });

      return { habit, streak, bestStreak, rate, chartData, completedDates };
    }),
    [habits, logs, days],
  );

  const overallRate = useMemo(() => {
    if (!habits.length) return 0;
    const total = habitStats.reduce((s, h) => s + h.rate, 0);
    return Math.round(total / habits.length);
  }, [habitStats]);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headerBar}>
          <Text style={styles.title}>Stats</Text>
        </View>

        {habits.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📊</Text>
            <Text style={styles.emptyText}>No habits tracked yet.</Text>
            <Text style={styles.emptySubtext}>Add habits on the Today tab to see your stats here.</Text>
          </View>
        ) : (
          <>
            {/* Overall card */}
            <View style={styles.overallCard}>
              <Text style={styles.overallRate}>{overallRate}%</Text>
              <Text style={styles.overallLabel}>Overall completion rate</Text>
              <Text style={styles.overallSub}>across {habits.length} habit{habits.length !== 1 ? 's' : ''}</Text>
            </View>

            {/* Per-habit cards */}
            {habitStats.map(({ habit, streak, bestStreak, rate, chartData }) => (
              <View key={habit.id} style={styles.habitCard}>
                <View style={styles.habitHeader}>
                  <Text style={styles.habitIcon}>{habit.icon}</Text>
                  <Text style={styles.habitName} numberOfLines={1}>{habit.name}</Text>
                  <View style={[styles.rateBadge, { backgroundColor: `${habit.color}20` }]}>
                    <Text style={[styles.rateText, { color: habit.color }]}>{rate}%</Text>
                  </View>
                </View>

                <View style={styles.statsRow}>
                  <View style={styles.statBox}>
                    <Text style={[styles.statVal, { color: habit.color }]}>{streak}</Text>
                    <Text style={styles.statLabel}>Current streak</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statBox}>
                    <Text style={[styles.statVal, { color: habit.color }]}>{bestStreak}</Text>
                    <Text style={styles.statLabel}>Best streak</Text>
                  </View>
                </View>

                <Text style={styles.chartLabel}>Last 7 days</Text>
                <MiniBarChart data={chartData} color={habit.color} labels={dayLabels} />
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  scroll: { paddingBottom: 32 },
  headerBar: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  title: { fontSize: 34, fontWeight: '800', color: '#1C1C1E' },
  overallCard: {
    backgroundColor: '#34C759',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  overallRate: { fontSize: 56, fontWeight: '800', color: '#fff' },
  overallLabel: { fontSize: 15, fontWeight: '700', color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  overallSub: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  habitCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  habitHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  habitIcon: { fontSize: 22 },
  habitName: { flex: 1, fontSize: 16, fontWeight: '600', color: '#1C1C1E' },
  rateBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  rateText: { fontSize: 13, fontWeight: '700' },
  statsRow: { flexDirection: 'row', marginBottom: 14 },
  statBox: { flex: 1, alignItems: 'center', gap: 2 },
  statDivider: { width: StyleSheet.hairlineWidth, backgroundColor: '#E5E5EA', marginVertical: 4 },
  statVal: { fontSize: 28, fontWeight: '800' },
  statLabel: { fontSize: 12, color: '#8E8E93', fontWeight: '500' },
  chartLabel: { fontSize: 12, fontWeight: '600', color: '#8E8E93', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  empty: { marginTop: 80, alignItems: 'center', gap: 8, paddingHorizontal: 32 },
  emptyIcon: { fontSize: 56 },
  emptyText: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },
  emptySubtext: { fontSize: 15, color: '#8E8E93', textAlign: 'center' },
});
