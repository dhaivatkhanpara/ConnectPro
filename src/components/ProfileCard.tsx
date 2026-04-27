import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Profile } from '../types/profile';
import {sizes, theme }from '@constants';
import {ProfileAvatar} from '@components';

type Props = {
  profile: Profile;
  onPress: () => void;
};

function ProfileCardBase({ profile, onPress }: Props) {
  return (
    <Animated.View entering={FadeInUp.duration(420).springify()}>
      <Pressable
        onPress={onPress}
        android_ripple={{ color: theme.colors.surfaceContainer }}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <View style={styles.row}>
          <ProfileAvatar initials={profile.initials} color={profile.avatarColor} size={64} />
          <View style={styles.content}>
            <Text style={styles.name} numberOfLines={1}>
              {profile.name}
            </Text>
            <Text style={styles.role} numberOfLines={1}>
              {profile.designation}
            </Text>
            <View style={styles.tags}>
              {profile.tags.slice(0, 3).map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
        <Text style={styles.bio} numberOfLines={2}>
          {profile.shortBio}
        </Text>
        <View style={styles.button}>
          <Icon name="user-plus" color={theme.colors.background} size={16} solid />
          <Text style={styles.buttonText}>Connect</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default memo(ProfileCardBase);

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surfaceCard,
    borderRadius: theme.radius.lg,
    marginBottom: theme.spacing.lg,
    padding: theme.spacing.lg,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 3,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  content: {
    flex: 1,
  },
  name: {
    color: theme.colors.textPrimary,
    fontSize: theme.fontSizes.lg,
    fontWeight: '800',
    lineHeight: sizes.normalizePixel(25),
  },
  role: {
    color: theme.colors.primaryDark,
    fontSize: theme.fontSizes.md,
    fontWeight: '700',
    lineHeight: sizes.normalizePixel(22),
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  tag: {
    alignItems: 'center',
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.tag,
    backgroundColor: theme.colors.surfaceContainer,
    paddingHorizontal: sizes.normalizePixel(10),
    paddingVertical: sizes.normalizePixel(5),
  },
  tagText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSizes.xxs,
    fontWeight: '800',
  },
  bio: {
    color: theme.colors.onSurfaceVariant,
    fontSize: theme.fontSizes.md,
    lineHeight: sizes.normalizePixel(24),
    marginTop: theme.spacing.lg,
  },
  button: {
    height: 48,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.lg,
  },
  buttonText: {
    color: theme.colors.background,
    fontSize: theme.fontSizes.md,
    fontWeight: '700',
  },
});
