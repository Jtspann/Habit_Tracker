import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { useApp } from '../../src/context';
import HabitItem from '../../src/components/HabitItem';
import AddHabitModal from '../../src/components/AddHabitModal';
import { todayStr, getStreak, challengeDaysElapsed } from '../../src/utils';
import type { Habit } from '../../src/types';

export default function TodayScreen() {
  const { state, dispatch } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const today = todayStr();

  const { habits, logs, activeChallenge } = state;
  const todayLogs = logs.filter(l => l.date === today);
  const doneCount = habits.filter(h => {
    const log = todayLogs.find(l => l.habitId === h.id);
    return (log?.count ?? 0) >= h.targetCount;
  }).length;
  const progress = habits.length ? doneCount / habits.length : 0;

  // Check if challenge should be marked complete
  useEffect(() => {
    if (!activeChallenge || activeChallenge.completed) return;
    const today2 = todayStr();
    if (today2 > activeChallenge.endDate) {
      dispatch({ type: 'COMPLETE_CHALLENGE' });
      router.push('/challenge-complete');
    }
  }, [activeChallenge]);

  const handleLog = (habitId: string, count: number) => {
    dispatch({ type: 'LOG_HABIT', payload: { habitId, date: today, count } });
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete habit?', 'This will remove all its history.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => dispatch({ type: 'DELETE_HABIT', payload: id }) },
    ]);
  };

  const handleAdd = (data: Omit<Habit, 'id' | 'createdAt'>) => {
    const habit: Habit = { ...data, id: `${Date.now()}`, createdAt: today };
    dispatch({ type: 'ADD_HABIT', payload: habit });
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning ☀️';
    if (h < 17) return 'Good afternoon 🌤️';
    return 'Good evening 🌙';
  };

  const challengeDays = activeChallenge ? challengeDaysElapsed(activeChallenge.startDate) : 0;
  const challengeTotal = activeChallenge
    ? Math.ceil(
        (new Date(activeChallenge.endDate + 'T00:00:00').getTime() -
          new Date(activeChallenge.startDate + 'T00:00:00').getTime()) /
          86_400_000 +
          1,
      )
    : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />

      <FlatList
        data={habits}
        keyExtractor={h => h.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.greeting}>{greeting()}</Text>
              <Text style={styles.dateText}>
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </Text>

              {/* Progress */}
              {habits.length > 0 && (
                <View style={styles.progressSection}>
                  <View style={styles.progressRow}>
                    <Text style={styles.progressLabel}>{doneCount}/{habits.length} done</Text>
                    <Text style={styles.progressPct}>{Math.round(progress * 100)}%</Text>
                  </View>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
                  </View>
                </View>
              )}
            </View>

            {/* Active challenge banner */}
            {activeChallenge && !activeChallenge.completed && (
              <TouchableOpacity
                style={[styles.challengeBanner, { backgroundColor: activeChallenge.color }]}
                onPress={() => router.push('/(tabs)/challenges')}
              >
                <Text style={styles.bannerBadge}>{activeChallenge.badge}</Text>
                <View style={styles.bannerText}>
                  <Text style={styles.bannerTitle}>{activeChallenge.title}</Text>
                  <Text style={styles.bannerSub}>
                    Day {Math.min(challengeDays, challengeTotal)} of {challengeTotal}
                  </Text>
                </View>
                <Text style={styles.bannerArrow}>›</Text>
              </TouchableOpacity>
            )}

            {habits.length === 0 && (
              <Text style={styles.empty}>Tap + to add your first habit</Text>
            )}
          </View>
        }
        renderItem={({ item }) => {
          const log = todayLogs.find(l => l.habitId === item.id);
          const completedDates = logs
            .filter(l => l.habitId === item.id && l.count >= item.targetCount)
            .map(l => l.date);
          return (
            <HabitItem
              habit={item}
              log={log}
              streak={getStreak(completedDates)}
              onLog={count => handleLog(item.id, count)}
              onDelete={() => handleDelete(item.id)}
            />
          );
        }}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setShowAdd(true)} activeOpacity={0.8}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <AddHabitModal
        visible={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={handleAdd}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  greeting: { fontSize: 28, fontWeight: '800', color: '#1C1C1E' },
  dateText: { fontSize: 15, color: '#8E8E93', marginTop: 2, marginBottom: 16 },
  progressSection: { gap: 6 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabel: { fontSize: 14, fontWeight: '600', color: '#636366' },
  progressPct: { fontSize: 14, fontWeight: '700', color: '#34C759' },
  progressTrack: { height: 7, backgroundColor: '#E5E5EA', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#34C759', borderRadius: 4 },
  challengeBanner: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bannerBadge: { fontSize: 28 },
  bannerText: { flex: 1 },
  bannerTitle: { fontSize: 15, fontWeight: '700', color: '#fff' },
  bannerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  bannerArrow: { fontSize: 22, color: 'rgba(255,255,255,0.8)' },
  list: { paddingBottom: 100 },
  empty: { textAlign: 'center', color: '#8E8E93', marginTop: 60, fontSize: 16 },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#34C759',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#34C759',
    shadowOpacity: 0.45,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  fabText: { color: '#fff', fontSize: 30, lineHeight: 34, fontWeight: '300' },
});
