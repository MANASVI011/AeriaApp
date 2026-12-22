"use client"

import { useEffect, useState } from "react"
import { StatusBar } from "expo-status-bar"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { NavigationContainer } from "@react-navigation/native"
import { createStackNavigator } from "@react-navigation/stack"
import AsyncStorage from "@react-native-async-storage/async-storage"

// Import screens
import SplashScreen from "./src/screens/SplashScreen"
import AuthNavigator from "./src/navigation/AuthNavigator"
import MainNavigator from "./src/navigation/MainNavigator"

const RootStack = createStackNavigator()

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    const checkLoginStatus = async () => {
      try {
        const userToken = await AsyncStorage.getItem("userToken")
        setIsAuthenticated(userToken !== null)
      } catch (e) {
        console.log("Failed to get token")
      }

      // Simulate loading time
      setTimeout(() => {
        setIsLoading(false)
      }, 2000)
    }

    checkLoginStatus()
  }, [])

  if (isLoading) {
    return <SplashScreen />
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          {isAuthenticated ? (
            <RootStack.Screen name="Main">
              {() => <MainNavigator onLogout={() => setIsAuthenticated(false)} />}
            </RootStack.Screen>
          ) : (
            <RootStack.Screen name="Auth">
              {() => <AuthNavigator onLogin={() => setIsAuthenticated(true)} />}
            </RootStack.Screen>
          )}
        </RootStack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}
