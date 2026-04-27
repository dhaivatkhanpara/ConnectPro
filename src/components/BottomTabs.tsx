import React from 'react';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '@constants';
import {AnimatedLabel} from '@components';

const tabs = [
  { label: 'Feed', icon: 'view-dashboard-outline' },
  { label: 'Network', icon: 'account-group' },
  { label: 'Messages', icon: 'message-outline' },
  { label: 'Profile', icon: 'account-circle-outline' },
];

export default function BottomTabs() {
  return (
    <SafeAreaView edges={['bottom']} style={styles.safe}>
      <View style={styles.container}>
        {tabs.map((tab) => {
          const active = tab.label === 'Network';

          return (
            <View key={tab.label} style={styles.item}>
              <Icon
                name={tab.icon}
                size={24}
                color={active ? theme.colors.primary : theme.colors.muted}
              />
              <AnimatedLabel title={tab.label} style={[styles.label, active && styles.activeLabel]}/>
            </View>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: -8 },
    elevation: 12,
  },
  container: {
    height: 68,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: theme.spacing.sm,
  },
  item: {
    width: 78,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  label: {
    color: theme.colors.muted,
    fontSize: theme.fontSizes.xs,
    fontWeight: '700',
  },
  activeLabel: {
    color: theme.colors.primary,
  },
});
