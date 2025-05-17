"use client"

import { useRef, useEffect } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Animated,
  Easing,
  Dimensions,
  Platform,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"

import { COLORS, FONTS } from "../constants/theme"
import { currentUser, transactions } from "../utils/mockData"
import UserAvatar from "../components/UserAvatar"
import TransactionItem from "../components/TransactionItem"

const { width } = Dimensions.get("window")

const HomeScreen = ({ navigation }) => {
  const recentTransactions = transactions.slice(0, 3)

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(50)).current
  const balanceScaleAnim = useRef(new Animated.Value(0.9)).current
  const rotateAnim = useRef(new Animated.Value(0)).current
  const actionButtonsAnim = useRef(new Animated.Value(0)).current
  const quickActionsAnim = useRef(new Animated.Value(0)).current

  // Notification bell animation
  const bellAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    // Sequence of animations
    Animated.sequence([
      // Fade in and slide up the entire screen
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),

      // Scale up the balance card
      Animated.timing(balanceScaleAnim, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),

      // Fade in action buttons
      Animated.timing(actionButtonsAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),

      // Fade in quick actions
      Animated.timing(quickActionsAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start()

    // Continuous subtle rotation for background effect
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 20000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start()

    // Bell notification animation
    Animated.sequence([
      Animated.delay(1500),
      Animated.timing(bellAnim, {
        toValue: 1,
        duration: 300,
        easing: Easing.elastic(3),
        useNativeDriver: true,
      }),
      Animated.timing(bellAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])

  // Interpolate rotation for background effect
  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  })

  // Bell shake animation
  const bellShake = bellAnim.interpolate({
    inputRange: [0, 0.2, 0.4, 0.6, 0.8, 1],
    outputRange: ["0deg", "-10deg", "10deg", "-10deg", "10deg", "0deg"],
  })

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Animated background pattern */}
      <Animated.View
        style={[
          styles.backgroundPattern,
          {
            opacity: 0.05,
            transform: [{ rotate: spin }],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.mainContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <UserAvatar imageUrl={currentUser.profilePic} name={currentUser.name} size={50} />
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>{currentUser.name}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.notificationButton} onPress={() => {}}>
            <Animated.View style={{ transform: [{ rotate: bellShake }] }}>
              <Ionicons name="notifications-outline" size={24} color={COLORS.gray70} />
            </Animated.View>
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          <Animated.View
            style={[
              styles.balanceCardContainer,
              {
                transform: [{ scale: balanceScaleAnim }],
              },
            ]}
          >
            <LinearGradient
              colors={[COLORS.primary, "#8A7CFF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.balanceCard}
            >
              {/* Decorative elements */}
              <View style={styles.cardDecorCircle1} />
              <View style={styles.cardDecorCircle2} />
              <View style={styles.cardDecorCircle3} />

              <Text style={styles.balanceLabel}>Total Balance</Text>
              <Text style={styles.balanceAmount}>${currentUser.balance.toFixed(2)}</Text>

              <Animated.View style={[styles.actionButtonsContainer, { opacity: actionButtonsAnim }]}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => navigation.navigate("Payment")}
                  activeOpacity={0.7}
                >
                  <LinearGradient
                    colors={["#FF6584", "#FF8BA0"]}
                    style={styles.actionButtonIcon}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Ionicons name="arrow-up" size={20} color={COLORS.white} />
                  </LinearGradient>
                  <Text style={styles.actionButtonText}>Send</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton} onPress={() => {}} activeOpacity={0.7}>
                  <LinearGradient
                    colors={[COLORS.success, "#6AE99F"]}
                    style={styles.actionButtonIcon}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Ionicons name="arrow-down" size={20} color={COLORS.white} />
                  </LinearGradient>
                  <Text style={styles.actionButtonText}>Request</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton} onPress={() => {}} activeOpacity={0.7}>
                  <LinearGradient
                    colors={[COLORS.tertiary, "#5EEAE4"]}
                    style={styles.actionButtonIcon}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Ionicons name="scan" size={20} color={COLORS.white} />
                  </LinearGradient>
                  <Text style={styles.actionButtonText}>Scan</Text>
                </TouchableOpacity>
              </Animated.View>
            </LinearGradient>
          </Animated.View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Transactions</Text>
              <TouchableOpacity onPress={() => navigation.navigate("History")} style={styles.seeAllButton}>
                <Text style={styles.seeAllText}>See All</Text>
                <Ionicons name="chevron-forward" size={16} color={COLORS.primary} />
              </TouchableOpacity>
            </View>

            {recentTransactions.map((transaction, index) => (
              <Animated.View
                key={transaction.id}
                style={{
                  opacity: fadeAnim,
                  transform: [
                    {
                      translateY: slideAnim.interpolate({
                        inputRange: [0, 50],
                        outputRange: [0, 20 * (index + 1)],
                      }),
                    },
                  ],
                }}
              >
                <TransactionItem
                  transaction={transaction}
                  onPress={() => navigation.navigate("TransactionDetail", { transaction })}
                />
              </Animated.View>
            ))}
          </View>

          <Animated.View
            style={[
              styles.section,
              {
                opacity: quickActionsAnim,
                transform: [
                  {
                    translateY: quickActionsAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Quick Actions</Text>
            </View>

            <View style={styles.quickActionsContainer}>
              <TouchableOpacity
                style={styles.quickActionButton}
                onPress={() => navigation.navigate("Payment")}
                activeOpacity={0.8}
              >
                <View style={[styles.quickActionIcon, styles.quickActionIconPeople]}>
                  <Ionicons name="people" size={24} color={COLORS.primary} />
                </View>
                <Text style={styles.quickActionText}>Airdrop Payment</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionButton} onPress={() => {}} activeOpacity={0.8}>
                <View style={[styles.quickActionIcon, styles.quickActionIconCard]}>
                  <Ionicons name="card" size={24} color={COLORS.primary} />
                </View>
                <Text style={styles.quickActionText}>Add Money</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionButton} onPress={() => {}} activeOpacity={0.8}>
                <View style={[styles.quickActionIcon, styles.quickActionIconGift]}>
                  <Ionicons name="gift" size={24} color={COLORS.primary} />
                </View>
                <Text style={styles.quickActionText}>Rewards</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionButton} onPress={() => {}} activeOpacity={0.8}>
                <View style={[styles.quickActionIcon, styles.quickActionIconSettings]}>
                  <Ionicons name="settings" size={24} color={COLORS.primary} />
                </View>
                <Text style={styles.quickActionText}>Settings</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Extra space at bottom for better scrolling */}
          <View style={{ height: 20 }} />
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  mainContainer: {
    flex: 1,
  },
  backgroundPattern: {
    position: "absolute",
    top: -300,
    left: -300,
    width: width * 2,
    height: width * 2,
    borderRadius: width,
    borderWidth: 40,
    borderColor: COLORS.primary,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray10,
    backgroundColor: COLORS.white,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  welcomeContainer: {
    marginLeft: 12,
  },
  welcomeText: {
    ...FONTS.body4,
    color: COLORS.gray50,
  },
  userName: {
    ...FONTS.h3,
    color: COLORS.gray80,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray10,
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  notificationBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.error,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  balanceCardContainer: {
    marginTop: 20,
    borderRadius: 20,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  balanceCard: {
    borderRadius: 20,
    padding: 24,
    overflow: "hidden",
    position: "relative",
  },
  cardDecorCircle1: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    top: -50,
    right: -50,
  },
  cardDecorCircle2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    bottom: -30,
    left: 20,
  },
  cardDecorCircle3: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    top: 20,
    left: -20,
  },
  balanceLabel: {
    ...FONTS.body4,
    color: COLORS.white,
    opacity: 0.8,
  },
  balanceAmount: {
    ...FONTS.largeTitle,
    color: COLORS.white,
    marginTop: 8,
    marginBottom: 24,
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
  },
  actionButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionButton: {
    alignItems: "center",
  },
  actionButtonIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  actionButtonText: {
    ...FONTS.body5,
    color: COLORS.white,
    marginTop: 8,
    fontWeight: "600",
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    ...FONTS.h3,
    color: COLORS.gray80,
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  seeAllText: {
    ...FONTS.body4,
    color: COLORS.primary,
  },
  quickActionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  quickActionButton: {
    width: "48%",
    backgroundColor: COLORS.gray10,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  quickActionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  quickActionIconPeople: {
    backgroundColor: "rgba(108, 99, 255, 0.1)",
  },
  quickActionIconCard: {
    backgroundColor: "rgba(56, 207, 189, 0.1)",
  },
  quickActionIconGift: {
    backgroundColor: "rgba(255, 101, 132, 0.1)",
  },
  quickActionIconSettings: {
    backgroundColor: "rgba(76, 175, 80, 0.1)",
  },
  quickActionText: {
    ...FONTS.body4,
    color: COLORS.gray70,
    flex: 1,
  },
})

export default HomeScreen
