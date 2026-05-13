import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { appStyles as styles } from '../styles/appStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

export default function ProductDetailScreen({ navigation, route }: Props) {
  const { name, price, ml, color, category } = route.params;

  return (
    <View style={styles.screenWrap}>
      <Pressable onPress={() => navigation.goBack()}><Text style={styles.back}>← Back</Text></Pressable>
      <View style={styles.detailsCard}>
        <View style={[styles.detailsImage, { backgroundColor: color }]}><Text style={styles.detailsEmoji}>🧴</Text></View>
        <Text style={styles.detailsName}>{name}</Text>
        <Text style={styles.detailsMeta}>{category} • {ml}</Text>
        <Text style={styles.detailsPrice}>{price}</Text>
        <Pressable style={styles.button} onPress={() => navigation.navigate('Dashboard')}><Text style={styles.buttonText}>Back to Shop</Text></Pressable>
      </View>
    </View>
  );
}
