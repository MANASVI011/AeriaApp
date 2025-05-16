"use client"

import { useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import * as LocalAuthentication from "expo-local-authentication"
import AsyncStorage from "@react-native-async-storage/async-storage"

import { COLORS, FONTS } from "../constants/theme"
import CustomInput from "../components/CustomInput"
import CustomButton from "../components/CustomButton"

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields")
      return
    }

    setLoading(true)

    // Simulate API call
    setTimeout(async () => {
      setLoading(false)

      // Store token (in a real app, this would come from your backend)
      await AsyncStorage.setItem("userToken", "dummy-auth-token")
      // Force app to reload and check authentication status
      navigation.reset({
        index: 0,
        routes: [{ name: "Auth" }],
      })
    }, 1500)
  }

  const handleFaceIDLogin = async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync()

      if (!hasHardware) {
        Alert.alert("Error", "Your device doesn't support biometric authentication")
        return
      }

      const isEnrolled = await LocalAuthentication.isEnrolledAsync()

      if (!isEnrolled) {
        Alert.alert("Error", "No biometrics found. Please set up Face ID on your device.")
        return
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Login with Face ID",
        fallbackLabel: "Use password",
      })

      if (result.success) {
        // Store token (in a real app, this would come from your backend)
        await AsyncStorage.setItem("userToken", "dummy-auth-token")

        // Force app to reload and check authentication status
        navigation.reset({
          index: 0,
          routes: [{ name: "Auth" }],
        })
      }
    } catch (error) {
      Alert.alert("Error", "Authentication failed. Please try again.")
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>A</Text>
            </View>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>
          </View>

          <View style={styles.formContainer}>
            <CustomInput
              value={email}
              setValue={setEmail}
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <CustomInput value={password} setValue={setPassword} placeholder="Password" secureTextEntry />

            <TouchableOpacity style={styles.forgotPassword} onPress={() => navigation.navigate("ForgotPassword")}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            <CustomButton text="Sign In" onPress={handleLogin} loading={loading} />

            <View style={styles.orContainer}>
              <View style={styles.line} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.line} />
            </View>

            <TouchableOpacity style={styles.faceIdButton} onPress={handleFaceIDLogin}>
              <Ionicons name="face-recognition-outline" size={24} color={COLORS.primary} />
              <Text style={styles.faceIdText}>Sign in with Face ID</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
              <Text style={styles.signupText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  header: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 40,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  logoText: {
    ...FONTS.largeTitle,
    color: COLORS.white,
    fontWeight: "bold",
  },
  title: {
    ...FONTS.h1,
    color: COLORS.gray80,
    marginBottom: 8,
  },
  subtitle: {
    ...FONTS.body3,
    color: COLORS.gray50,
  },
  formContainer: {
    marginBottom: 30,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 24,
  },
  forgotPasswordText: {
    ...FONTS.body4,
    color: COLORS.primary,
  },
  orContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.gray20,
  },
  orText: {
    ...FONTS.body4,
    color: COLORS.gray50,
    marginHorizontal: 10,
  },
  faceIdButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 56,
    borderWidth: 1,
    borderColor: COLORS.gray30,
    borderRadius: 15,
  },
  faceIdText: {
    ...FONTS.h4,
    color: COLORS.primary,
    marginLeft: 10,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: "auto",
    marginBottom: 20,
  },
  footerText: {
    ...FONTS.body4,
    color: COLORS.gray50,
  },
  signupText: {
    ...FONTS.h4,
    color: COLORS.primary,
    marginLeft: 5,
  },
})

export default LoginScreen
