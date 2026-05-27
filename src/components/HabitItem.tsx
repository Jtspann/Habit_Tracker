import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import type { Habit, DailyLog } from '../types';

type Props = {
  habit: Habit;
  log: DailyLog | undefined;
  streak: number;
  onLog: (count: number) => void;
  onDelete: () => void;
};

export default function HabitItem({ habit, log, streak, onLog, onDelete }: Props) {
  const count = log?.count ?? 0;
  const done = count >= habit.targetCount;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  const celebrate = () => {
    Animated.sequence([
      Animated.spring(scaleAnim, { toValue: 1.15, useNativeDriver: true, speed: 40 }),
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 20 }),
    ]).start();
    Animated.sequence([
      Animated.timing(glowAnim, { toValue: 1, duration: 150, useNativeDriver: false }),
      Animated.timing(glowAnim, { toValue: 0, duration: 400, useNativeDriver: false }),
    ]).start();
  };

  const handleToggle = () => {
    if (habit.type === 'binary') {
      const next = done ? 0 : 1;
      onLog(next);
      if (!done) {
        if (Platform.OS !== 'web') {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        celebrate();
      }
    }
  };

  const handleIncrement = () => {
    if (count >= habit.targetCount) return;
    const next = count + 1;
    onLog(next);
    if (Platform.OS !== 'web') {
      if (next >= habit.targetCount) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    }
    if (next >= habit.targetCount) celebrate();
  };

  const handleDecrement = () => {
    if (count <= 0) return;
    onLog(count - 1);
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const bgColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#ffffff', `${habit.color}18`],
  });

  return (
    <Animated.View style={[styles.card, { backgroundColor: bgColor }]}>
      <View style={styles.left}>
        {habit.type === 'binary' ? (
          <TouchableOpacity onPress={handleToggle} activeOpacity={0.7}>
            <Animated.View
              style={[
                styles.checkbox,
                done && { backgroundColor: habit.color, borderColor: habit.color },
                { transform: [{ scale: scaleAnim }] },
              ]}
            >
              {done && <Text style={styles.check}>✓</Text>}
            </Animated.View>
          </TouchableOpacity>
        ) : (
          <View style={styles.stepper}>
            <TouchableOpacity onPress={handleDecrement} style={styles.stepBtn}>
              <Text style={[styles.stepBtnText, { color: habit.color }]}>−</Text>
            </TouchableOpacity>
            <Animated.Text style={[styles.stepCount, done && { color: habit.color }, { transform: [{ scale: scaleAnim }] }]}>
              {count}/{habit.targetCount}
            </Animated.Text>
            <TouchableOpacity onPress={handleIncrement} style={styles.stepBtn} disabled={done}>
              <Text style={[styles.stepBtnText, { color: done ? '#C7C7CC' : habit.color }]}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.mid}>
        <View style={styles.iconNameRow}>
          <Text style={styles.icon}>{habit.icon}</Text>
          <Text style={[styles.name, done && styles.nameDone]} numberOfLines={1}>
            {habit.name}
          </Text>
        </View>
        {streak > 0 && (
          <Text style={styles.streak}>🔥 {streak} day{streak !== 1 ? 's' : ''}</Text>
        )}
      </View>

      <TouchableOpacity
        onPress={onDelete}
        hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
      >
        <Text style={styles.del}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 5,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  left: { marginRight: 12 },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#D1D1D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: { color: '#fff', fontSize: 14, fontWeight: '700' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  stepBtn: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  stepBtnText: { fontSize: 22, fontWeight: '300', lineHeight: 26 },
  stepCount: { fontSize: 14, fontWeight: '600', color: '#1C1C1E', minWidth: 40, textAlign: 'center' },
  mid: { flex: 1 },
  iconNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  icon: { fontSize: 18 },
  name: { fontSize: 16, fontWeight: '500', color: '#1C1C1E', flex: 1 },
  nameDone: { color: '#8E8E93', textDecorationLine: 'line-through' },
  streak: { fontSize: 12, color: '#FF9500', marginTop: 3, fontWeight: '500' },
  del: { color: '#C7C7CC', fontSize: 16, fontWeight: '600', paddingLeft: 8 },
});
