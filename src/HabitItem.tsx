import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { Habit } from './types';

type Props = {
  habit: Habit;
  done: boolean;
  streak: number;
  onToggle: () => void;
  onDelete: () => void;
};

export default function HabitItem({ habit, done, streak, onToggle, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onToggle} activeOpacity={0.7} style={styles.row}>
        <View style={[styles.checkbox, done && styles.checkboxDone]}>
          {done && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <View style={styles.info}>
          <Text style={[styles.name, done && styles.nameDone]} numberOfLines={1}>
            {habit.name}
          </Text>
          {streak > 0 && (
            <Text style={styles.streak}>
              🔥 {streak} day{streak !== 1 ? 's' : ''}
            </Text>
          )}
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={onDelete}
        style={styles.deleteBtn}
        hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
      >
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#D1D1D6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  checkboxDone: {
    backgroundColor: '#34C759',
    borderColor: '#34C759',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1C1C1E',
  },
  nameDone: {
    color: '#8E8E93',
    textDecorationLine: 'line-through',
  },
  streak: {
    fontSize: 12,
    color: '#FF9500',
    marginTop: 3,
    fontWeight: '500',
  },
  deleteBtn: {
    paddingLeft: 12,
  },
  deleteText: {
    color: '#C7C7CC',
    fontSize: 16,
    fontWeight: '600',
  },
});
