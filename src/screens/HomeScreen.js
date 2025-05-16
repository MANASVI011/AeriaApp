import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"

import { COLORS, FONTS } from "../constants/theme"
import { currentUser, transactions } from "../utils/mockData"
import UserAvatar from "../components/UserAvatar"
import TransactionItem from "../components/TransactionItem"

const HomeScreen = ({ navigation }) => {
  const recentTransactions = transactions.slice(0, 3)

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.header}>
        <View style={styles.userInfo}>
          <UserAvatar imageUrl={currentUser.profilePic} name={currentUser.name} size={50} />
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.userName}>{currentUser.name}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationButton} onPress={() => {}}>
          <Ionicons name="notifications-outline" size={24} color={COLORS.gray70} />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          <Text style={styles.balanceAmount}>${currentUser.balance.toFixed(2)}</Text>

          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate("Payment")}>
              <View style={styles.actionButtonIcon}>
                <Ionicons name="arrow-up" size={20} color={COLORS.white} />
              </View>
              <Text style={styles.actionButtonText}>Send</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={() => {}}>
              <View style={[styles.actionButtonIcon, { backgroundColor: COLORS.success }]}>
                <Ionicons name="arrow-down" size={20} color={COLORS.white} />
              </View>
              <Text style={styles.actionButtonText}>Request</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={() => {}}>
              <View style={[styles.actionButtonIcon, { backgroundColor: COLORS.tertiary }]}>
                <Ionicons name="scan" size={20} color={COLORS.white} />
              </View>
              <Text style={styles.actionButtonText}>Scan</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity onPress={() => navigation.navigate("History")}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {recentTransactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onPress={() => navigation.navigate("TransactionDetail", { transaction })}
            />
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
          </View>

          <View style={styles.quickActionsContainer}>
            <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate("Payment")}>
              <View style={styles.quickActionIcon}>
                <Ionicons name="people" size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.quickActionText}>Airdrop Payment</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickActionButton} onPress={() => {}}>
              <View style={styles.quickActionIcon}>
                <Ionicons name="card" size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.quickActionText}>Add Money</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickActionButton} onPress={() => {}}>
              <View style={styles.quickActionIcon}>
                <Ionicons name="gift" size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.quickActionText}>Rewards</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.quickActionButton} onPress={() => {}}>
              <View style={styles.quickActionIcon}>
                <Ionicons name="settings" size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.quickActionText}>Settings</Text>
            </TouchableOpacity>
          </View>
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
  balanceCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 24,
    marginTop: 20,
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
  },
  actionButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionButton: {
    alignItems: "center",
  },
  actionButtonIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.secondary,
    justifyContent: "center",
    alignItems: "center",
  },
  actionButtonText: {
    ...FONTS.body5,
    color: COLORS.white,
    marginTop: 4,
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
  },
  quickActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  quickActionText: {
    ...FONTS.body4,
    color: COLORS.gray70,
    flex: 1,
  },
})

export default HomeScreen
