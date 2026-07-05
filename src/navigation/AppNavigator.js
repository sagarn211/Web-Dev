import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import { View, ActivityIndicator } from "react-native";

import { useAuth } from "../context/AuthContext";

// Screens
import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import OtpSendScreen from "../screens/OtpSendScreen";
import OtpVerifyScreen from "../screens/OtpVerifyScreen";
import HomeScreen from "../screens/HomeScreen";
import CreatePlanScreen from "../screens/CreatePlanScreen";
import ProfileScreen from "../screens/ProfileScreen";

import PlanDetailScreen from "../screens/PlanDetailScreen";
import ProfileSetupScreen from "../screens/ProfileSetupScreen";
import FindBuddyScreen from "../screens/FindBuddyScreen";
import GroupChatScreen from "../screens/GroupChatScreen";
import ChatListScreen from "../screens/ChatListScreen";
import CredibilityScreen from "../screens/CredibilityScreen";
import NotificationsScreen from "../screens/NotificationsScreen";
import MapScreen from "../screens/MapScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          bottom: 25,
          left: 20,
          right: 20,
          height: 80,
          backgroundColor: "rgba(15, 15, 42, 0.9)",
          borderRadius: 35,
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.1)",
          paddingBottom: 15,
          paddingTop: 10,
          elevation: 20,
          shadowColor: "#000",
          shadowOpacity: 0.4,
          shadowRadius: 20,
        },
        tabBarActiveTintColor: "#c026d3",
        tabBarInactiveTintColor: "#9ca3af",
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
          marginTop: -5,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName;
          if (route.name === "Explore") iconName = focused ? "compass" : "compass-outline";
          else if (route.name === "Chats") iconName = focused ? "chatbubbles" : "chatbubbles-outline";
          else if (route.name === "Buddies") iconName = focused ? "people" : "people-outline";
          else if (route.name === "Profile") iconName = focused ? "person" : "person-outline";

          if (route.name === "Post") {
            return (
              <View
                className="w-16 h-16 bg-white/10 rounded-full items-center justify-center -mt-10 border-4 border-[#0a0a1a]"
                style={{ shadowColor: '#3b82f6', shadowOpacity: 0.5, shadowRadius: 15, elevation: 10 }}
              >
                <View className="w-12 h-12 bg-white rounded-full items-center justify-center">
                  <Ionicons name="add" size={32} color="#0a0a1a" />
                </View>
              </View>
            );
          }

          return (
            <View className="items-center">
              <Ionicons name={iconName} size={24} color={color} />
              {route.name === "Chats" && (
                <View className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-pink-500 rounded-full border border-[#0f0f2a]" />
              )}
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Explore" component={HomeScreen} />
      <Tab.Screen name="Chats" component={ChatListScreen} />
      <Tab.Screen
        name="Post"
        component={CreatePlanScreen}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate("CreatePlan");
          },
        })}
      />
      <Tab.Screen name="Buddies" component={FindBuddyScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { isLoading, token, user } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: "#0a0a15", justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#a855f7" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {token ? (
        // Authenticated Stack
        user?.isProfileComplete ? (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="PlanDetail" component={PlanDetailScreen} />
            <Stack.Screen name="GroupChat" component={GroupChatScreen} />
            <Stack.Screen name="CreatePlan" component={CreatePlanScreen} />
            <Stack.Screen name="Credibility" component={CredibilityScreen} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="Map" component={MapScreen} options={{ headerShown: false }} />
          </>
        ) : (
          <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
        )
      ) : (
        // Auth/Unauthenticated Stack
        <>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="OtpSend" component={OtpSendScreen} />
          <Stack.Screen name="OtpVerify" component={OtpVerifyScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
