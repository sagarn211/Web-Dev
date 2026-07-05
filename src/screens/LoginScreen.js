import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import Animated, { FadeInDown } from "react-native-reanimated";
import { sendOtp } from "../api/authService";
import AnimatedBackground from "../components/AnimatedBackground";

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    if (!phone || phone.length < 10) {
      Alert.alert("Error", "Please enter a valid phone number");
      return;
    }

    setLoading(true);
    try {
      const response = await sendOtp(phone);
      if (response.data.success) {
        navigation.navigate("OtpVerify", { phone });
      } else {
        Alert.alert("Error", response.data.message || "Failed to send OTP");
      }
    } catch (error) {
      console.error(error);
      Alert.alert(
        "Error",
        error.response?.data?.message || "Something went wrong. Please try again."
      );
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
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }} 
          className="px-6"
          keyboardShouldPersistTaps="handled"
        >
          {/* Illustration Section */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(800)}
            className="h-[40vh] items-center justify-center -mt-5"
          >
            <View className="relative w-72 h-72 items-center justify-center">
              <View 
                className="absolute w-60 h-60 bg-purple-500/30 rounded-full blur-[80px]" 
                style={{ opacity: 0.6 }}
              />
              <Image
                source={{
                  uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/6570e26536-4c8d3ab0891e6d889412.png",
                }}
                className="w-full h-full"
                resizeMode="contain"
              />
            </View>
          </Animated.View>

          {/* Form Section */}
          <View className="flex-1 -mt-10">
            <Animated.View
              entering={FadeInDown.delay(400).duration(800)}
              className="mb-10 items-center"
            >
              <Text className="text-4xl font-extrabold text-white tracking-tight mb-2">
                Event<Text className="text-purple-400">Buddy</Text>
              </Text>
              <Text className="text-gray-300 text-lg font-medium opacity-80">
                Premium Event Management
              </Text>
            </Animated.View>

            <Animated.View
              entering={FadeInDown.delay(600).duration(800)}
              className="bg-white/5 border border-white/10 rounded-[40px] p-8 shadow-2xl backdrop-blur-xl"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
            >
              <View className="items-center mb-8">
                <View className="w-16 h-16 bg-purple-500/20 rounded-2xl items-center justify-center mb-4 border border-purple-500/30">
                  <Ionicons name="phone-portrait-outline" size={32} color="#c084fc" />
                </View>
                <Text className="text-2xl font-bold text-white mb-2 text-center">Login with Phone</Text>
                <Text className="text-gray-400 text-center text-sm leading-5">
                  We'll send a 6-digit verification code to your number
                </Text>
              </View>

              {/* Phone Field */}
              <View className="space-y-3 mb-8">
                <Text className="text-xs font-semibold text-purple-300 uppercase tracking-widest ml-1">
                  Phone Number
                </Text>
                <View className="relative">
                  <View className="absolute left-5 top-[18px] z-10">
                    <Ionicons name="call-outline" size={20} color="#9ca3af" />
                  </View>
                  <TextInput
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-4 text-white text-lg font-semibold"
                    placeholder="+91 2345678901"
                    placeholderTextColor="#4b5563"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              {/* Send OTP Button */}
              <TouchableOpacity
                onPress={handleSendOtp}
                disabled={loading}
                activeOpacity={0.8}
                className="w-full rounded-2xl overflow-hidden shadow-xl"
                style={{
                  elevation: 10,
                  shadowColor: "#9333ea",
                  shadowOffset: { width: 0, height: 10 },
                  shadowOpacity: 0.4,
                  shadowRadius: 15,
                }}
              >
                <View 
                  className="py-5 flex-row items-center justify-center bg-purple-600"
                  style={{ backgroundColor: "#9333ea" }}
                >
                  <Text className="text-white font-bold text-xl tracking-tight">
                    {loading ? "Sending..." : "Get OTP Code"}
                  </Text>
                  {!loading && (
                    <View className="ml-2 bg-white/20 rounded-full p-1">
                      <Ionicons name="arrow-forward" size={18} color="white" />
                    </View>
                  )}
                  {loading && <ActivityIndicator color="white" className="ml-3" size="small" />}
                </View>
              </TouchableOpacity>
            </Animated.View>

            <View className="mt-12 mb-8 items-center">
              <Text className="text-[10px] text-gray-500 text-center uppercase tracking-widest leading-4 px-10">
                By continuing, you agree to our{"\n"}
                <Text className="text-purple-400/80 font-bold">Terms of Service</Text> and <Text className="text-purple-400/80 font-bold">Privacy Policy</Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AnimatedBackground>
  );
}
