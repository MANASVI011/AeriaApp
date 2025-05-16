import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Share } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"

import { COLORS, FONTS } from "../constants/theme"
import UserAvatar from "../components/UserAvatar"
import CustomButton from "../components/CustomButton"

const TransactionDetailScreen = ({ navigation, route }) => {
  const { transaction } = route.params
  const { id, type, amount, recipient, sender, date, status, note } = transaction

  const person = type === "sent" ? recipient : sender

  const formattedDate = new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  const handleShare = async () => {
    try {
      const message = `Transaction Details\n\nID: ${id}\nAmount: $${amount.toFixed(2)}\n${type === "sent" ? "Sent to" : "Received from"}: ${person.name}\nDate: ${formattedDate}\nStatus: ${status}`

      await Share.share({
        message,
      })
    } catch (error) {
      console.log("Error sharing transaction:", error)
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray70} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transaction Details</Text>
        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
          <Ionicons name="share-outline" size={24} color={COLORS.gray70} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.amountContainer}>
          <View
            style={[styles.typeIconContainer, { backgroundColor: type === "sent" ? COLORS.secondary : COLORS.success }]}
          >
            <Ionicons name={type === "sent" ? "arrow-up" : "arrow-down"} size={24} color={COLORS.white} />
          </View>

          <Text style={[styles.amountText, { color: type === "sent" ? COLORS.secondary : COLORS.success }]}>
            {type === "sent" ? "-" : "+"} ${amount.toFixed(2)}
          </Text>

          <Text style={styles.dateText}>{formattedDate}</Text>

          <View style={styles.statusContainer}>
            <View
              style={[styles.statusDot, { backgroundColor: status === "completed" ? COLORS.success : COLORS.warning }]}
            />
            <Text style={[styles.statusText, { color: status === "completed" ? COLORS.success : COLORS.warning }]}>
              {status}
            </Text>
          </View>
        </View>

        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{type === "sent" ? "Recipient" : "Sender"}</Text>
            <View style={styles.personContainer}>
              <UserAvatar imageUrl={person.profilePic} name={person.name} size={36} />
              <Text style={styles.personName}>{person.name}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Transaction ID</Text>
            <Text style={styles.detailValue}>{id}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Type</Text>
            <Text style={[styles.typeText, { color: type === "sent" ? COLORS.secondary : COLORS.success }]}>
              {type === "sent" ? "Money Sent" : "Money Received"}
            </Text>
          </View>

          {note && (
            <>
              <View style={styles.divider} />
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Note</Text>
                <Text style={styles.detailValue}>{note}</Text>
              </View>
            </>
          )}
        </View>

        <View style={styles.actionsContainer}>
          {type === "sent" && (
            <CustomButton
              text={`Send Money to ${person.name} Again`}
              onPress={() => navigation.navigate("Payment")}
              style={styles.actionButton}
            />
          )}

          <CustomButton text="Report an Issue" type="secondary" onPress={() => {}} style={styles.actionButton} />
        </View>
      </ScrollView>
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
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray10,
    justifyContent: "center",
    alignItems: "center",
  },
  amountContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  typeIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  amountText: {
    ...FONTS.largeTitle,
    marginBottom: 8,
  },
  dateText: {
    ...FONTS.body4,
    color: COLORS.gray50,
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.gray10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    ...FONTS.body4,
    textTransform: "capitalize",
  },
  detailsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.gray20,
  },
  detailRow: {
    paddingVertical: 12,
  },
  detailLabel: {
    ...FONTS.body4,
    color: COLORS.gray50,
    marginBottom: 8,
  },
  personContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  personName: {
    ...FONTS.h4,
    color: COLORS.gray80,
    marginLeft: 12,
  },
  detailValue: {
    ...FONTS.body3,
    color: COLORS.gray70,
  },
  typeText: {
    ...FONTS.body3,
    fontWeight: "bold",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.gray20,
  },
  actionsContainer: {
    marginBottom: 20,
  },
  actionButton: {
    marginBottom: 16,
  },
})

export default TransactionDetailScreen
