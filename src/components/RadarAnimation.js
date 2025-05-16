"use client"

import { useEffect, useRef } from "react"
import { View, StyleSheet, Animated, Easing } from "react-native"
import { COLORS } from "../constants/theme"

const RadarAnimation = ({ size = 300 }) => {
  const pulseAnim1 = useRef(new Animated.Value(0)).current
  const pulseAnim2 = useRef(new Animated.Value(0)).current
  const pulseAnim3 = useRef(new Animated.Value(0)).current

  useEffect(() => {
    const createAnimation = (value, delay) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(value, {
            toValue: 1,
            duration: 3000,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      )
    }

    Animated.parallel([
      createAnimation(pulseAnim1, 0),
      createAnimation(pulseAnim2, 1000),
      createAnimation(pulseAnim3, 2000),
    ]).start()

    return () => {
      pulseAnim1.stopAnimation()
      pulseAnim2.stopAnimation()
      pulseAnim3.stopAnimation()
    }
  }, [])

  const getAnimatedCircleStyle = (anim) => {
    const inputRange = [0, 1]
    const scale = anim.interpolate({
      inputRange,
      outputRange: [0.1, 1],
    })
    const opacity = anim.interpolate({
      inputRange,
      outputRange: [1, 0],
    })

    return {
      transform: [{ scale }],
      opacity,
    }
  }

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.circle,
          { width: size, height: size, borderRadius: size / 2 },
          getAnimatedCircleStyle(pulseAnim1),
        ]}
      />
      <Animated.View
        style={[
          styles.circle,
          { width: size, height: size, borderRadius: size / 2 },
          getAnimatedCircleStyle(pulseAnim2),
        ]}
      />
      <Animated.View
        style={[
          styles.circle,
          { width: size, height: size, borderRadius: size / 2 },
          getAnimatedCircleStyle(pulseAnim3),
        ]}
      />
      <View style={[styles.centerDot, { width: size / 10, height: size / 10, borderRadius: size / 20 }]} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  circle: {
    position: "absolute",
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  centerDot: {
    backgroundColor: COLORS.primary,
  },
})

export default RadarAnimation
