"use client"

import { useState } from "react"
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"

import { COLORS, FONTS } from "../constants/theme"
import { transactions } from "../utils/mockData"
import TransactionItem from "../components/TransactionItem"

const TransactionHistoryScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredTransactions = transactions.filter((transaction) => {
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const name =
        transaction.type === "sent" ? transaction.recipient.name.toLowerCase() : transaction.sender.name.toLowerCase()

      if (!name.includes(query) && !transaction.note?.toLowerCase().includes(query)) {
        return false
      }
    }

    // Apply type filter
    if (activeFilter !== "all" && transaction.type !== activeFilter) {
      return false
    }

    return true
  })

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.gray50} />
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search transactions"
          placeholderTextColor={COLORS.gray40}
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Ionicons name="close-circle" size={20} color={COLORS.gray50} />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.filtersContainer}>
        <TouchableOpacity
          style={[styles.filterButton, activeFilter === "all" && styles.activeFilterButton]}
          onPress={() => setActiveFilter("all")}
        >
          <Text style={[styles.filterText, activeFilter === "all" && styles.activeFilterText]}>All</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, activeFilter === "sent" && styles.activeFilterButton]}
          onPress={() => setActiveFilter("sent")}
        >
          <Text style={[styles.filterText, activeFilter === "sent" && styles.activeFilterText]}>Sent</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, activeFilter === "received" && styles.activeFilterButton]}
          onPress={() => setActiveFilter("received")}
        >
          <Text style={[styles.filterText, activeFilter === "received" && styles.activeFilterText]}>Received</Text>
        </TouchableOpacity>
      </View>
    </View>
  )

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Transaction History</Text>
      </View>

      <FlatList
        data={filteredTransactions}
        renderItem={({ item }) => (
          <TransactionItem
            transaction={item}
            onPress={() => navigation.navigate("TransactionDetail", { transaction: item })}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={60} color={COLORS.gray30} />
            <Text style={styles.emptyText}>No transactions found</Text>
          </View>
        }
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray10,
  },
  headerTitle: {
    ...FONTS.h3,
    color: COLORS.gray80,
  },
  listContent: {
    padding: 20,
  },
  headerContainer: {
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.gray10,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: 44,
    ...FONTS.body3,
    color: COLORS.gray80,
    marginLeft: 8,
  },
  filtersContainer: {
    flexDirection: "row",
    marginBottom: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: COLORS.gray10,
  },
  activeFilterButton: {
    backgroundColor: COLORS.primary,
  },
  filterText: {
    ...FONTS.body4,
    color: COLORS.gray70,
  },
  activeFilterText: {
    color: COLORS.white,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyText: {
    ...FONTS.body3,
    color: COLORS.gray50,
    marginTop: 16,
  },
})

export default TransactionHistoryScreen
