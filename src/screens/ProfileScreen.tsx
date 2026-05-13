import React from 'react';
import { Text, View } from 'react-native';
import { appStyles as styles } from '../styles/appStyles';

export default function ProfileScreen() {
  return (
    <View style={styles.screenWrap}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.detailsCard}>
        <Text style={styles.productName}>Riya Sharma</Text>
        <Text style={styles.productMeta}>riya.sharma@example.com</Text>
        <Text style={styles.productMeta}>+91 98765 43210</Text>
        <Text style={styles.productMeta}>Membership: Glow Plus</Text>
      </View>
    </View>
  );
}
