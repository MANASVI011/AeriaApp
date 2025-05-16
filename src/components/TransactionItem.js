import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { COLORS, FONTS } from "../constants/theme"

const TransactionItem = ({ transaction, onPress }) => {
  const { type, amount, recipient, sender, date, status, note } = transaction

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })

  const person = type === "sent" ? recipient : sender

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.iconContainer}>
        <View style={[styles.iconBackground, { backgroundColor: type === "sent" ? COLORS.secondary : COLORS.success }]}>
          <Ionicons name={type === "sent" ? "arrow-up" : "arrow-down"} size={16} color={COLORS.white} />
        </View>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.row}>
          <Text style={styles.personName}>{type === "sent" ? `To ${person.name}` : `From ${person.name}`}</Text>
          <Text style={[styles.amount, { color: type === "sent" ? COLORS.secondary : COLORS.success }]}>
            {type === "sent" ? "-" : "+"} ${amount.toFixed(2)}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.date}>{formattedDate}</Text>
          <Text style={styles.status}>{status}</Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray20,
  },
  iconContainer: {
    marginRight: 12,
  },
  iconBackground: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  detailsContainer: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  personName: {
    ...FONTS.h4,
    color: COLORS.gray80,
  },
  amount: {
    ...FONTS.h3,
    fontWeight: "bold",
  },
  date: {
    ...FONTS.body5,
    color: COLORS.gray50,
  },
  status: {
    ...FONTS.body5,
    color: COLORS.gray50,
    textTransform: "capitalize",
  },
})

export default TransactionItem
