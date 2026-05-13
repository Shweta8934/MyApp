import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { appStyles as styles } from '../styles/appStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#9CA3AF" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#9CA3AF" secureTextEntry />
      <Pressable style={styles.button} onPress={() => navigation.replace('Dashboard')}><Text style={styles.buttonText}>Sign In</Text></Pressable>
    </View>
  );
}
