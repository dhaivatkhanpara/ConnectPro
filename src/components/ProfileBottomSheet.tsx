import React, { useEffect } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { theme, sizes} from '@constants';
import { Profile } from '../types/profile';
import {ProfileAvatar} from '@components';

type Props = {
  profile: Profile | null;
  onClose: () => void;
};

export default function ProfileBottomSheet({ profile, onClose }: Props) {
  const { height } = useWindowDimensions();
  const translateY = useSharedValue(420);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (profile) {
      opacity.value = withTiming(1, { duration: 220 });
      translateY.value = withTiming(0, {
        duration: 360,
        easing: Easing.out(Easing.cubic),
      });
    }
  }, [opacity, profile, translateY]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    maxHeight: height * 0.90,
    transform: [{ translateY: translateY.value }],
  }), [height]);

  const close = () => {
    opacity.value = withTiming(0, { duration: 180 });
    translateY.value = withTiming(420, { duration: 240 }, () => {});
    setTimeout(onClose, 180);
  };

  if (!profile) {
    return null;
  }

  return (
    <Modal visible transparent animationType="none" onRequestClose={close}>
      <View style={styles.modal}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close}>
          <Animated.View style={[styles.backdrop, backdropStyle]} />
        </Pressable>
        <Animated.View style={[styles.sheet, sheetStyle]}>
          <View style={styles.handle} />
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.avatarWrap}>
              <ProfileAvatar
                initials={profile.initials}
                color={profile.avatarColor}
                size={sizes.normalizePixel(110)}
                fontSize={36}
              />
              {profile.online ? <View style={styles.onlineDot} /> : null}
            </View>
            <Text style={styles.name}>{profile.name.replace('Dr. ', '')}</Text>
            <Text style={styles.role}>
              {profile.designation} @ {profile.company}
            </Text>
            <View style={styles.tags}>
              {profile.tags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
            <View style={styles.aboutBlock}>
              <Text style={styles.aboutTitle}>About</Text>
              <Text style={styles.about}>{profile.about}</Text>
            </View>
          </ScrollView>
            <View style={styles.actions}>
              <Pressable style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
                <Text style={styles.primaryText}>Connect</Text>
              </Pressable>
              <Pressable style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
                <Text style={styles.secondaryText}>Send Message</Text>
              </Pressable>
            </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.42)',
  },
  sheet: {
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: theme.radius.xl,
    borderTopRightRadius: theme.radius.xl,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    shadowColor: '#000000',
    shadowOpacity: 0.22,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: -12 },
    elevation: 18,
  },
  scrollContent: {
    paddingBottom: sizes.normalizePixel(24),
  },
  handle: {
    alignSelf: 'center',
    width: sizes.normalizePixel(48),
    height: sizes.normalizePixel(5),
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.modalHandle,
    marginBottom: theme.spacing.xl,
  },
  avatarWrap: {
    alignSelf: 'center',
    borderRadius: theme.radius.full,
    borderWidth: sizes.normalizePixel(5),
    padding: sizes.normalizePixel(2),
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  onlineDot: {
    position: 'absolute',
    right: 0,
    bottom: sizes.normalizePixel(16),
    width: sizes.normalizePixel(22),
    height: sizes.normalizePixel(22),
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.success,
    borderColor: theme.colors.background,
    borderWidth: sizes.normalizePixel(2),
  },
  name: {
    color: theme.colors.textPrimary,
    fontSize: theme.fontSizes.xxl,
    fontWeight: '900',
    lineHeight: sizes.normalizePixel(38),
    marginTop: theme.spacing.lg,
    textAlign: 'center',
  },
  role: {
    color: theme.colors.primaryDark,
    fontSize: theme.fontSizes.md,
    fontWeight: '800',
    lineHeight: sizes.normalizePixel(22),
    textAlign: 'center',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },
  tag: {
    alignItems: 'center',
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.tag,
    backgroundColor: theme.colors.surfaceContainer,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  tagText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSizes.xs,
    fontWeight: '800',
  },
  aboutBlock: {
    marginTop: theme.spacing.xl,
  },
  aboutTitle: {
    color: theme.colors.textPrimary,
    fontSize: sizes.normalizePixel(17),
    fontWeight: '900',
    marginBottom: theme.spacing.sm,
  },
  about: {
    color: theme.colors.onSurfaceVariant,
    fontSize: theme.fontSizes.md,
    lineHeight: sizes.normalizePixel(25),
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginVertical: theme.spacing.lg,
  },
  primaryButton: {
    flex: 1,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
    shadowOpacity: 0.28,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
  },
  secondaryButton: {
    flex: 1,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.outlineStrong,
    backgroundColor: theme.colors.background,
  },
  primaryText: {
    color: theme.colors.background,
    fontSize: theme.fontSizes.md,
    fontWeight: '800',
  },
  secondaryText: {
    color: theme.colors.textPrimary,
    fontSize: theme.fontSizes.md,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.82,
  },
});
