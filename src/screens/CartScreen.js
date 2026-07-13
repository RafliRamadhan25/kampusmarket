import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { colors, radius, spacing } from '../theme/colors';
import CategoryChip from '../components/CategoryChip';
import { formatRupiah } from '../utils/currency';

export default function CartScreen() {
  const { cartItems, removeFromCart, cartTotal, wishlist } = useCart();
  const [tab, setTab] = useState('cart'); // cart | wishlist

  const data = tab === 'cart' ? cartItems : wishlist;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Keranjang & Wishlist</Text>

      <View style={styles.tabRow}>
        <CategoryChip label="Keranjang" active={tab === 'cart'} onPress={() => setTab('cart')} />
        <CategoryChip
          label="Wishlist"
          active={tab === 'wishlist'}
          onPress={() => setTab('wishlist')}
        />
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {tab === 'cart' ? 'Keranjang masih kosong' : 'Belum ada produk di wishlist'}
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Image source={{ uri: item.thumbnail }} style={styles.itemImage} />
            <View style={{ flex: 1, marginLeft: spacing.sm }}>
              <Text style={styles.itemTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.itemPrice}>
                {formatRupiah(item.price)} {item.qty ? `x ${item.qty}` : ''}
              </Text>
            </View>
            {tab === 'cart' && (
              <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeBtn}>
                <Ionicons name="trash-outline" size={18} color={colors.error} />
              </TouchableOpacity>
            )}
          </View>
        )}
      />

      {tab === 'cart' && cartItems.length > 0 && (
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatRupiah(cartTotal)}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.lg },
  headerTitle: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: spacing.sm },
  tabRow: { flexDirection: 'row', marginTop: spacing.md, marginBottom: spacing.sm },
  listContent: { paddingBottom: spacing.xl },
  emptyText: { textAlign: 'center', color: colors.textMuted, marginTop: spacing.xl },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  itemImage: { width: 56, height: 56, borderRadius: radius.sm, backgroundColor: '#F1F0F7' },
  itemTitle: { fontSize: 13, fontWeight: '600', color: colors.text },
  itemPrice: { fontSize: 13, color: colors.primaryDark, fontWeight: '700', marginTop: 4 },
  removeBtn: { padding: 6 },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalLabel: { fontSize: 14, color: colors.textMuted, fontWeight: '600' },
  totalValue: { fontSize: 18, color: colors.text, fontWeight: '800' },
});
