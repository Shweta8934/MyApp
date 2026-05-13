import React from 'react';
import { Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { appStyles as styles } from '../styles/appStyles';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
  React.useEffect(() => {
    const t = setTimeout(() => navigation.replace('Login'), 1800);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <View style={styles.splashWrap}>
      <View style={styles.logoOuter}><View style={styles.logoInner} /></View>
      <Text style={styles.title}>MyApp</Text>
      <Text style={styles.subtitle}>Loading...</Text>
    </View>
  );
}
