import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar
} from 'react-native';
import { Theme, GlobalStyles } from '../theme/AppStyles';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type ProductDetailNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ProductDetail'>;

interface Props {
  navigation: ProductDetailNavigationProp;
}

const ProductDetailScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={GlobalStyles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoriteBtn}>
           <Text style={styles.heartIcon}>♥</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.imageSection}>
        <Image 
          source={{ uri: 'file:///Users/dev-07/.gemini/antigravity/brain/bf622152-ae09-4927-a149-86b855b19100/skincare_product_bottle_1778154445923.png' }} 
          style={styles.mainImage} 
        />
        <View style={styles.pagination}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>

      <View style={styles.detailsCard}>
        <View style={styles.titleRow}>
          <View>
            <Text style={styles.productName}>Green Grape</Text>
            <Text style={styles.productSize}>30ml</Text>
          </View>
          <View style={styles.priceContainer}>
             <Text style={styles.price}>$150</Text>
          </View>
        </View>

        <Text style={styles.description}>
          A refreshing serum enriched with Green Grape extract to hydrate and revitalize your skin. Lightweight and non-greasy formula.
        </Text>

        <View style={styles.footer}>
          <TouchableOpacity style={GlobalStyles.button}>
            <Text style={GlobalStyles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: Theme.spacing.lg,
    zIndex: 10,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    ...Theme.shadow.soft,
  },
  backIcon: {
    fontSize: 24,
    color: '#000',
  },
  favoriteBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    ...Theme.shadow.soft,
  },
  heartIcon: {
    fontSize: 20,
    color: Theme.colors.primary,
  },
  imageSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainImage: {
    width: 250,
    height: 350,
    resizeMode: 'contain',
  },
  pagination: {
    flexDirection: 'row',
    marginTop: Theme.spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ddd',
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: Theme.colors.primary,
    width: 20,
  },
  detailsCard: {
    backgroundColor: 'white',
    borderTopLeftRadius: Theme.borderRadius.xl,
    borderTopRightRadius: Theme.borderRadius.xl,
    padding: Theme.spacing.xl,
    paddingBottom: Theme.spacing.xxl,
    ...Theme.shadow.medium,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  productName: {
    ...Theme.typography.h1,
    color: Theme.colors.textPrimary,
  },
  productSize: {
    ...Theme.typography.bodyMedium,
    color: Theme.colors.textSecondary,
  },
  priceContainer: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
  },
  price: {
    ...Theme.typography.h2,
    color: Theme.colors.textPrimary,
  },
  description: {
    ...Theme.typography.bodyMedium,
    color: Theme.colors.textSecondary,
    lineHeight: 24,
    marginBottom: Theme.spacing.xl,
  },
  footer: {
    marginTop: Theme.spacing.md,
  },
});

export default ProductDetailScreen;
