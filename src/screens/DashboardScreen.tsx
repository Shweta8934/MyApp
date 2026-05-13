import React from 'react';
import { FlatList, Modal, Pressable, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTab, type TabKey } from '../components/BottomTab';
import { FilterChips } from '../components/FilterChips';
import { RootStackParamList } from '../navigation/types';
import { appStyles as styles } from '../styles/appStyles';

type Category = 'All' | 'Serum' | 'Cleanser' | 'Toner' | 'Moisturizer';

type Product = RootStackParamList['ProductDetail'];

type Props = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

const CATEGORIES: readonly Category[] = ['All', 'Serum', 'Cleanser', 'Toner', 'Moisturizer'];
const PRODUCTS: Product[] = [
  { id: '1', name: 'Re:dence', price: '$160', ml: '30ml', color: '#D9E88E', category: 'Serum' },
  { id: '2', name: 'Greenling', price: '$150', ml: '50ml', color: '#C7E8E7', category: 'Toner' },
  { id: '3', name: 'Coralina CE', price: '$180', ml: '30ml', color: '#F0E1AF', category: 'Cleanser' },
  { id: '4', name: 'Leafdrop', price: '$170', ml: '40ml', color: '#D5E9B8', category: 'Moisturizer' },
];

export default function DashboardScreen({ navigation }: Props) {
  const [activeCategory, setActiveCategory] = React.useState<Category>('All');
  const [activeTab, setActiveTab] = React.useState<TabKey>('home');
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const [cart, setCart] = React.useState<Record<string, number>>({});
  const [logoutModalVisible, setLogoutModalVisible] = React.useState(false);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };
  const addToCart = (id: string) => setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  const removeFromCart = (id: string) => setCart((prev) => {
    const next = (prev[id] ?? 0) - 1;
    if (next <= 0) {
      const rest = { ...prev };
      delete rest[id];
      return rest;
    }
    return { ...prev, [id]: next };
  });

  const onTabPress = (tab: TabKey) => {
    setActiveTab(tab);
    if (tab === 'profile') {
      navigation.navigate('Profile');
      return;
    }
    if (tab === 'home') setActiveCategory('All');
  };

  const byCategory = activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCategory);
  const data = activeTab === 'fav' ? byCategory.filter((p) => favorites.includes(p.id)) : activeTab === 'cart' ? byCategory.filter((p) => (cart[p.id] ?? 0) > 0) : byCategory;
  const cartCount = Object.values(cart).reduce((s, q) => s + q, 0);

  return (
    <View style={styles.screenWrap}>
      <View style={styles.headerRow}>
        <Text style={styles.dashboardTitle}>Collections</Text>
        <Pressable style={styles.logout} onPress={() => setLogoutModalVisible(true)}><Text style={styles.logoutText}>Logout</Text></Pressable>
      </View>
      <FilterChips items={CATEGORIES} value={activeCategory} onChange={setActiveCategory} />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <Pressable style={styles.productCard} onPress={() => navigation.navigate('ProductDetail', item)}>
            <View style={[styles.productImage, { backgroundColor: item.color }]}>
              <Text style={styles.dropper}>🧴</Text>
              <Pressable style={styles.heartBtn} onPress={() => toggleFavorite(item.id)}><Text style={styles.heart}>{favorites.includes(item.id) ? '♥' : '♡'}</Text></Pressable>
            </View>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productMeta}>{item.ml}</Text>
            <Text style={styles.productPrice}>{item.price}</Text>
            {activeTab === 'cart' && (
              <View style={styles.qtyRow}>
                <Pressable style={styles.qtyBtn} onPress={() => removeFromCart(item.id)}><Text style={styles.qtyBtnText}>-</Text></Pressable>
                <Text style={styles.qtyText}>{cart[item.id] ?? 0}</Text>
                <Pressable style={styles.qtyBtn} onPress={() => addToCart(item.id)}><Text style={styles.qtyBtnText}>+</Text></Pressable>
              </View>
            )}
          </Pressable>
        )}
      />
      <BottomTab activeTab={activeTab} cartCount={cartCount} onPress={onTabPress} />

      <Modal visible={logoutModalVisible} transparent animationType="fade" onRequestClose={() => setLogoutModalVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Are you sure?</Text>
            <Text style={styles.modalMessage}>Do you want to logout from your account?</Text>
            <View style={styles.modalActions}>
              <Pressable style={[styles.modalBtn, styles.modalBtnSecondary]} onPress={() => setLogoutModalVisible(false)}><Text style={styles.modalBtnSecondaryText}>Cancel</Text></Pressable>
              <Pressable style={[styles.modalBtn, styles.modalBtnPrimary]} onPress={() => { setLogoutModalVisible(false); navigation.replace('Login'); }}><Text style={styles.modalBtnPrimaryText}>Logout</Text></Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
