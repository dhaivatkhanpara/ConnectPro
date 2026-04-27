import React, { ComponentPropsWithRef } from 'react';
import Animated, { FadeIn } from 'react-native-reanimated';

type AnimatedTextProps = ComponentPropsWithRef<typeof Animated.Text>;

export default function AnimatedLabel(props: { title: string } & AnimatedTextProps) {
  return (
    <Animated.Text entering={FadeIn.delay(140)} {...props}>
      {props.title}
    </Animated.Text>
  );
}
