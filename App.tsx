import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  ListRenderItem,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import {
  GestureHandlerRootView,
  RefreshControl,
} from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { BottomTabs, AnimatedLabel, Header, ProfileBottomSheet, ProfileCard, SkeletonFeed } from '@components';
import { profiles } from '@data';
import { sizes, theme } from '@constants';
import { Profile } from './src/types/profile';

const PAGE_SIZE = 4;

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1300);

    return () => clearTimeout(timer);
  }, []);

  const visibleProfiles = useMemo(
    () => profiles.slice(0, visibleCount),
    [visibleCount],
  );

  const canLoadMore = visibleCount < profiles.length;

  const loadMore = useCallback(() => {
    if (!canLoadMore || isLoading) {
      return;
    }

    setVisibleCount(current => Math.min(current + PAGE_SIZE, profiles.length));
  }, [canLoadMore, isLoading]);

  const renderItem: ListRenderItem<Profile> = useCallback(
    ({ item }) => (
      <ProfileCard profile={item} onPress={() => setSelectedProfile(item)} />
    ),
    [],
  );

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={theme.colors.background}
        />
        <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
          <Header title="ConnectPro" />
          {isLoading ? (
            <Animated.View
              entering={FadeIn}
              exiting={FadeOut}
              style={styles.fill}
            >
              <SkeletonFeed />
            </Animated.View>
          ) : (
            <FlatList
              data={visibleProfiles}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              onEndReached={loadMore}
              refreshControl={
                <RefreshControl
                  refreshing={false}
                  onRefresh={() => {
                    setIsLoading(true);
                    setVisibleCount(PAGE_SIZE);
                    const timer = setTimeout(() => {
                      setIsLoading(false);
                    }, 1300);

                    return () => clearTimeout(timer);
                  }}
                />
              }
              onEndReachedThreshold={0.45}
              initialNumToRender={PAGE_SIZE}
              maxToRenderPerBatch={4}
              windowSize={7}
              removeClippedSubviews
              ListHeaderComponent={
                <View style={styles.titleBlock}>
                  <AnimatedLabel
                    entering={FadeIn.delay(80)}
                    title={'Network Feed'}
                    style={styles.title}
                  />
                  <AnimatedLabel
                    entering={FadeIn.delay(140)}
                    title={'Discover professionals in your area'}
                    style={styles.subtitle}
                  />
                </View>
              }
              ListFooterComponent={
                canLoadMore ? (
                  <SkeletonFeed compact />
                ) : (
                  <View style={styles.footerGap} />
                )
              }
            />
          )}
          <BottomTabs />
          <ProfileBottomSheet
            profile={selectedProfile}
            onClose={() => setSelectedProfile(null)}
          />
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  fill: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: sizes.normalizePixel(112),
  },
  titleBlock: {
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.fontSizes.xl,
    fontWeight: '800',
    lineHeight: sizes.normalizePixel(34),
  },
  subtitle: {
    color: theme.colors.onSurfaceVariant,
    fontSize: theme.fontSizes.md,
    lineHeight: sizes.normalizePixel(26),
    marginTop: theme.spacing.xs,
  },
  footerGap: {
    height: theme.spacing.md,
  },
});
