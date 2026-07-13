import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StatusBanner from '../components/StatusBanner';
import AppButton from '../components/AppButton';
import { fetchProductById } from '../api/productApi';
import { useCart } from '../context/CartContext';
import { colors, radius, spacing } from '../theme/colors';
import { formatRupiah } from '../utils/currency';

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  useEffect(() => {
    setStatus('loading');
    fetchProductById(id)
      .then((data) => {
        setProduct(data);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, [id]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.topTitle}>Detail Produk</Text>
        <View style={{ width: 22 }} />
      </View>

      {status === 'loading' && (
        <View style={styles.centerBox}>
          <StatusBanner status="loading" />
        </View>
      )}

      {status === 'error' && (
        <View style={styles.centerBox}>
          <StatusBanner status="error" errorText="Gagal memuat detail produk" />
        </View>
      )}

      {status === 'success' && product && (
        <ScrollView contentContainerStyle={{ paddingBottom: spacing.xl }}>
          <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />

          <View style={styles.content}>
            <Text style={styles.title}>{product.title}</Text>
            <Text style={styles.price}>{formatRupiah(product.price)}</Text>

            <View style={styles.metaRow}>
              <Ionicons name="star" size={14} color={colors.secondary} />
              <Text style={styles.metaText}>{product.rating} rating</Text>
              <Text style={styles.metaDot}>•</Text>
              <Text style={styles.metaText}>Stok: {product.stock}</Text>
              <Text style={styles.metaDot}>•</Text>
              <Text style={styles.metaText}>{product.category}</Text>
            </View>

            <Text style={styles.sectionLabel}>Deskripsi</Text>
            <Text style={styles.description}>{product.description}</Text>

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.wishlistBtn}
                onPress={() => toggleWishlist(product)}
              >
                <Ionicons
                  name={isWishlisted(product.id) ? 'heart' : 'heart-outline'}
                  size={22}
                  color={isWishlisted(product.id) ? colors.error : colors.text}
                />
              </TouchableOpacity>
              <View style={{ flex: 1, marginLeft: spacing.sm }}>
                <AppButton title="Tambah ke Keranjang" onPress={() => addToCart(product)} />
              </View>
            </View>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  backBtn: { padding: 4 },
  topTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  centerBox: { padding: spacing.lg },
  image: { width: '100%', aspectRatio: 1, backgroundColor: '#F1F0F7' },
  content: { padding: spacing.lg },
  title: { fontSize: 20, fontWeight: '800', color: colors.text },
  price: { fontSize: 22, fontWeight: '800', color: colors.primaryDark, marginTop: 6 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm, flexWrap: 'wrap' },
  metaText: { fontSize: 12, color: colors.textMuted, marginLeft: 4 },
  metaDot: { marginHorizontal: 6, color: colors.textMuted },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: colors.text, marginTop: spacing.lg },
  description: { fontSize: 13, color: colors.textMuted, marginTop: spacing.xs, lineHeight: 20 },
  actionRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.xl },
  wishlistBtn: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
