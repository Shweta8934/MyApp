import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Theme } from '../constants/theme';
import { ProfileIcon } from './ProfileIcon';

export type TabKey = 'home' | 'fav' | 'cart' | 'profile';

type Props = {
  activeTab: TabKey;
  cartCount: number;
  onPress: (tab: TabKey) => void;
};

export function BottomTab({ activeTab, cartCount, onPress }: Props) {
  return (
    <View style={styles.bottomNav}>
      <Pressable style={[styles.pill, activeTab === 'home' && styles.pillActive]} onPress={() => onPress('home')}><Text style={[styles.icon, activeTab === 'home' && styles.iconActive]}>⌂</Text></Pressable>
      <Pressable style={[styles.pill, activeTab === 'fav' && styles.pillActive]} onPress={() => onPress('fav')}><Text style={[styles.icon, activeTab === 'fav' && styles.iconActive]}>♡</Text></Pressable>
      <Pressable style={[styles.pill, activeTab === 'cart' && styles.pillActive]} onPress={() => onPress('cart')}>
        <Text style={[styles.icon, activeTab === 'cart' && styles.iconActive]}>🛍</Text>
        {cartCount > 0 ? <View style={styles.badge}><Text style={styles.badgeText}>{cartCount}</Text></View> : null}
      </Pressable>
      <View style={[styles.pill, activeTab === 'profile' && styles.pillActive]}>
        <ProfileIcon active={activeTab === 'profile'} onPress={() => onPress('profile')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: { position: 'absolute', bottom: 14, left: 22, right: 22, height: 64, borderRadius: 32, backgroundColor: Theme.colors.surface, borderWidth: 1, borderColor: Theme.colors.border, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', elevation: 4 },
  pill: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  pillActive: { backgroundColor: Theme.colors.accentSoft },
  icon: { fontSize: 19, color: '#788270' },
  iconActive: { color: '#7FA105' },
  badge: { position: 'absolute', top: -2, right: -2, minWidth: 16, height: 16, borderRadius: 8, backgroundColor: Theme.colors.danger, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  badgeText: { color: Theme.colors.surface, fontSize: 10, fontWeight: '700' },
});
