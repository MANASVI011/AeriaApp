"use client"

import { useEffect } from "react"
import { View, Text, StyleSheet, Animated, Easing } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"

import { COLORS, FONTS } from "../constants/theme"
import UserAvatar from "../components/UserAvatar"
import CustomButton from "../components/CustomButton"

const SuccessScreen = ({ navigation, route }) => {
  const { recipient, amount, note, transactionId, date } = route.params

  const checkmarkScale = new Animated.Value(0)
  const fadeIn = new Animated.Value(0)

  useEffect(() => {
    // Animate checkmark
    Animated.sequence([
      Animated.timing(checkmarkScale, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(fadeIn, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])

  const formattedDate = new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.successContainer}>
          <Animated.View
            style={[
              styles.checkmarkContainer,
              {
                transform: [{ scale: checkmarkScale }],
              },
            ]}
          >
            <Ionicons name="checkmark" size={50} color={COLORS.white} />
          </Animated.View>

          <Animated.View style={{ opacity: fadeIn }}>
            <Text style={styles.successTitle}>Payment Successful!</Text>
            <Text style={styles.successAmount}>${amount.toFixed(2)}</Text>

            <View style={styles.recipientContainer}>
              <Text style={styles.sentToText}>Sent to</Text>
              <View style={styles.recipientInfo}>
                <UserAvatar imageUrl={recipient.profilePic} name={recipient.name} size={40} />
                <Text style={styles.recipientName}>{recipient.name}</Text>
              </View>
            </View>
          </Animated.View>
        </View>

        <Animated.View style={[styles.detailsContainer, { opacity: fadeIn }]}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Transaction ID</Text>
            <Text style={styles.detailValue}>{transactionId}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Date & Time</Text>
            <Text style={styles.detailValue}>{formattedDate}</Text>
          </View>

          {note && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Note</Text>
              <Text style={styles.detailValue}>{note}</Text>
            </View>
          )}

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Status</Text>
            <View style={styles.statusContainer}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Completed</Text>
            </View>
          </View>
        </Animated.View>

        <View style={styles.footer}>
          <CustomButton text="Share Receipt" type="secondary" onPress={() => {}} style={styles.shareButton} />

          <CustomButton text="Done" onPress={() => navigation.navigate("HomeMain")} />
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  successContainer: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 40,
  },
  checkmarkContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.success,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  successTitle: {
    ...FONTS.h2,
    color: COLORS.gray80,
    textAlign: "center",
    marginBottom: 16,
  },
  successAmount: {
    ...FONTS.largeTitle,
    color: COLORS.gray80,
    textAlign: "center",
    marginBottom: 24,
  },
  recipientContainer: {
    alignItems: "center",
  },
  sentToText: {
    ...FONTS.body4,
    color: COLORS.gray50,
    marginBottom: 8,
  },
  recipientInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  recipientName: {
    ...FONTS.h4,
    color: COLORS.gray80,
    marginLeft: 12,
  },
  detailsContainer: {
    backgroundColor: COLORS.gray10,
    borderRadius: 20,
    padding: 20,
    marginBottom: 40,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray20,
  },
  detailLabel: {
    ...FONTS.body4,
    color: COLORS.gray50,
  },
  detailValue: {
    ...FONTS.body3,
    color: COLORS.gray70,
    maxWidth: "60%",
    textAlign: "right",
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 6,
  },
  statusText: {
    ...FONTS.body3,
    color: COLORS.success,
  },
  footer: {
    marginTop: "auto",
  },
  shareButton: {
    marginBottom: 16,
  },
})

export default SuccessScreen
