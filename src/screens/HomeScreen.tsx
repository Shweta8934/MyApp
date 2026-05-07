import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  TouchableOpacity, 
  SafeAreaView,
  FlatList
} from 'react-native';
import { Theme, GlobalStyles } from '../theme/AppStyles';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type HomeNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeNavigationProp;
}

const CATEGORIES = ['All', 'Women', 'Man', 'Kids', 'Parents'];
const PRODUCTS = [
  { id: '1', name: 'Re:dence', price: '$160', image: 'file:///Users/dev-07/.gemini/antigravity/brain/bf622152-ae09-4927-a149-86b855b19100/skincare_product_bottle_1778154445923.png' },
  { id: '2', name: 'Greenling', price: '$150', image: 'file:///Users/dev-07/.gemini/antigravity/brain/bf622152-ae09-4927-a149-86b855b19100/skincare_product_bottle_1778154445923.png' },
  { id: '3', name: 'Coralina CE', price: '$180', image: 'file:///Users/dev-07/.gemini/antigravity/brain/bf622152-ae09-4927-a149-86b855b19100/skincare_product_bottle_1778154445923.png' },
  { id: '4', name: 'Coralina CE', price: '$180', image: 'file:///Users/dev-07/.gemini/antigravity/brain/bf622152-ae09-4927-a149-86b855b19100/skincare_product_bottle_1778154445923.png' },
];

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={[GlobalStyles.container, { backgroundColor: '#fff' }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Collections</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContent}
      >
        {CATEGORIES.map((cat, index) => (
          <TouchableOpacity 
            key={cat} 
            style={[
              styles.categoryChip, 
              index === 0 && styles.categoryChipActive
            ]}
          >
            <Text style={[
              styles.categoryText,
              index === 0 && styles.categoryTextActive
            ]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={PRODUCTS}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.productList}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.productCard} 
            onPress={() => navigation.navigate('ProductDetail')}
          >
            <View style={styles.imageContainer}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <TouchableOpacity style={styles.favoriteBtn}>
                <Text style={styles.heartIcon}>♥</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.infoContainer}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <View style={styles.bottomNav}>
        <View style={styles.navContent}>
          <TouchableOpacity style={styles.navItemActive}>
             <Text style={styles.navIcon}>⌂</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
             <Text style={styles.navIcon}>♡</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
             <Text style={styles.navIcon}>🛍</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
             <Text style={styles.navIcon}>👤</Text>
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
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.md,
  },
  headerTitle: {
    ...Theme.typography.h2,
    color: '#000',
  },
  seeAll: {
    ...Theme.typography.caption,
    color: '#666',
  },
  categoryScroll: {
    maxHeight: 60,
    marginTop: Theme.spacing.md,
  },
  categoryContent: {
    paddingHorizontal: Theme.spacing.lg,
    alignItems: 'center',
  },
  categoryChip: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.full,
    backgroundColor: '#fff',
    marginRight: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: '#eee',
  },
  categoryChipActive: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  categoryText: {
    ...Theme.typography.caption,
    color: '#000',
  },
  categoryTextActive: {
    color: '#000',
    fontWeight: 'bold',
  },
  productList: {
    padding: Theme.spacing.md,
    paddingBottom: 100,
  },
  productCard: {
    flex: 1,
    margin: Theme.spacing.sm,
    backgroundColor: '#fff',
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  imageContainer: {
    width: '100%',
    height: 150,
    backgroundColor: Theme.colors.sage,
    borderRadius: Theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width: 100,
    height: 120,
    resizeMode: 'contain',
  },
  favoriteBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartIcon: {
    color: '#ccc',
    fontSize: 14,
  },
  infoContainer: {
    marginTop: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.xs,
  },
  productName: {
    ...Theme.typography.bodyMedium,
    fontWeight: 'bold',
    color: '#000',
  },
  productPrice: {
    ...Theme.typography.caption,
    color: '#000',
    marginTop: 2,
    fontWeight: '600',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 30,
    left: Theme.spacing.xl,
    right: Theme.spacing.xl,
    height: 60,
    backgroundColor: 'white',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#eee',
    justifyContent: 'center',
  },
  navContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navItemActive: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 20,
    color: '#000',
  },
});

export default HomeScreen;
