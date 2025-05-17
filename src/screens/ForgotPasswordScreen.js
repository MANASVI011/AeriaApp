"use client"

import { useState, useRef } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Dimensions,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { Video } from "expo-av"

import { COLORS, FONTS } from "../constants/theme"
import CustomInput from "../components/CustomInput"
import CustomButton from "../components/CustomButton"

const { width, height } = Dimensions.get("window")

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const videoRef = useRef(null)

  const handleResetPassword = () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email")
      return
    }

    setLoading(true)

    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      Alert.alert("Success", "Password reset instructions have been sent to your email.", [
        { text: "OK", onPress: () => navigation.navigate("Login") },
      ])
    }, 1500)
  }

  return (
    <View style={styles.container}>
      {/* Video Background */}
      <Video
        ref={videoRef}
        source={require("../../assets/background-video.mp4")} // Use the same video for consistency
        style={styles.backgroundVideo}
        resizeMode="cover"
        shouldPlay
        isLooping
        isMuted
      />

      {/* Dark Overlay */}
      <View style={styles.overlay} />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.keyboardView}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color={COLORS.white} />
            </TouchableOpacity>

            <View style={styles.header}>
              <Text style={styles.title}>Forgot Password</Text>
              <Text style={styles.subtitle}>
                Enter your email address and we'll send you instructions to reset your password.
              </Text>
            </View>

            <View style={styles.formContainer}>
              <CustomInput
                value={email}
                setValue={setEmail}
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <CustomButton
                text="Reset Password"
                onPress={handleResetPassword}
                loading={loading}
                style={styles.resetButton}
              />
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Remember your password?</Text>
              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.loginText}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundVideo: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width,
    height,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.65)", // Dark overlay to make content readable
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)", // Semi-transparent background
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    ...FONTS.h1,
    color: COLORS.white, // White text for better contrast
    marginBottom: 16,
  },
  subtitle: {
    ...FONTS.body3,
    color: COLORS.gray20, // Lighter gray for better visibility
    lineHeight: 22,
  },
  formContainer: {
    marginBottom: 30,
  },
  resetButton: {
    marginTop: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: "auto",
    marginBottom: 20,
  },
  footerText: {
    ...FONTS.body4,
    color: COLORS.gray20, // Lighter gray for better visibility
  },
  loginText: {
    ...FONTS.h4,
    color: COLORS.primary,
    marginLeft: 5,
  },
})

export default ForgotPasswordScreen
