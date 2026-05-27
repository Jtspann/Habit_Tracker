import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  data: number[]; // 0–1 completion rates, one per day
  color: string;
  labels?: string[]; // short day labels e.g. 'M', 'T'
};

export default function MiniBarChart({ data, color, labels }: Props) {
  const maxVal = Math.max(...data, 0.01);

  return (
    <View style={styles.container}>
      <View style={styles.bars}>
        {data.map((v, i) => (
          <View key={i} style={styles.barCol}>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.barFill,
                  {
                    height: `${(v / maxVal) * 100}%`,
                    backgroundColor: v >= 1 ? color : v > 0 ? `${color}80` : '#E5E5EA',
                  },
                ]}
              />
            </View>
            {labels && <Text style={styles.barLabel}>{labels[i]}</Text>}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  bars: { flexDirection: 'row', alignItems: 'flex-end', height: 56, gap: 4 },
  barCol: { flex: 1, alignItems: 'center' },
  barTrack: { flex: 1, width: '100%', justifyContent: 'flex-end' },
  barFill: { width: '100%', borderRadius: 4, minHeight: 3 },
  barLabel: { fontSize: 10, color: '#8E8E93', marginTop: 4 },
});
