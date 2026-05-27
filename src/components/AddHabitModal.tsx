import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import type { Habit, HabitType } from '../types';

const ICONS = ['💧', '🏃', '🧘', '📖', '💪', '🥗', '😴', '🎯', '⏰', '🤸', '📔', '🎵', '🍎', '☀️', '🚶', '🏋️'];
const COLORS = ['#34C759', '#007AFF', '#FF9500', '#FF3B30', '#AF52DE', '#5AC8FA', '#FF2D55', '#FFCC00'];

type Props = {
  visible: boolean;
  onClose: () => void;
  onAdd: (habit: Omit<Habit, 'id' | 'createdAt'>) => void;
};

export default function AddHabitModal({ visible, onClose, onAdd }: Props) {
  const [name, setName] = useState('');
  const [type, setType] = useState<HabitType>('binary');
  const [targetCount, setTargetCount] = useState(1);
  const [icon, setIcon] = useState('🎯');
  const [color, setColor] = useState('#34C759');

  const reset = () => {
    setName('');
    setType('binary');
    setTargetCount(1);
    setIcon('🎯');
    setColor('#34C759');
  };

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd({ name: trimmed, type, targetCount: type === 'binary' ? 1 : targetCount, icon, color });
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.sheet}>
          <Text style={styles.title}>New Habit</Text>

          <TextInput
            style={styles.input}
            placeholder="e.g. Drink water, Morning run…"
            placeholderTextColor="#8E8E93"
            value={name}
            onChangeText={setName}
            returnKeyType="done"
            autoFocus
          />

          {/* Type selector */}
          <Text style={styles.label}>Type</Text>
          <View style={styles.typeRow}>
            {(['binary', 'count'] as HabitType[]).map(t => (
              <TouchableOpacity
                key={t}
                style={[styles.typeBtn, type === t && { backgroundColor: color }]}
                onPress={() => setType(t)}
              >
                <Text style={[styles.typeBtnText, type === t && { color: '#fff' }]}>
                  {t === 'binary' ? 'Once a day' : 'Count-based'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {type === 'count' && (
            <>
              <Text style={styles.label}>Daily target</Text>
              <View style={styles.stepperRow}>
                <TouchableOpacity
                  style={styles.stepBtn}
                  onPress={() => setTargetCount(c => Math.max(1, c - 1))}
                >
                  <Text style={[styles.stepText, { color }]}>−</Text>
                </TouchableOpacity>
                <Text style={styles.stepVal}>{targetCount}</Text>
                <TouchableOpacity
                  style={styles.stepBtn}
                  onPress={() => setTargetCount(c => Math.min(99, c + 1))}
                >
                  <Text style={[styles.stepText, { color }]}>+</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          {/* Icon picker */}
          <Text style={styles.label}>Icon</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.iconScroll}>
            {ICONS.map(ic => (
              <TouchableOpacity
                key={ic}
                style={[styles.iconBtn, icon === ic && { backgroundColor: `${color}30`, borderColor: color }]}
                onPress={() => setIcon(ic)}
              >
                <Text style={styles.iconText}>{ic}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Color picker */}
          <Text style={styles.label}>Color</Text>
          <View style={styles.colorRow}>
            {COLORS.map(c => (
              <TouchableOpacity
                key={c}
                style={[styles.colorDot, { backgroundColor: c }, color === c && styles.colorDotSelected]}
                onPress={() => setColor(c)}
              />
            ))}
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={handleClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, { backgroundColor: color }]} onPress={handleAdd}>
              <Text style={styles.addText}>Add Habit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  title: { fontSize: 20, fontWeight: '700', color: '#1C1C1E', marginBottom: 16 },
  input: {
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#1C1C1E',
    marginBottom: 16,
  },
  label: { fontSize: 13, fontWeight: '600', color: '#8E8E93', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  typeRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  typeBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
  },
  typeBtnText: { fontSize: 14, fontWeight: '600', color: '#1C1C1E' },
  stepperRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 16 },
  stepBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  stepText: { fontSize: 28, fontWeight: '300' },
  stepVal: { fontSize: 22, fontWeight: '700', color: '#1C1C1E', minWidth: 30, textAlign: 'center' },
  iconScroll: { marginBottom: 16 },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: '#F2F2F7',
  },
  iconText: { fontSize: 22 },
  colorRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  colorDot: { width: 30, height: 30, borderRadius: 15 },
  colorDotSelected: { borderWidth: 3, borderColor: '#1C1C1E' },
  actions: { flexDirection: 'row', gap: 12 },
  btn: { flex: 1, borderRadius: 14, padding: 15, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#F2F2F7' },
  cancelText: { color: '#1C1C1E', fontWeight: '600', fontSize: 16 },
  addText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
