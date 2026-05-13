import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Theme } from '../constants/theme';

type Props = { active: boolean; onPress: () => void };

export function ProfileIcon({ active, onPress }: Props) {
  return (
    <Pressable onPress={onPress} hitSlop={8}>
      <Text style={[styles.icon, active && styles.iconActive]}>👤</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  icon: { fontSize: 19, color: Theme.colors.textMuted },
  iconActive: { color: '#7FA105' },
});
