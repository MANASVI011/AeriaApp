"use client"

import { useState } from "react"
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"

import { COLORS, FONTS } from "../constants/theme"
import UserAvatar from "../components/UserAvatar"
import CustomButton from "../components/CustomButton"
import FaceIDModal from "../components/FaceIDModal"

const PaymentConfirmationScreen = ({ navigation, route }) => {
  const { recipient, amount, note } = route.params
  const [showFaceID, setShowFaceID] = useState(false)
  const [loading, setLoading] = useState(false)

  const handlePayment = () => {
    setShowFaceID(true)
  }

  const handleAuthentication = (success) => {
    setShowFaceID(false)

    if (success) {
      setLoading(true)

      // Simulate payment processing
      setTimeout(() => {
        setLoading(false)
        navigation.navigate("Success", {
          recipient,
          amount,
          note,
          transactionId: "TX" + Math.floor(Math.random() * 1000000),
          date: new Date().toISOString(),
        })
      }, 1500)
    } else {
      Alert.alert("Error", "Authentication failed. Please try again.")
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray70} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirm Payment</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Payment Summary</Text>

          <View style={styles.amountContainer}>
            <Text style={styles.amountLabel}>Amount</Text>
            <Text style={styles.amountValue}>${amount.toFixed(2)}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.recipientContainer}>
            <Text style={styles.recipientLabel}>Recipient</Text>
            <View style={styles.recipientInfo}>
              <UserAvatar imageUrl={recipient.profilePic} name={recipient.name} size={40} />
              <Text style={styles.recipientName}>{recipient.name}</Text>
            </View>
          </View>

          {note && (
            <>
              <View style={styles.divider} />
              <View style={styles.noteContainer}>
                <Text style={styles.noteLabel}>Note</Text>
                <Text style={styles.noteText}>{note}</Text>
              </View>
            </>
          )}
        </View>

        <View style={styles.feeContainer}>
          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Amount</Text>
            <Text style={styles.feeValue}>${amount.toFixed(2)}</Text>
          </View>

          <View style={styles.feeRow}>
            <Text style={styles.feeLabel}>Fee</Text>
            <Text style={styles.feeValue}>$0.00</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.feeRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${amount.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.securityNote}>
          <Ionicons name="shield-checkmark" size={20} color={COLORS.success} />
          <Text style={styles.securityText}>
            Your payment is secure and encrypted. Face ID will be required to confirm this transaction.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <CustomButton text="Confirm & Pay" onPress={handlePayment} loading={loading} />
      </View>

      <FaceIDModal visible={showFaceID} onAuthenticate={handleAuthentication} onCancel={() => setShowFaceID(false)} />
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
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray10,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    ...FONTS.h3,
    color: COLORS.gray80,
  },
  summaryCard: {
    backgroundColor: COLORS.gray10,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  summaryTitle: {
    ...FONTS.h3,
    color: COLORS.gray80,
    marginBottom: 20,
  },
  amountContainer: {
    marginBottom: 16,
  },
  amountLabel: {
    ...FONTS.body4,
    color: COLORS.gray50,
    marginBottom: 8,
  },
  amountValue: {
    ...FONTS.h1,
    color: COLORS.gray80,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.gray20,
    marginVertical: 16,
  },
  recipientContainer: {
    marginBottom: 16,
  },
  recipientLabel: {
    ...FONTS.body4,
    color: COLORS.gray50,
    marginBottom: 12,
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
  noteContainer: {
    marginBottom: 16,
  },
  noteLabel: {
    ...FONTS.body4,
    color: COLORS.gray50,
    marginBottom: 8,
  },
  noteText: {
    ...FONTS.body3,
    color: COLORS.gray70,
  },
  feeContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.gray20,
  },
  feeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  feeLabel: {
    ...FONTS.body4,
    color: COLORS.gray50,
  },
  feeValue: {
    ...FONTS.body3,
    color: COLORS.gray70,
  },
  totalLabel: {
    ...FONTS.h4,
    color: COLORS.gray80,
  },
  totalValue: {
    ...FONTS.h3,
    color: COLORS.gray80,
  },
  securityNote: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.gray10,
    borderRadius: 16,
    padding: 16,
  },
  securityText: {
    ...FONTS.body4,
    color: COLORS.gray70,
    marginLeft: 12,
    flex: 1,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray10,
  },
})

export default PaymentConfirmationScreen
