"use client"

import { useState } from "react"
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import * as LocalAuthentication from "expo-local-authentication"

import { COLORS, FONTS } from "../constants/theme"

const SettingsScreen = ({ navigation }) => {
  const [useFaceID, setUseFaceID] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const toggleFaceID = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync()

      if (!hasHardware) {
        Alert.alert("Error", "Your device doesn't support biometric authentication")
        return
      }

      setUseFaceID(!useFaceID)
    } catch (error) {
      Alert.alert("Error", "Could not check biometric hardware")
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray70} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="face-recognition-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Use Face ID</Text>
            <Switch
              trackColor={{ false: COLORS.gray30, true: COLORS.primary }}
              thumbColor={COLORS.white}
              ios_backgroundColor={COLORS.gray30}
              value={useFaceID}
              onValueChange={toggleFaceID}
            />
          </View>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="key-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Change PIN</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Privacy & Security</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="notifications-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Notifications</Text>
            <Switch
              trackColor={{ false: COLORS.gray30, true: COLORS.primary }}
              thumbColor={COLORS.white}
              ios_backgroundColor={COLORS.gray30}
              value={notifications}
              onValueChange={setNotifications}
            />
          </View>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="moon-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Dark Mode</Text>
            <Switch
              trackColor={{ false: COLORS.gray30, true: COLORS.primary }}
              thumbColor={COLORS.white}
              ios_backgroundColor={COLORS.gray30}
              value={darkMode}
              onValueChange={setDarkMode}
            />
          </View>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="language-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Language</Text>
            <View style={styles.valueContainer}>
              <Text style={styles.valueText}>English</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="cash-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Currency</Text>
            <View style={styles.valueContainer}>
              <Text style={styles.valueText}>USD</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="information-circle-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>About AeriaApp</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="star-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Rate the App</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="document-text-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Terms & Conditions</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="shield-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </TouchableOpacity>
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...FONTS.h4,
    color: COLORS.gray70,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray10,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.gray10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  menuText: {
    ...FONTS.body3,
    color: COLORS.gray80,
    flex: 1,
  },
  valueContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  valueText: {
    ...FONTS.body4,
    color: COLORS.gray50,
    marginRight: 4,
  },
})

export default SettingsScreen
