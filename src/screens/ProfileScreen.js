import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import AsyncStorage from "@react-native-async-storage/async-storage"

import { COLORS, FONTS } from "../constants/theme"
import { currentUser } from "../utils/mockData"
import UserAvatar from "../components/UserAvatar"

const ProfileScreen = ({ navigation }) => {
  const handleLogout = async () => {
    // Clear auth token
    await AsyncStorage.removeItem("userToken")

    // Navigate to Auth stack
    navigation.reset({
      index: 0,
      routes: [{ name: "Auth" }],
    })
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.settingsButton} onPress={() => navigation.navigate("Settings")}>
          <Ionicons name="settings-outline" size={24} color={COLORS.gray70} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileHeader}>
          <UserAvatar imageUrl={currentUser.profilePic} name={currentUser.name} size={100} />
          <Text style={styles.userName}>{currentUser.name}</Text>
          <Text style={styles.userEmail}>{currentUser.email}</Text>

          <TouchableOpacity style={styles.editProfileButton}>
            <Text style={styles.editProfileText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="person-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Personal Information</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </View>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="card-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Payment Methods</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </View>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="lock-closed-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Security</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </View>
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
              value={true}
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
              value={false}
            />
          </View>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="language-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Language</Text>
            <View style={styles.valueContainer}>
              <Text style={styles.valueText}>English</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="help-circle-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Help Center</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </View>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="chatbubble-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Contact Us</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </View>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="document-text-outline" size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.menuText}>Terms & Policies</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray50} />
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Version 1.0.0</Text>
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
  headerTitle: {
    ...FONTS.h3,
    color: COLORS.gray80,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray10,
    justifyContent: "center",
    alignItems: "center",
  },
  profileHeader: {
    alignItems: "center",
    marginBottom: 30,
  },
  userName: {
    ...FONTS.h2,
    color: COLORS.gray80,
    marginTop: 16,
    marginBottom: 4,
  },
  userEmail: {
    ...FONTS.body3,
    color: COLORS.gray50,
    marginBottom: 16,
  },
  editProfileButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 20,
  },
  editProfileText: {
    ...FONTS.body4,
    color: COLORS.primary,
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
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    marginTop: 16,
    marginBottom: 24,
  },
  logoutText: {
    ...FONTS.h4,
    color: COLORS.error,
    marginLeft: 8,
  },
  versionText: {
    ...FONTS.body5,
    color: COLORS.gray50,
    textAlign: "center",
    marginBottom: 20,
  },
})

export default ProfileScreen
