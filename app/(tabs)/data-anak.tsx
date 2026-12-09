import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import Screen, { screenStyles } from '@/components/Screen';
import { getChildren } from '@/services/api';
import { Child } from '@/types';

export default function DataAnakScreen() {
  const [children, setChildren] = useState<Child[]>([]);

  useEffect(() => {
    let alive = true;
    getChildren().then((c) => alive && setChildren(c));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <Screen title="Data Anak">
      {children.map((c) => (
        <Text key={c.id} style={screenStyles.card}>
          <Text style={screenStyles.h}>{c.name}{'\n'}</Text>
          <Text style={screenStyles.p}>
            {c.ageMonths} bulan • {c.heightCm} cm • {c.weightKg} kg
          </Text>
        </Text>
      ))}
    </Screen>
  );
}
