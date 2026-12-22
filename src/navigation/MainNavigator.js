import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { createStackNavigator } from "@react-navigation/stack"
import { Ionicons } from "@expo/vector-icons"

// Import screens
import HomeScreen from "../screens/HomeScreen"
import PaymentScreen from "../screens/PaymentScreen"
import PaymentConfirmationScreen from "../screens/PaymentConfirmationScreen"
import SuccessScreen from "../screens/SuccessScreen"
import ProfileScreen from "../screens/ProfileScreen"
import TransactionHistoryScreen from "../screens/TransactionHistoryScreen"
import TransactionDetailScreen from "../screens/TransactionDetailScreen"
import SettingsScreen from "../screens/SettingsScreen"

const Tab = createBottomTabNavigator()
const HomeStack = createStackNavigator()
const ProfileStack = createStackNavigator()
const HistoryStack = createStackNavigator()

const HomeStackNavigator = () => {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
      <HomeStack.Screen name="Payment" component={PaymentScreen} />
      <HomeStack.Screen name="PaymentConfirmation" component={PaymentConfirmationScreen} />
      <HomeStack.Screen name="Success" component={SuccessScreen} />
    </HomeStack.Navigator>
  )
}

const ProfileStackNavigator = ({ onLogout }) => {
  return (
    <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStack.Screen name="ProfileMain">
        {(props) => <ProfileScreen {...props} onLogout={onLogout} />}
      </ProfileStack.Screen>
      <ProfileStack.Screen name="Settings" component={SettingsScreen} />
    </ProfileStack.Navigator>
  )
}

const HistoryStackNavigator = () => {
  return (
    <HistoryStack.Navigator screenOptions={{ headerShown: false }}>
      <HistoryStack.Screen name="HistoryMain" component={TransactionHistoryScreen} />
      <HistoryStack.Screen name="TransactionDetail" component={TransactionDetailScreen} />
    </HistoryStack.Navigator>
  )
}

const MainNavigator = ({ onLogout }) => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline"
          } else if (route.name === "History") {
            iconName = focused ? "time" : "time-outline"
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline"
          }

          return <Ionicons name={iconName} size={size} color={color} />
        },
        tabBarActiveTintColor: "#6C63FF",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="History" component={HistoryStackNavigator} />
      <Tab.Screen name="Profile">
        {() => <ProfileStackNavigator onLogout={onLogout} />}
      </Tab.Screen>
    </Tab.Navigator>
  )
}

export default MainNavigator
