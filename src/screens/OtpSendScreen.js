import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import Ionicons from "react-native-vector-icons/Ionicons";
import { sendOtp } from "../api/authService";
import auth from "@react-native-firebase/auth";

import AnimatedBackground from "../components/AnimatedBackground";

export default function OtpSendScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    if (phone.length < 10) {
      Alert.alert("Invalid Phone", "Please enter a valid phone number (e.g. +1234567890).");
      return;
    }

    setLoading(true);
    try {
      // 1. Send OTP using Native Firebase
      const confirmation = await auth().signInWithPhoneNumber(phone);
      
      // 2. Store confirmation globally for the next screen
      global.confirmation = confirmation;
      
      navigation.navigate("OtpVerify", { phone });
    } catch (error) {
      console.error(error);
      Alert.alert("Error", error.message || "Failed to send OTP. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatedBackground>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6">
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate("Login")}
            className="mt-12 w-10 h-10 rounded-full bg-white/5 items-center justify-center border border-white/10"
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <View className="flex-1 justify-center -mt-10">
            <Animated.View 
              entering={FadeInDown.delay(200).duration(800)} 
              className="items-center mb-10"
            >
              <View className="w-20 h-20 rounded-full bg-purple-500/10 items-center justify-center mb-6 border border-purple-500/20">
                <Ionicons name="phone-portrait-outline" size={40} color="#a855f7" />
              </View>
              <Text className="text-3xl font-bold text-white mb-2">Phone Login</Text>
              <Text className="text-gray-400 text-center px-6">
                Enter your phone number to receive a verification code
              </Text>
            </Animated.View>

            <Animated.View 
              entering={FadeInDown.delay(400).duration(800)}
              className="bg-navy-900/50 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-5"
              style={{ backgroundColor: "rgba(16, 17, 46, 0.5)" }}
            >
              <View className="space-y-2">
                <Text className="text-sm font-medium text-gray-300 ml-1">Phone Number</Text>
                <View className="relative">
                  <View className="absolute left-4 top-3.5 z-10">
                    <Ionicons name="call-outline" size={20} color="#6b7280" />
                  </View>
                  <TextInput
                    className="w-full bg-navy-800/50 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white"
                    placeholder="+1 234 567 890"
                    placeholderTextColor="#4b5563"
                    keyboardType="phone-pad"
                    value={phone}
                    onChangeText={setPhone}
                  />
                </View>
              </View>

              <TouchableOpacity
                onPress={handleSendOtp}
                disabled={loading}
                className="w-full bg-purple-600 rounded-2xl py-4 flex-row items-center justify-center shadow-lg"
                style={{
                  backgroundColor: "#9333ea",
                  shadowColor: "#9333ea",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.5,
                  shadowRadius: 10,
                  elevation: 8,
                }}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <>
                    <Text className="text-white font-bold text-lg mr-2">Send OTP</Text>
                    <Ionicons name="send-outline" size={18} color="white" />
                  </>
                )}
              </TouchableOpacity>
            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AnimatedBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 60 },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.05)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
  },
  header: { alignItems: "center", marginBottom: 40 },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(168,85,247,0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  title: { fontSize: 28, fontWeight: "800", color: "#fff", marginBottom: 10 },
  subtitle: { fontSize: 16, color: "rgba(255,255,255,0.5)", textAlign: "center" },
  form: { width: "100%" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 60,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    marginBottom: 24,
  },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, color: "#fff", fontSize: 16 },
  buttonWrapper: { borderRadius: 16, overflow: "hidden shadow-lg" },
  button: { height: 60, alignItems: "center", justifyContent: "center" },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "700" },
});
