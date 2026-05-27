import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useApp } from '../src/context';

export default function ChallengeComplete() {
  const { state } = useApp();
  const challenge = state.activeChallenge;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, delay: 200, speed: 8 }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true, delay: 100 }),
    ]).start();
  }, []);

  return (
    <LinearGradient
      colors={[challenge?.color ?? '#34C759', '#1C1C1E']}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <SafeAreaView style={styles.safe}>
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
          <Animated.Text style={[styles.badge, { transform: [{ scale: scaleAnim }] }]}>
            {challenge?.badge ?? '🏆'}
          </Animated.Text>
          <Text style={styles.congrats}>Challenge Complete!</Text>
          <Text style={styles.challengeTitle}>{challenge?.title}</Text>
          <Text style={styles.message}>
            You showed up every day and made it happen. That's what separates people who talk about change from people who actually make it.
          </Text>

          <TouchableOpacity style={styles.btn} onPress={() => router.replace('/(tabs)')}>
            <Text style={styles.btnText}>Keep the momentum →</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.ghost} onPress={() => router.replace('/(tabs)/challenges')}>
            <Text style={styles.ghostText}>Browse more challenges</Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 16,
  },
  badge: { fontSize: 96 },
  congrats: { fontSize: 14, fontWeight: '700', color: 'rgba(255,255,255,0.7)', letterSpacing: 2, textTransform: 'uppercase' },
  challengeTitle: { fontSize: 28, fontWeight: '800', color: '#fff', textAlign: 'center' },
  message: { fontSize: 16, color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 24, marginTop: 8 },
  btn: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 32,
    marginTop: 16,
    width: '100%',
    alignItems: 'center',
  },
  btnText: { color: '#1C1C1E', fontSize: 17, fontWeight: '700' },
  ghost: { padding: 12 },
  ghostText: { color: 'rgba(255,255,255,0.7)', fontSize: 15 },
});
