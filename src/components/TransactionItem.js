"use client"
import { View, Text, StyleSheet, Animated, Pressable, Platform } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import { COLORS, FONTS } from "../constants/theme"

const TransactionItem = ({ transaction, onPress }) => {
  const { type, amount, recipient, sender, date, status, note } = transaction

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })

  const person = type === "sent" ? recipient : sender

  // Animation for press feedback
  const animatedScale = new Animated.Value(1)

  const onPressIn = () => {
    Animated.spring(animatedScale, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start()
  }

  const onPressOut = () => {
    Animated.spring(animatedScale, {
      toValue: 1,
      friction: 5,
      tension: 40,
      useNativeDriver: true,
    }).start()
  }

  return (
    <Pressable onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
      <Animated.View style={[styles.container, { transform: [{ scale: animatedScale }] }]}>
        <View style={styles.iconContainer}>
          <LinearGradient
            colors={type === "sent" ? ["#FF6584", "#FF8BA0"] : [COLORS.success, "#6AE99F"]}
            style={styles.iconBackground}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name={type === "sent" ? "arrow-up" : "arrow-down"} size={16} color={COLORS.white} />
          </LinearGradient>
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.row}>
            <Text style={styles.personName}>{type === "sent" ? `To ${person.name}` : `From ${person.name}`}</Text>
            <Text style={[styles.amount, { color: type === "sent" ? "#FF6584" : COLORS.success }]}>
              {type === "sent" ? "-" : "+"} ${amount.toFixed(2)}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.date}>{formattedDate}</Text>
            <View style={styles.statusContainer}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: status === "completed" ? COLORS.success : COLORS.warning },
                ]}
              />
              <Text style={styles.status}>{status}</Text>
            </View>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray20,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: 8,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  iconContainer: {
    marginRight: 12,
  },
  iconBackground: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
      },
      android: {
        elevation: 3,
      },
    }),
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
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  status: {
    ...FONTS.body5,
    color: COLORS.gray50,
    textTransform: "capitalize",
  },
})

export default TransactionItem
