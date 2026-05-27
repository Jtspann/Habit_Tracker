import React, { useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { useApp } from '../../src/context';
import { dateLabel } from '../../src/utils';

type DayEntry = {
  date: string;
  items: { habitName: string; icon: string; color: string; count: number; target: number }[];
};

export default function HistoryScreen() {
  const { state } = useApp();

  const grouped = useMemo<DayEntry[]>(() => {
    const byDate: Record<string, DayEntry> = {};
    for (const log of state.logs) {
      if (log.count === 0) continue;
      const habit = state.habits.find(h => h.id === log.habitId);
      if (!habit) continue;
      if (!byDate[log.date]) byDate[log.date] = { date: log.date, items: [] };
      byDate[log.date].items.push({
        habitName: habit.name,
        icon: habit.icon,
        color: habit.color,
        count: log.count,
        target: habit.targetCount,
      });
    }
    return Object.values(byDate).sort((a, b) => b.date.localeCompare(a.date));
  }, [state.logs, state.habits]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.headerBar}>
        <Text style={styles.title}>History</Text>
      </View>

      {grouped.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>📅</Text>
          <Text style={styles.emptyText}>No history yet.</Text>
          <Text style={styles.emptySubtext}>Start checking off habits on the Today tab!</Text>
        </View>
      ) : (
        <FlatList
          data={grouped}
          keyExtractor={d => d.date}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.dayGroup}>
              <Text style={styles.dayLabel}>{dateLabel(item.date)}</Text>
              {item.items.map((entry, i) => (
                <View key={i} style={styles.logRow}>
                  <View style={[styles.iconBadge, { backgroundColor: `${entry.color}20` }]}>
                    <Text style={styles.logIcon}>{entry.icon}</Text>
                  </View>
                  <Text style={styles.logName} numberOfLines={1}>{entry.habitName}</Text>
                  <Text style={[styles.logCount, { color: entry.color }]}>
                    {entry.count}/{entry.target}
                  </Text>
                  {entry.count >= entry.target && <Text style={styles.done}>✓</Text>}
                </View>
              ))}
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  headerBar: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8 },
  title: { fontSize: 34, fontWeight: '800', color: '#1C1C1E' },
  list: { padding: 16, paddingTop: 8 },
  dayGroup: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  dayLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8E8E93',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#F2F2F7',
    gap: 10,
  },
  iconBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logIcon: { fontSize: 18 },
  logName: { flex: 1, fontSize: 15, color: '#1C1C1E', fontWeight: '500' },
  logCount: { fontSize: 14, fontWeight: '600' },
  done: { fontSize: 15, color: '#34C759', fontWeight: '700' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  emptyIcon: { fontSize: 56 },
  emptyText: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },
  emptySubtext: { fontSize: 15, color: '#8E8E93', textAlign: 'center', paddingHorizontal: 32 },
});
