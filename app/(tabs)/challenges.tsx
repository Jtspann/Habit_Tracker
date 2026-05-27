import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../../src/context';
import { CHALLENGES } from '../../src/challenges-data';
import { todayStr, addDays, challengeDaysElapsed } from '../../src/utils';
import type { Habit, ActiveChallenge } from '../../src/types';

export default function ChallengesScreen() {
  const { state, dispatch } = useApp();
  const { activeChallenge, habits } = state;
  const today = todayStr();

  const startChallenge = (templateId: string) => {
    if (activeChallenge && !activeChallenge.completed) {
      Alert.alert(
        'Replace active challenge?',
        'You already have a challenge in progress. Starting a new one will replace it.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Replace', style: 'destructive', onPress: () => doStart(templateId) },
        ],
      );
      return;
    }
    doStart(templateId);
  };

  const doStart = (templateId: string) => {
    const template = CHALLENGES.find(c => c.id === templateId)!;
    const habitIds: string[] = [];

    for (const h of template.habits) {
      const id = `challenge_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      habitIds.push(id);
      const habit: Habit = {
        id,
        name: h.name,
        icon: h.icon,
        color: h.color,
        type: h.type,
        targetCount: h.targetCount,
        createdAt: today,
      };
      dispatch({ type: 'ADD_HABIT', payload: habit });
    }

    const challenge: ActiveChallenge = {
      templateId,
      title: template.title,
      badge: template.badge,
      color: template.color,
      startDate: today,
      endDate: addDays(today, template.durationDays - 1),
      habitIds,
      completed: false,
    };
    dispatch({ type: 'START_CHALLENGE', payload: challenge });
    router.push('/(tabs)');
  };

  const elapsed = activeChallenge ? challengeDaysElapsed(activeChallenge.startDate) : 0;
  const total = activeChallenge
    ? Math.ceil(
        (new Date(activeChallenge.endDate + 'T00:00:00').getTime() -
          new Date(activeChallenge.startDate + 'T00:00:00').getTime()) /
          86_400_000 +
          1,
      )
    : 0;
  const challengeProgress = total ? Math.min(elapsed / total, 1) : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headerBar}>
          <Text style={styles.title}>Challenges</Text>
        </View>

        {/* Active challenge */}
        {activeChallenge && !activeChallenge.completed && (
          <View style={[styles.activeCard, { backgroundColor: activeChallenge.color }]}>
            <View style={styles.activeTop}>
              <Text style={styles.activeBadge}>{activeChallenge.badge}</Text>
              <View style={styles.activeInfo}>
                <Text style={styles.activeLabel}>Active Challenge</Text>
                <Text style={styles.activeTitle}>{activeChallenge.title}</Text>
                <Text style={styles.activeDays}>
                  Day {Math.min(elapsed, total)} of {total}
                </Text>
              </View>
            </View>
            <View style={styles.activeTrack}>
              <View style={[styles.activeFill, { width: `${challengeProgress * 100}%` }]} />
            </View>
            <View style={styles.activeHabits}>
              {activeChallenge.habitIds.map(id => {
                const h = habits.find(h => h.id === id);
                if (!h) return null;
                return (
                  <View key={id} style={styles.activeHabitChip}>
                    <Text>{h.icon}</Text>
                    <Text style={styles.activeHabitName}>{h.name}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {activeChallenge?.completed && (
          <View style={styles.completedCard}>
            <Text style={styles.completedBadge}>{activeChallenge.badge}</Text>
            <View>
              <Text style={styles.completedTitle}>{activeChallenge.title}</Text>
              <Text style={styles.completedSub}>Completed ✓ — great work!</Text>
            </View>
          </View>
        )}

        {/* Library */}
        <Text style={styles.sectionTitle}>Challenge Library</Text>
        {CHALLENGES.map(c => {
          const isActive = activeChallenge?.templateId === c.id && !activeChallenge.completed;
          return (
            <TouchableOpacity
              key={c.id}
              style={styles.card}
              onPress={() => !isActive && startChallenge(c.id)}
              activeOpacity={isActive ? 1 : 0.7}
            >
              <View style={[styles.cardLeft, { backgroundColor: `${c.color}18` }]}>
                <Text style={styles.cardBadge}>{c.badge}</Text>
              </View>
              <View style={styles.cardMid}>
                <Text style={styles.cardTitle}>{c.title}</Text>
                <Text style={styles.cardDesc} numberOfLines={2}>{c.description}</Text>
                <Text style={styles.cardMeta}>
                  {c.durationDays} days · {c.habits.length} habit{c.habits.length !== 1 ? 's' : ''}
                </Text>
              </View>
              {isActive ? (
                <View style={[styles.activeTag, { backgroundColor: c.color }]}>
                  <Text style={styles.activeTagText}>Active</Text>
                </View>
              ) : (
                <View style={[styles.startTag, { borderColor: c.color }]}>
                  <Text style={[styles.startTagText, { color: c.color }]}>Start</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  scroll: { paddingBottom: 32 },
  headerBar: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  title: { fontSize: 34, fontWeight: '800', color: '#1C1C1E' },
  activeCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 16,
  },
  activeTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  activeBadge: { fontSize: 36 },
  activeInfo: { flex: 1 },
  activeLabel: { fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: 1 },
  activeTitle: { fontSize: 18, fontWeight: '800', color: '#fff', marginTop: 2 },
  activeDays: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  activeTrack: { height: 6, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 3, marginBottom: 14, overflow: 'hidden' },
  activeFill: { height: '100%', backgroundColor: '#fff', borderRadius: 3 },
  activeHabits: { gap: 6 },
  activeHabitChip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, alignSelf: 'flex-start' },
  activeHabitName: { fontSize: 13, color: '#fff', fontWeight: '500' },
  completedCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 2,
    borderColor: '#34C759',
  },
  completedBadge: { fontSize: 32 },
  completedTitle: { fontSize: 16, fontWeight: '700', color: '#1C1C1E' },
  completedSub: { fontSize: 13, color: '#34C759', fontWeight: '600', marginTop: 2 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#8E8E93', paddingHorizontal: 20, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardLeft: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  cardBadge: { fontSize: 26 },
  cardMid: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1C1C1E' },
  cardDesc: { fontSize: 13, color: '#636366', marginTop: 2 },
  cardMeta: { fontSize: 12, color: '#8E8E93', marginTop: 4, fontWeight: '500' },
  activeTag: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  activeTagText: { fontSize: 12, color: '#fff', fontWeight: '700' },
  startTag: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, borderWidth: 1.5 },
  startTagText: { fontSize: 12, fontWeight: '700' },
});
