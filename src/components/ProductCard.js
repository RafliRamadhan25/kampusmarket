import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme/colors';
import { formatRupiah } from '../utils/currency';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.md * 3) / 2; // 2 kolom, responsif ke lebar layar

export default function ProductCard({ product, onPress, onToggleWishlist, wishlisted }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
        {onToggleWishlist && (
          <TouchableOpacity style={styles.wishlistBtn} onPress={onToggleWishlist}>
            <Ionicons
              name={wishlisted ? 'heart' : 'heart-outline'}
              size={18}
              color={wishlisted ? colors.error : colors.textMuted}
            />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.price}>{formatRupiah(product.price)}</Text>
        <View style={styles.metaRow}>
          <Ionicons name="star" size={12} color={colors.secondary} />
          <Text style={styles.metaText}>{product.rating ?? '-'}</Text>
          <Text style={styles.metaDot}>•</Text>
          <Text style={styles.metaText} numberOfLines={1}>
            {product.category}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#F1F0F7',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  wishlistBtn: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 6,
  },
  info: {
    padding: spacing.sm,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    minHeight: 34,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primaryDark,
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    flexWrap: 'wrap',
  },
  metaText: {
    fontSize: 11,
    color: colors.textMuted,
    marginLeft: 2,
  },
  metaDot: {
    marginHorizontal: 4,
    color: colors.textMuted,
  },
});
