import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar
} from 'react-native';
import { Theme, GlobalStyles } from '../theme/AppStyles';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type OnboardingNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;

interface Props {
  navigation: OnboardingNavigationProp;
}

const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <View style={styles.backgroundImage}>
        <SafeAreaView style={styles.overlay}>
          <View style={styles.content}>
            <View style={[GlobalStyles.glassCard, styles.glassCardExtra]}>
              <Text style={styles.title}>Skincare Product & Cosmetics</Text>
              <Text style={styles.subtitle}>
                Beauty gives you the confidence you deserve
              </Text>
              
              <TouchableOpacity 
                style={[GlobalStyles.button, styles.wideButton]}
                onPress={() => navigation.navigate('Login')}
                activeOpacity={0.8}
              >
                <Text style={GlobalStyles.buttonText}>Get Started</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  content: {
    padding: Theme.spacing.md,
    paddingBottom: Theme.spacing.xl,
  },
  glassCardExtra: {
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  title: {
    ...Theme.typography.h1,
    textAlign: 'center',
    color: '#000',
    marginBottom: Theme.spacing.sm,
  },
  subtitle: {
    ...Theme.typography.bodyMedium,
    textAlign: 'center',
    color: '#4a4a4a',
    marginBottom: Theme.spacing.xl,
    lineHeight: 22,
  },
  wideButton: {
    width: '100%',
    height: 56,
  },
});

export default OnboardingScreen;
