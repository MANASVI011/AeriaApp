"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList, TextInput } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"

import { COLORS, FONTS } from "../constants/theme"
import { nearbyUsers } from "../utils/mockData"
import NearbyUserItem from "../components/NearbyUserItem"
import RadarAnimation from "../components/RadarAnimation"
import AmountInput from "../components/AmountInput"
import CustomButton from "../components/CustomButton"

const PaymentScreen = ({ navigation }) => {
  const [selectedUser, setSelectedUser] = useState(null)
  const [amount, setAmount] = useState("")
  const [note, setNote] = useState("")
  const [isSearching, setIsSearching] = useState(true)

  useEffect(() => {
    // Simulate searching for nearby users
    const timer = setTimeout(() => {
      setIsSearching(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleUserSelect = (user) => {
    setSelectedUser(user)
  }

  const handleContinue = () => {
    if (!selectedUser || !amount || Number.parseFloat(amount) <= 0) {
      return
    }

    navigation.navigate("PaymentConfirmation", {
      recipient: selectedUser,
      amount: Number.parseFloat(amount),
      note,
    })
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray70} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Send Money</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.searchSection}>
          <Text style={styles.sectionTitle}>{isSearching ? "Searching for people nearby..." : "People nearby"}</Text>

          {isSearching ? (
            <View style={styles.radarContainer}>
              <RadarAnimation size={200} />
            </View>
          ) : (
            <View style={styles.usersContainer}>
              <FlatList
                data={nearbyUsers}
                renderItem={({ item }) => (
                  <NearbyUserItem user={item} selected={selectedUser?.id === item.id} onSelect={handleUserSelect} />
                )}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.usersList}
              />
            </View>
          )}
        </View>

        {selectedUser && (
          <>
            <View style={styles.recipientSection}>
              <Text style={styles.sectionTitle}>Recipient</Text>
              <View style={styles.selectedUserContainer}>
                <View style={styles.selectedUserInfo}>
                  <Ionicons name="checkmark-circle" size={20} color={COLORS.success} />
                  <Text style={styles.selectedUserName}>{selectedUser.name}</Text>
                </View>
                <TouchableOpacity onPress={() => setSelectedUser(null)}>
                  <Text style={styles.changeText}>Change</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.amountSection}>
              <Text style={styles.sectionTitle}>Amount</Text>
              <AmountInput
                value={amount}
                setValue={setAmount}
                error={amount && Number.parseFloat(amount) <= 0 ? "Please enter a valid amount" : null}
              />
            </View>

            <View style={styles.noteSection}>
              <Text style={styles.sectionTitle}>Note (Optional)</Text>
              <TextInput
                style={styles.noteInput}
                value={note}
                onChangeText={setNote}
                placeholder="What's this for?"
                placeholderTextColor={COLORS.gray40}
                multiline
                maxLength={100}
              />
            </View>
          </>
        )}
      </ScrollView>

      {selectedUser && (
        <View style={styles.footer}>
          <CustomButton text="Continue" onPress={handleContinue} disabled={!amount || Number.parseFloat(amount) <= 0} />
        </View>
      )}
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
  searchSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...FONTS.h4,
    color: COLORS.gray70,
    marginBottom: 16,
  },
  radarContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 250,
  },
  usersContainer: {
    marginBottom: 16,
  },
  usersList: {
    paddingVertical: 8,
  },
  recipientSection: {
    marginBottom: 24,
  },
  selectedUserContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: COLORS.gray10,
    borderRadius: 16,
  },
  selectedUserInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  selectedUserName: {
    ...FONTS.h4,
    color: COLORS.gray80,
    marginLeft: 8,
  },
  changeText: {
    ...FONTS.body4,
    color: COLORS.primary,
  },
  amountSection: {
    marginBottom: 24,
  },
  noteSection: {
    marginBottom: 24,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: COLORS.gray30,
    borderRadius: 16,
    padding: 16,
    ...FONTS.body3,
    color: COLORS.gray80,
    minHeight: 100,
    textAlignVertical: "top",
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray10,
  },
})

export default PaymentScreen
