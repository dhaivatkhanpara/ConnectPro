import React from 'react';
import { StyleSheet, View } from 'react-native';
import {AnimatedLabel} from '@components';
import { theme } from '@constants';

type Props = {
  initials: string;
  color: string;
  size: number;
  fontSize?: number;
};

export default function ProfileAvatar({ initials, color, size, fontSize }: Props) {
  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        },
      ]}
    >
      <AnimatedLabel
        title={initials}
        style={[
          styles.initials,
          { fontSize: fontSize ?? Math.round(size * 0.34) },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.outline,
  },
  initials: {
    color: theme.colors.background,
    fontWeight: '900',
    letterSpacing: 0,
  },
});
