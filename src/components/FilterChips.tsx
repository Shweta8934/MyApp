import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Theme } from '../constants/theme';

type Props<T extends string> = {
  items: readonly T[];
  value: T;
  onChange: (value: T) => void;
};

export function FilterChips<T extends string>({ items, value, onChange }: Props<T>) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {items.map((item) => {
        const active = item === value;
        return (
          <Pressable key={item} style={[styles.chip, active && styles.chipActive]} onPress={() => onChange(item)}>
            <Text style={[styles.text, active && styles.textActive]}>{item}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: Theme.spacing.lg, paddingBottom: Theme.spacing.sm, alignItems: 'flex-start' },
  chip: {
    height: 38,
    paddingHorizontal: 15,
    borderRadius: Theme.radius.full,
    marginRight: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: Theme.colors.surface,
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: '#B8DE3D', borderColor: '#B8DE3D' },
  text: {
    ...Theme.typography.caption,
    fontFamily: Theme.typography.family,
    lineHeight: 16,
    includeFontPadding: false,
    textAlignVertical: 'center',
    color: '#374151',
  },
  textActive: { color: Theme.colors.text },
});
