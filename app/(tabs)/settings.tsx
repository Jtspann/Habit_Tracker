import React, { useState } from 'react';
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Platform,
  Alert,
  TextInput,
  Modal,
  KeyboardAvoidingView,
} from 'react-native';
import { useApp } from '../../src/context';
import { requestPermission, scheduleDaily, cancelAll } from '../../src/notifications';

export default function SettingsScreen() {
  const { state, dispatch } = useApp();
  const { settings } = state;
  const [timeModal, setTimeModal] = useState(false);
  const [newTime, setNewTime] = useState('08:00');

  const toggleNotifications = async (val: boolean) => {
    if (val && Platform.OS !== 'web') {
      const granted = await requestPermission();
      if (!granted) {
        Alert.alert('Permission needed', 'Enable notifications in your device settings to receive habit reminders.');
        return;
      }
      await scheduleDaily(settings.notificationTimes);
    } else {
      await cancelAll();
    }
    dispatch({ type: 'UPDATE_SETTINGS', payload: { notificationsEnabled: val } });
  };

  const addTime = async () => {
    if (!/^\d{2}:\d{2}$/.test(newTime)) {
      Alert.alert('Invalid format', 'Please enter time as HH:MM (e.g. 08:00)');
      return;
    }
    if (settings.notificationTimes.includes(newTime)) {
      setTimeModal(false);
      return;
    }
    const updated = [...settings.notificationTimes, newTime].sort();
    dispatch({ type: 'UPDATE_SETTINGS', payload: { notificationTimes: updated } });
    if (settings.notificationsEnabled) await scheduleDaily(updated);
    setTimeModal(false);
    setNewTime('08:00');
  };

  const removeTime = async (t: string) => {
    const updated = settings.notificationTimes.filter(x => x !== t);
    dispatch({ type: 'UPDATE_SETTINGS', payload: { notificationTimes: updated } });
    if (settings.notificationsEnabled) await scheduleDaily(updated);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headerBar}>
          <Text style={styles.title}>Settings</Text>
        </View>

        {/* Notifications */}
        <Text style={styles.sectionLabel}>Notifications</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Text style={styles.rowIcon}>🔔</Text>
              <View>
                <Text style={styles.rowTitle}>Daily reminders</Text>
                <Text style={styles.rowSubtitle}>Get nudged to check in on your habits</Text>
              </View>
            </View>
            <Switch
              value={settings.notificationsEnabled}
              onValueChange={toggleNotifications}
              trackColor={{ true: '#34C759', false: '#E5E5EA' }}
              thumbColor="#fff"
            />
          </View>

          {settings.notificationsEnabled && (
            <>
              <View style={styles.divider} />
              <Text style={styles.timesLabel}>Reminder times</Text>
              {settings.notificationTimes.map(t => (
                <View key={t} style={styles.timeRow}>
                  <Text style={styles.timeText}>{formatTime(t)}</Text>
                  <TouchableOpacity onPress={() => removeTime(t)}>
                    <Text style={styles.removeTime}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ))}
              <TouchableOpacity style={styles.addTimeBtn} onPress={() => setTimeModal(true)}>
                <Text style={styles.addTimeBtnText}>+ Add reminder time</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* About */}
        <Text style={styles.sectionLabel}>About</Text>
        <View style={styles.card}>
          <View style={styles.aboutRow}>
            <Text style={styles.appName}>HabitTracker</Text>
            <Text style={styles.version}>Version 1.0.0</Text>
          </View>
          <View style={styles.divider} />
          <Text style={styles.aboutText}>
            Build powerful habits through daily practice, streak tracking, and curated challenges.
          </Text>
        </View>
      </ScrollView>

      {/* Add time modal */}
      <Modal visible={timeModal} transparent animationType="slide">
        <KeyboardAvoidingView
          style={styles.overlay}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Add Reminder Time</Text>
            <TextInput
              style={styles.timeInput}
              value={newTime}
              onChangeText={setNewTime}
              placeholder="HH:MM"
              keyboardType="numbers-and-punctuation"
              autoFocus
              maxLength={5}
            />
            <View style={styles.sheetActions}>
              <TouchableOpacity
                style={[styles.sheetBtn, styles.cancelBtn]}
                onPress={() => { setTimeModal(false); setNewTime('08:00'); }}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.sheetBtn, styles.saveBtn]} onPress={addTime}>
                <Text style={styles.saveText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

function formatTime(t: string): string {
  const [h, m] = t.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, '0')} ${ampm}`;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F2F7' },
  scroll: { paddingBottom: 40 },
  headerBar: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  title: { fontSize: 34, fontWeight: '800', color: '#1C1C1E' },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: '#8E8E93', paddingHorizontal: 20, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  row: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  rowLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowIcon: { fontSize: 22 },
  rowTitle: { fontSize: 16, fontWeight: '600', color: '#1C1C1E' },
  rowSubtitle: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: '#E5E5EA', marginHorizontal: 16 },
  timesLabel: { fontSize: 13, fontWeight: '600', color: '#8E8E93', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 4 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10 },
  timeText: { fontSize: 16, fontWeight: '500', color: '#1C1C1E' },
  removeTime: { fontSize: 14, color: '#FF3B30', fontWeight: '500' },
  addTimeBtn: { padding: 14, alignItems: 'center' },
  addTimeBtnText: { color: '#34C759', fontSize: 16, fontWeight: '600' },
  aboutRow: { padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  appName: { fontSize: 17, fontWeight: '700', color: '#1C1C1E' },
  version: { fontSize: 14, color: '#8E8E93' },
  aboutText: { padding: 16, paddingTop: 12, fontSize: 14, color: '#636366', lineHeight: 20 },
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24, paddingBottom: 40 },
  sheetTitle: { fontSize: 18, fontWeight: '700', color: '#1C1C1E', marginBottom: 16 },
  timeInput: { backgroundColor: '#F2F2F7', borderRadius: 12, padding: 14, fontSize: 24, fontWeight: '600', color: '#1C1C1E', textAlign: 'center', marginBottom: 20, letterSpacing: 4 },
  sheetActions: { flexDirection: 'row', gap: 12 },
  sheetBtn: { flex: 1, borderRadius: 12, padding: 14, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#F2F2F7' },
  cancelText: { color: '#1C1C1E', fontWeight: '600', fontSize: 16 },
  saveBtn: { backgroundColor: '#34C759' },
  saveText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
