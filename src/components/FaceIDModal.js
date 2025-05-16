"use client"

import { useEffect } from "react"
import { View, Text, StyleSheet, Modal, Animated, Easing } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { COLORS, FONTS } from "../constants/theme"

const FaceIDModal = ({ visible, onAuthenticate, onCancel }) => {
  const scanAnimation = new Animated.Value(0)

  useEffect(() => {
    if (visible) {
      startAnimation()

      // Simulate Face ID authentication after 2 seconds
      const timer = setTimeout(() => {
        onAuthenticate(true)
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [visible])

  const startAnimation = () => {
    scanAnimation.setValue(0)
    Animated.timing(scanAnimation, {
      toValue: 1,
      duration: 2000,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start()
  }

  const scanLineTranslate = scanAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 100],
  })

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Face ID</Text>
          <Text style={styles.subtitle}>Authenticate to complete payment</Text>

          <View style={styles.faceContainer}>
            <Ionicons name="person" size={80} color={COLORS.gray50} />
            <Animated.View style={[styles.scanLine, { transform: [{ translateY: scanLineTranslate }] }]} />
          </View>

          <Text style={styles.cancelText} onPress={onCancel}>
            Cancel
          </Text>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "80%",
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },
  title: {
    ...FONTS.h2,
    color: COLORS.gray80,
    marginBottom: 8,
  },
  subtitle: {
    ...FONTS.body4,
    color: COLORS.gray50,
    marginBottom: 24,
    textAlign: "center",
  },
  faceContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: COLORS.gray10,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 24,
    overflow: "hidden",
  },
  scanLine: {
    position: "absolute",
    width: "100%",
    height: 2,
    backgroundColor: COLORS.primary,
  },
  cancelText: {
    ...FONTS.body4,
    color: COLORS.error,
    marginTop: 16,
  },
})

export default FaceIDModal
