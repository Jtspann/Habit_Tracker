import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../src/context';
import { CHALLENGES } from '../src/challenges-data';
import { todayStr, addDays } from '../src/utils';
import type { Habit, ActiveChallenge } from '../src/types';

const { width } = Dimensions.get('window');

const PAGES = [
  {
    emoji: '🎯',
    title: 'Build habits that stick',
    subtitle: 'Check off habits daily, track your streaks, and watch yourself grow — one day at a time.',
  },
  {
    emoji: '🚀',
    title: 'Start with a challenge',
    subtitle: 'Jump-start your journey with a curated 3-day challenge. Complete it and earn your first badge.',
  },
];

export default function Onboarding() {
  const [page, setPage] = useState(0);
  const { dispatch } = useApp();
  const starter = CHALLENGES.find(c => c.id === 'jumpstart-3')!;

  const startChallenge = () => {
    const today = todayStr();
    const habitIds: string[] = [];

    for (const template of starter.habits) {
      const id = `challenge_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      habitIds.push(id);
      const habit: Habit = {
        id,
        name: template.name,
        icon: template.icon,
        color: template.color,
        type: template.type,
        targetCount: template.targetCount,
        createdAt: today,
      };
      dispatch({ type: 'ADD_HABIT', payload: habit });
    }

    const challenge: ActiveChallenge = {
      templateId: starter.id,
      title: starter.title,
      badge: starter.badge,
      color: starter.color,
      startDate: today,
      endDate: addDays(today, starter.durationDays - 1),
      habitIds,
      completed: false,
    };
    dispatch({ type: 'START_CHALLENGE', payload: challenge });
    dispatch({ type: 'UPDATE_SETTINGS', payload: { hasCompletedOnboarding: true } });
    router.replace('/(tabs)');
  };

  const skip = () => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: { hasCompletedOnboarding: true } });
    router.replace('/(tabs)');
  };

  const isLast = page === PAGES.length - 1;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.skip} onPress={skip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        <View style={styles.page}>
          <Text style={styles.emoji}>{PAGES[page].emoji}</Text>
          <Text style={styles.title}>{PAGES[page].title}</Text>
          <Text style={styles.subtitle}>{PAGES[page].subtitle}</Text>
        </View>

        {/* Dots */}
        <View style={styles.dots}>
          {PAGES.map((_, i) => (
            <View key={i} style={[styles.dot, i === page && styles.dotActive]} />
          ))}
        </View>

        {isLast ? (
          <View style={styles.lastActions}>
            <TouchableOpacity style={styles.primaryBtn} onPress={startChallenge}>
              <Text style={styles.primaryBtnText}>Start 3-Day Challenge 🚀</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ghostBtn} onPress={skip}>
              <Text style={styles.ghostBtnText}>I'll set up my own habits</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.primaryBtn} onPress={() => setPage(p => p + 1)}>
            <Text style={styles.primaryBtnText}>Next →</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, paddingHorizontal: 28, paddingBottom: 40, justifyContent: 'space-between' },
  skip: { alignSelf: 'flex-end', paddingTop: 16 },
  skipText: { color: '#8E8E93', fontSize: 16 },
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 20 },
  emoji: { fontSize: 72 },
  title: { fontSize: 30, fontWeight: '800', color: '#1C1C1E', textAlign: 'center', lineHeight: 36 },
  subtitle: { fontSize: 17, color: '#636366', textAlign: 'center', lineHeight: 26 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 32 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E5E5EA' },
  dotActive: { backgroundColor: '#34C759', width: 20 },
  lastActions: { gap: 12 },
  primaryBtn: {
    backgroundColor: '#34C759',
    borderRadius: 16,
    padding: 17,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  ghostBtn: { padding: 14, alignItems: 'center' },
  ghostBtnText: { color: '#8E8E93', fontSize: 16 },
});
