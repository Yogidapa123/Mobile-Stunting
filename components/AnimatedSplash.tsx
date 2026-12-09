import React, { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';
import AppLogo from './AppLogo';

interface AnimatedSplashProps {
  /** Splash only finishes once the app is ready (auth state loaded). */
  ready: boolean;
  onFinish: () => void;
}

/** Intro animation: logo pops in, title slides up, then everything fades out. */
export default function AnimatedSplash({ ready, onFinish }: AnimatedSplashProps) {
  const logoScale = useState(() => new Animated.Value(0.2))[0];
  const logoOpacity = useState(() => new Animated.Value(0))[0];
  const ring = useState(() => new Animated.Value(0))[0];
  const textOpacity = useState(() => new Animated.Value(0))[0];
  const textShift = useState(() => new Animated.Value(24))[0];
  const fade = useState(() => new Animated.Value(1))[0];
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoOpacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.spring(logoScale, { toValue: 1, friction: 5, tension: 70, useNativeDriver: true }),
        Animated.timing(ring, { toValue: 1, duration: 900, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(textOpacity, { toValue: 1, duration: 450, useNativeDriver: true }),
        Animated.timing(textShift, { toValue: 0, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.delay(700),
    ]).start(() => {
      setIntroFinished(true);
    });
  }, [logoOpacity, logoScale, ring, textOpacity, textShift]);

  useEffect(() => {
    if (!introFinished || !ready) return;
    Animated.timing(fade, { toValue: 0, duration: 350, useNativeDriver: true }).start(() => onFinish());
  }, [introFinished, ready, fade, onFinish]);

  return (
    <Animated.View style={[styles.root, { opacity: fade }]} pointerEvents="auto">
      <View style={styles.center}>
        <Animated.View
          style={[
            styles.ring,
            {
              opacity: ring.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0] }),
              transform: [{ scale: ring.interpolate({ inputRange: [0, 1], outputRange: [0.8, 2.2] }) }],
            },
          ]}
        />
        <Animated.View style={{ opacity: logoOpacity, transform: [{ scale: logoScale }] }}>
          <AppLogo size={130} />
        </Animated.View>
      </View>
      <Animated.View style={{ opacity: textOpacity, transform: [{ translateY: textShift }], alignItems: 'center' }}>
        <Text style={styles.title}>E-POSYANDU</Text>
        <Text style={styles.mawar}>MAWAR</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  center: { width: 130, height: 130, alignItems: 'center', justifyContent: 'center', marginBottom: 28 },
  ring: { position: 'absolute', width: 130, height: 130, borderRadius: 65, backgroundColor: '#FFFFFF' },
  title: { fontSize: 32, fontWeight: '900', color: '#FFFFFF', letterSpacing: 1 },
  mawar: { fontSize: 40, fontWeight: '900', color: '#FFD0D0', letterSpacing: 2, lineHeight: 46 },
});
