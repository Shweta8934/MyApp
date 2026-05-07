import React, { useEffect } from 'react';
import { View, StyleSheet, Animated, StatusBar } from 'react-native';
import { Theme, GlobalStyles } from '../theme/AppStyles';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type SplashScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

interface Props {
  navigation: SplashScreenNavigationProp;
}

const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[GlobalStyles.container, GlobalStyles.centerContent]}>
      <StatusBar barStyle="dark-content" backgroundColor={Theme.colors.background} />
      <Animated.View style={{ opacity: fadeAnim }}>
        <View style={styles.logoCircle}>
          <View style={styles.logoInner} />
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoInner: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Theme.colors.primary,
  },
});

export default SplashScreen;
