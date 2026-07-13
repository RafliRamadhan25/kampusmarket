import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProductCard from '../components/ProductCard';
import CategoryChip from '../components/CategoryChip';
import StatusBanner from '../components/StatusBanner';
import { fetchProducts, fetchCategories } from '../api/productApi';
import { useCart } from '../context/CartContext';
import { colors, radius, spacing } from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [status, setStatus] = useState('loading'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const { toggleWishlist, isWishlisted } = useCart();

  // Kategori DummyJSON yang relevan untuk barang bekas mahasiswa.
  // Data tetap diambil live dari API, ini hanya menyaring kategori mana yang ditampilkan.
  const STUDENT_RELEVANT_CATEGORIES = [
    'laptops',
    'smartphones',
    'mobile-accessories',
    'tablets',
    'mens-shoes',
    'womens-shoes',
    'mens-watches',
    'womens-watches',
    'mens-bags',
    'womens-bags',
    'sports-accessories',
    'furniture',
  ];

  // ambil daftar kategori sekali saat mount, lalu saring yang relevan
  useEffect(() => {
    fetchCategories()
      .then((all) => {
        const filtered = all.filter((c) => STUDENT_RELEVANT_CATEGORIES.includes(c));
        setCategories(filtered.length > 0 ? filtered : all);
      })
      .catch(() => {});
  }, []);

  const loadProducts = useCallback(async (currentSearch, currentCategory) => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const data = await fetchProducts({
        search: currentSearch,
        category: currentCategory,
      });
      setProducts(data);
      setStatus('success');
    } catch (e) {
      setErrorMsg(e.message);
      setStatus('error');
    }
  }, []);

  // debounce pencarian supaya tidak memanggil API di setiap ketikan
  useEffect(() => {
    const timer = setTimeout(() => {
      loadProducts(search, activeCategory);
    }, 400);
    return () => clearTimeout(timer);
  }, [search, activeCategory, loadProducts]);

  const handleSelectCategory = (cat) => {
    setActiveCategory((prev) => (prev === cat ? '' : cat));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>KampusMarket</Text>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari produk..."
          placeholderTextColor={colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={['Semua', ...categories]}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        style={styles.categoryFlatList}
        contentContainerStyle={styles.categoryList}
        renderItem={({ item }) => (
          <CategoryChip
            label={item}
            active={item === 'Semua' ? activeCategory === '' : activeCategory === item}
            onPress={() => handleSelectCategory(item === 'Semua' ? '' : item)}
          />
        )}
      />

      <View style={styles.listWrapper}>
        {status !== 'idle' && (
          <StatusBanner
            status={status}
            successText={`Berhasil menampilkan ${products.length} produk`}
            errorText={errorMsg}
          />
        )}

        <FlatList
          data={products}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              wishlisted={isWishlisted(item.id)}
              onToggleWishlist={() => toggleWishlist(item)}
              onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
            />
          )}
          ListEmptyComponent={
            status === 'success' ? (
              <Text style={styles.emptyText}>Produk tidak ditemukan</Text>
            ) : null
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerRow: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    marginLeft: spacing.sm,
    fontSize: 14,
    color: colors.text,
  },
  categoryFlatList: {
    flexGrow: 0,
    flexShrink: 0,
  },
  categoryList: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  listWrapper: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  row: {
    justifyContent: 'space-between',
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textMuted,
    marginTop: spacing.xl,
  },
});
