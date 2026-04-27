import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { theme } from '@constants';

type Props = {
  compact?: boolean;
};

function SkeletonBlock({ style }: { style: object }) {
  const progress = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withRepeat(withTiming(1, { duration: 1300 }), -1, true);
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0.45, 0.92]),
  }));

  return <Animated.View style={[styles.block, style, animatedStyle]} />;
}

const data = [0, 1, 2, 3];

export default function SkeletonFeed({ compact = false }: Props) {
  if (compact) {
    return (
      <View style={styles.compactCard}>
        <SkeletonBlock style={styles.compactAvatar} />
        <View style={styles.compactText}>
          <SkeletonBlock style={styles.compactLineLong} />
          <SkeletonBlock style={styles.compactLineShort} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.chipRow}>
        <SkeletonBlock style={styles.chipSmall} />
        <SkeletonBlock style={styles.chipLarge} />
        <SkeletonBlock style={styles.chipMedium} />
      </View>
      {data.map((item) => (
        <View key={item + "skeleton"} style={styles.card}>
          <View style={styles.row}>
            <SkeletonBlock style={styles.avatar} />
            <View style={styles.headerLines}>
              <SkeletonBlock style={styles.nameLine} />
              <SkeletonBlock style={styles.roleLine} />
            </View>
          </View>
          <SkeletonBlock style={styles.bioLineFull} />
          <SkeletonBlock style={styles.bioLineMid} />
          <SkeletonBlock style={styles.bioLineShort} />
          <View style={styles.buttonRow}>
            <SkeletonBlock style={styles.tagLine} />
            <SkeletonBlock style={styles.tagLine} />
          </View>
          <SkeletonBlock style={styles.buttonLine} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: 112,
  },
  chipRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  block: {
    backgroundColor: '#ECE9E7',
  },
  chipSmall: {
    width: 74,
    height: 40,
    borderRadius: theme.radius.full,
  },
  chipLarge: {
    width: 110,
    height: 40,
    borderRadius: theme.radius.full,
  },
  chipMedium: {
    flex: 1,
    height: 40,
    borderRadius: theme.radius.full,
  },
  card: {
    backgroundColor: theme.colors.surfaceCard,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: theme.radius.full,
  },
  headerLines: {
    flex: 1,
    gap: theme.spacing.sm,
  },
  nameLine: {
    width: '74%',
    height: 16,
    borderRadius: theme.radius.full,
  },
  roleLine: {
    width: '48%',
    height: 14,
    borderRadius: theme.radius.full,
  },
  bioLineFull: {
    width: '100%',
    height: 15,
    borderRadius: theme.radius.full,
    marginTop: theme.spacing.lg,
  },
  bioLineMid: {
    width: '84%',
    height: 15,
    borderRadius: theme.radius.full,
    marginTop: theme.spacing.sm,
  },
  bioLineShort: {
    width: '62%',
    height: 15,
    borderRadius: theme.radius.full,
    marginTop: theme.spacing.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.lg,
  },
  tagLine: {
    width: 96,
    height: 34,
    borderRadius: theme.radius.sm,
  },
  buttonLine: {
    height: 48,
    borderRadius: theme.radius.md,
    marginTop: theme.spacing.lg,
  },
  compactCard: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: '#F5D9C9',
    backgroundColor: '#FFF9F5',
    padding: theme.spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  compactAvatar: {
    width: 52,
    height: 52,
    borderRadius: theme.radius.full,
  },
  compactText: {
    flex: 1,
    gap: theme.spacing.sm,
  },
  compactLineLong: {
    height: 15,
    width: '92%',
    borderRadius: theme.radius.full,
  },
  compactLineShort: {
    height: 15,
    width: '62%',
    borderRadius: theme.radius.full,
  },
});
