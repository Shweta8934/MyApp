import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  FlatList,
  Platform,
  Modal,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

type Product = {
  id: string;
  name: string;
  price: string;
  ml: string;
  color: string;
  category: Category;
};

type Category = 'All' | 'Serum' | 'Cleanser' | 'Toner' | 'Moisturizer';
type TabKey = 'home' | 'fav' | 'cart' | 'profile';

const CATEGORIES: Category[] = ['All', 'Serum', 'Cleanser', 'Toner', 'Moisturizer'];
const PRODUCTS: Product[] = [
  { id: '1', name: 'Re:dence', price: '$160', ml: '30ml', color: '#D9E88E', category: 'Serum' },
  { id: '2', name: 'Greenling', price: '$150', ml: '50ml', color: '#C7E8E7', category: 'Toner' },
  { id: '3', name: 'Coralina CE', price: '$180', ml: '30ml', color: '#F0E1AF', category: 'Cleanser' },
  { id: '4', name: 'Leafdrop', price: '$170', ml: '40ml', color: '#D5E9B8', category: 'Moisturizer' },
];

const FONT_FAMILY = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif',
  default: 'System',
});

const App = () => {
  const [screen, setScreen] = React.useState<'splash' | 'login' | 'dashboard' | 'details' | 'profile'>('splash');
  const [activeCategory, setActiveCategory] = React.useState<Category>('All');
  const [activeTab, setActiveTab] = React.useState<TabKey>('home');
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);
  const [logoutModalVisible, setLogoutModalVisible] = React.useState(false);
  const [cart, setCart] = React.useState<Record<string, number>>({});

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setScreen('login');
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filteredByCategory =
    activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter((item) => item.category === activeCategory);

  const dashboardData =
    activeTab === 'home'
      ? filteredByCategory
      : activeTab === 'fav'
        ? filteredByCategory.filter((item) => favorites.includes(item.id))
        : activeTab === 'cart'
          ? filteredByCategory.filter((item) => (cart[item.id] ?? 0) > 0)
          : filteredByCategory;
  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) - 1;
      if (nextQty <= 0) {
        const { [id]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const onTabPress = (tab: TabKey) => {
    setActiveTab(tab);
    if (tab === 'profile') {
      setScreen('profile');
      return;
    }
    if (screen !== 'dashboard' && screen !== 'details') {
      setScreen('dashboard');
    }
    if (screen === 'details') {
      setScreen('dashboard');
    }
    if (tab === 'home') {
      setActiveCategory('All');
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F7EC" />
      <SafeAreaView style={styles.container}>
        {screen === 'splash' ? (
          <View style={styles.splashWrap}>
            <View style={styles.logoOuter}>
              <View style={styles.logoInner} />
            </View>
            <Text style={styles.title}>MyApp</Text>
            <Text style={styles.subtitle}>Loading...</Text>
          </View>
        ) : screen === 'login' ? (
          <View style={styles.card}>
            <Text style={styles.title}>Login</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>

            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
            />
            <TouchableOpacity style={styles.button} onPress={() => setScreen('dashboard')}>
              <Text style={styles.buttonText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        ) : screen === 'dashboard' ? (
          <View style={styles.dashboardWrap}>
            <View style={styles.headerRow}>
              <Text style={styles.dashboardTitle}>Collections</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See all</Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.chip, activeCategory === cat && styles.chipActive]}
                  onPress={() => setActiveCategory(cat)}
                >
                  <Text style={[styles.chipText, activeCategory === cat && styles.chipTextActive]}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <FlatList
              data={dashboardData}
              keyExtractor={(item) => item.id}
              numColumns={2}
              contentContainerStyle={styles.grid}
              ListEmptyComponent={
                <View style={styles.emptyWrap}>
                  <Text style={styles.emptyText}>No products found for this tab/filter.</Text>
                </View>
              }
              renderItem={({ item }) => {
                const liked = favorites.includes(item.id);
                return (
                  <TouchableOpacity
                    style={styles.productCard}
                    activeOpacity={0.9}
                    onPress={() => {
                      setSelectedProduct(item);
                      setScreen('details');
                    }}
                  >
                    <View style={[styles.productImage, { backgroundColor: item.color }]}>
                      <Text style={styles.dropper}>🧴</Text>
                      <TouchableOpacity
                        style={styles.heartBtn}
                        onPress={() => toggleFavorite(item.id)}
                      >
                        <Text style={styles.heart}>{liked ? '♥' : '♡'}</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.productName}>{item.name}</Text>
                    <Text style={styles.productMeta}>{item.ml}</Text>
                    <Text style={styles.productPrice}>{item.price}</Text>
                    {activeTab === 'cart' ? (
                      <View style={styles.qtyRow}>
                        <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(item.id)}>
                          <Text style={styles.qtyBtnText}>-</Text>
                        </TouchableOpacity>
                        <Text style={styles.qtyText}>{cart[item.id] ?? 0}</Text>
                        <TouchableOpacity style={styles.qtyBtn} onPress={() => addToCart(item.id)}>
                          <Text style={styles.qtyBtnText}>+</Text>
                        </TouchableOpacity>
                      </View>
                    ) : null}
                  </TouchableOpacity>
                );
              }}
            />

            <View style={styles.bottomNav}>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'home' && styles.tabPillActive]} onPress={() => onTabPress('home')}><Text style={[styles.tab, activeTab === 'home' && styles.tabActive]}>⌂</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'fav' && styles.tabPillActive]} onPress={() => onTabPress('fav')}><Text style={[styles.tab, activeTab === 'fav' && styles.tabActive]}>♡</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'cart' && styles.tabPillActive]} onPress={() => onTabPress('cart')}>
                <Text style={[styles.tab, activeTab === 'cart' && styles.tabActive]}>🛍</Text>
                {cartCount > 0 ? (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{cartCount}</Text>
                  </View>
                ) : null}
              </TouchableOpacity>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'profile' && styles.tabPillActive]} onPress={() => onTabPress('profile')}><Text style={[styles.tab, activeTab === 'profile' && styles.tabActive]}>👤</Text></TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.logout} onPress={() => setLogoutModalVisible(true)}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

            <Modal
              visible={logoutModalVisible}
              transparent
              animationType="fade"
              onRequestClose={() => setLogoutModalVisible(false)}
            >
              <View style={styles.modalBackdrop}>
                <View style={styles.modalCard}>
                  <Text style={styles.modalTitle}>Are you sure?</Text>
                  <Text style={styles.modalMessage}>Do you want to logout from your account?</Text>
                  <View style={styles.modalActions}>
                    <TouchableOpacity
                      style={[styles.modalBtn, styles.modalBtnSecondary]}
                      onPress={() => setLogoutModalVisible(false)}
                    >
                      <Text style={styles.modalBtnSecondaryText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.modalBtn, styles.modalBtnPrimary]}
                      onPress={() => {
                        setLogoutModalVisible(false);
                        setScreen('login');
                      }}
                    >
                      <Text style={styles.modalBtnPrimaryText}>Logout</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
          </View>
        ) : screen === 'details' ? (
          <View style={styles.dashboardWrap}>
            <View style={styles.detailsHeader}>
              <TouchableOpacity onPress={() => setScreen('dashboard')}>
                <Text style={styles.backText}>← Back</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.detailsCard}>
              <View
                style={[
                  styles.detailsImage,
                  { backgroundColor: selectedProduct?.color ?? '#EAF1DB' },
                ]}
              >
                <Text style={styles.detailsEmoji}>🧴</Text>
              </View>
              <Text style={styles.detailsName}>{selectedProduct?.name ?? 'Product'}</Text>
              <Text style={styles.detailsMeta}>
                {(selectedProduct?.category ?? 'Skincare') + ' • ' + (selectedProduct?.ml ?? '30ml')}
              </Text>
              <Text style={styles.detailsPrice}>{selectedProduct?.price ?? '$0'}</Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  if (selectedProduct) {
                    addToCart(selectedProduct.id);
                  }
                  onTabPress('cart');
                }}
              >
                <Text style={styles.buttonText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.bottomNav}>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'home' && styles.tabPillActive]} onPress={() => onTabPress('home')}><Text style={[styles.tab, activeTab === 'home' && styles.tabActive]}>⌂</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'fav' && styles.tabPillActive]} onPress={() => onTabPress('fav')}><Text style={[styles.tab, activeTab === 'fav' && styles.tabActive]}>♡</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'cart' && styles.tabPillActive]} onPress={() => onTabPress('cart')}>
                <Text style={[styles.tab, activeTab === 'cart' && styles.tabActive]}>🛍</Text>
                {cartCount > 0 ? (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{cartCount}</Text>
                  </View>
                ) : null}
              </TouchableOpacity>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'profile' && styles.tabPillActive]} onPress={() => onTabPress('profile')}><Text style={[styles.tab, activeTab === 'profile' && styles.tabActive]}>👤</Text></TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.dashboardWrap}>
            <View style={styles.profileHeader}>
              <Text style={styles.dashboardTitle}>Profile</Text>
            </View>
            <View style={styles.profileCard}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>RS</Text>
              </View>
              <Text style={styles.profileName}>Riya Sharma</Text>
              <Text style={styles.profileEmail}>riya.sharma@example.com</Text>
              <View style={styles.profileRow}>
                <Text style={styles.profileLabel}>Phone</Text>
                <Text style={styles.profileValue}>+91 98765 43210</Text>
              </View>
              <View style={styles.profileRow}>
                <Text style={styles.profileLabel}>Membership</Text>
                <Text style={styles.profileValue}>Glow Plus</Text>
              </View>
              <View style={styles.profileRow}>
                <Text style={styles.profileLabel}>Address</Text>
                <Text style={styles.profileValue}>Bengaluru, India</Text>
              </View>
            </View>
            <View style={styles.bottomNav}>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'home' && styles.tabPillActive]} onPress={() => onTabPress('home')}><Text style={[styles.tab, activeTab === 'home' && styles.tabActive]}>⌂</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'fav' && styles.tabPillActive]} onPress={() => onTabPress('fav')}><Text style={[styles.tab, activeTab === 'fav' && styles.tabActive]}>♡</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'cart' && styles.tabPillActive]} onPress={() => onTabPress('cart')}>
                <Text style={[styles.tab, activeTab === 'cart' && styles.tabActive]}>🛍</Text>
                {cartCount > 0 ? (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>{cartCount}</Text>
                  </View>
                ) : null}
              </TouchableOpacity>
              <TouchableOpacity style={[styles.tabPill, activeTab === 'profile' && styles.tabPillActive]} onPress={() => onTabPress('profile')}><Text style={[styles.tab, activeTab === 'profile' && styles.tabActive]}>👤</Text></TouchableOpacity>
            </View>
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7EC',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E8EFDA',
  },
  splashWrap: {
    alignItems: 'center',
  },
  logoOuter: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 4,
    borderColor: '#A7D500',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoInner: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#A7D500',
  },
  title: {
    fontSize: 30,
    fontFamily: FONT_FAMILY,
    fontWeight: '700',
    letterSpacing: 0.2,
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: FONT_FAMILY,
    color: '#5D6B57',
    marginTop: 2,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 14,
    color: '#111827',
    fontFamily: FONT_FAMILY,
    fontSize: 15,
    backgroundColor: '#FAFCF6',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#A7D500',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#111827',
    fontFamily: FONT_FAMILY,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  dashboardWrap: {
    flex: 1,
    width: '100%',
    backgroundColor: '#F3F7EC',
    paddingTop: 12,
  },
  headerRow: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dashboardTitle: {
    fontSize: 30,
    fontFamily: FONT_FAMILY,
    fontWeight: '700',
    color: '#101828',
    letterSpacing: 0.2,
  },
  seeAll: {
    color: '#6C7763',
    fontFamily: FONT_FAMILY,
    fontSize: 13,
    fontWeight: '600',
  },
  categoryRow: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    alignItems: 'flex-start',
  },
  chip: {
    height: 38,
    paddingHorizontal: 15,
    paddingVertical: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    marginTop: 0,
    marginBottom: 0,
  },
  chipActive: {
    backgroundColor: '#B8DE3D',
    borderColor: '#B8DE3D',
  },
  chipText: {
    fontSize: 12,
    fontFamily: FONT_FAMILY,
    fontWeight: '600',
    lineHeight: 16,
    includeFontPadding: false,
    textAlignVertical: 'center',
    color: '#374151',
  },
  chipTextActive: {
    color: '#111827',
    fontWeight: '600',
  },
  grid: {
    paddingHorizontal: 12,
    paddingBottom: 120,
  },
  productCard: {
    flex: 1,
    margin: 7,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 11,
    borderWidth: 1,
    borderColor: '#EAF1DB',
    shadowColor: '#2C3A10',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 2,
  },
  productImage: {
    height: 140,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    position: 'relative',
  },
  dropper: {
    fontSize: 42,
  },
  heartBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: {
    color: '#8BB110',
    fontSize: 15,
    fontWeight: '700',
  },
  productName: {
    fontSize: 16,
    fontFamily: FONT_FAMILY,
    fontWeight: '700',
    color: '#0F172A',
  },
  productMeta: {
    fontSize: 12,
    fontFamily: FONT_FAMILY,
    color: '#6B7280',
    marginTop: 3,
  },
  productPrice: {
    fontSize: 14,
    fontFamily: FONT_FAMILY,
    color: '#111827',
    marginTop: 6,
    fontWeight: '700',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 14,
    left: 22,
    right: 22,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6EED8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#2B3B0F',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 4,
  },
  tabPill: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: '#EAF4CC',
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  tab: {
    fontSize: 19,
    color: '#788270',
  },
  tabActive: {
    color: '#7FA105',
  },
  logout: {
    position: 'absolute',
    top: 10,
    right: 16,
    backgroundColor: '#E9F2CE',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  logoutText: {
    fontSize: 12,
    fontFamily: FONT_FAMILY,
    color: '#425018',
    fontWeight: '600',
  },
  emptyWrap: {
    paddingTop: 40,
    alignItems: 'center',
    width: '100%',
  },
  emptyText: {
    fontFamily: FONT_FAMILY,
    fontSize: 14,
    color: '#6B7280',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E6EED8',
  },
  modalTitle: {
    fontFamily: FONT_FAMILY,
    fontSize: 20,
    fontWeight: '700',
    color: '#101828',
  },
  modalMessage: {
    fontFamily: FONT_FAMILY,
    fontSize: 14,
    color: '#5D6B57',
    marginTop: 8,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 18,
  },
  modalBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginLeft: 10,
  },
  modalBtnSecondary: {
    backgroundColor: '#F3F4F6',
  },
  modalBtnPrimary: {
    backgroundColor: '#A7D500',
  },
  modalBtnSecondaryText: {
    fontFamily: FONT_FAMILY,
    color: '#111827',
    fontWeight: '600',
  },
  modalBtnPrimaryText: {
    fontFamily: FONT_FAMILY,
    color: '#111827',
    fontWeight: '700',
  },
  detailsHeader: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  backText: {
    fontFamily: FONT_FAMILY,
    color: '#324224',
    fontSize: 15,
    fontWeight: '600',
  },
  detailsCard: {
    margin: 16,
    backgroundColor: '#FFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6EED8',
    padding: 16,
  },
  detailsImage: {
    height: 280,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  detailsEmoji: {
    fontSize: 72,
  },
  detailsName: {
    fontFamily: FONT_FAMILY,
    fontSize: 26,
    fontWeight: '700',
    color: '#0F172A',
  },
  detailsMeta: {
    fontFamily: FONT_FAMILY,
    fontSize: 14,
    color: '#6B7280',
    marginTop: 6,
  },
  detailsPrice: {
    fontFamily: FONT_FAMILY,
    fontSize: 20,
    color: '#111827',
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 8,
  },
  profileHeader: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  profileCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6EED8',
    padding: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#DCECB4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#324224',
  },
  profileName: {
    fontFamily: FONT_FAMILY,
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  profileEmail: {
    fontFamily: FONT_FAMILY,
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 14,
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#EEF2E6',
  },
  profileLabel: {
    fontFamily: FONT_FAMILY,
    fontSize: 14,
    color: '#6B7280',
  },
  profileValue: {
    fontFamily: FONT_FAMILY,
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
  qtyRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E9F2CE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    color: '#324224',
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 18,
  },
  qtyText: {
    marginHorizontal: 10,
    minWidth: 16,
    textAlign: 'center',
    color: '#111827',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default App;
