import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { sizes, theme } from '@constants';


type Props = {
  title: string;
};

export default function Header({title}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <View style={styles.logoRing}>
          <Image style={styles.logo} source={require('../assets/app_logo.png')} />
        </View>
        <Text style={styles.brandText}>{title}</Text>
      </View>
      <Icon name="bell" color="#68646B" size={22} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: sizes.normalizePixel(72),
    backgroundColor: theme.colors.background,
    borderBottomColor: theme.colors.outline,
    borderBottomWidth: StyleSheet.hairlineWidth,
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    zIndex: 2,
  },
  logo: {
    width:  sizes.normalizePixel(42),
    height: sizes.normalizePixel(42),
    borderRadius: theme.radius.full,
  },
  brand: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  logoRing: {
    borderRadius: theme.radius.full,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
  },
  brandText: {
    color: theme.colors.primary,
    fontSize: theme.fontSizes.lg,
    fontWeight: '800',
  },
});
