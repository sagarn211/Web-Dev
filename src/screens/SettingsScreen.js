import React, { useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
  Platform,
  Alert
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Animated, { 
  FadeInDown, 
  FadeInUp, 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  Easing
} from "react-native-reanimated";
import { useAuth } from "../context/AuthContext";
import AnimatedBackground from "../components/AnimatedBackground";

const SETTINGS_OPTIONS = [
  {
    id: "edit",
    title: "Edit Profile",
    icon: "user",
    iconFamily: "FontAwesome5",
    color: "#a855f7", // neon-purple
    bg: "rgba(168, 85, 247, 0.2)",
    shadow: "rgba(168, 85, 247, 0.4)",
  },
  {
    id: "privacy",
    title: "Privacy",
    icon: "shield-halved",
    iconFamily: "FontAwesome5",
    color: "#3b82f6", // neon-blue
    bg: "rgba(59, 130, 246, 0.2)",
    shadow: "rgba(59, 130, 246, 0.4)",
  },
  {
    id: "notifications",
    title: "Notifications",
    icon: "bell",
    iconFamily: "FontAwesome5",
    color: "#ec4899", // neon-pink
    bg: "rgba(236, 72, 153, 0.2)",
    shadow: "rgba(236, 72, 153, 0.4)",
    hasBadge: true,
  },
  {
    id: "preferences",
    title: "Preferences",
    icon: "sliders-h",
    iconFamily: "FontAwesome5",
    color: "#9ca3af", // gray
    bg: "rgba(156, 163, 175, 0.2)",
    shadow: "rgba(156, 163, 175, 0.2)",
  },
];

export default function SettingsScreen({ navigation }) {
  const { logout, user } = useAuth();
  
  // Floating animation for profile card
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withRepeat(
      withSequence(
        withTiming(-5, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
  }, []);

  const animatedProfileStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to exit?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: logout },
    ]);
  };

  return (
    <AnimatedBackground>
      <SafeAreaView style={{ flex: 1 }}>
        <View className="flex-1 px-6">
          
          {/* Header */}
          <View className="flex-row items-center justify-between mt-8 mb-10" style={{ paddingTop: Platform.OS === 'android' ? 20 : 0 }}>
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 items-center justify-center"
            >
              <Ionicons name="chevron-back" size={24} color="#d1d5db" />
            </TouchableOpacity>
            <Text className="text-2xl font-bold text-white tracking-wide">Settings</Text>
            <View className="w-12 h-12" /> {/* Spacer */}
          </View>

          <ScrollView 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
          >
            {/* Profile Summary Section */}
            <Animated.View 
              entering={FadeInDown.delay(100)} 
              style={animatedProfileStyle}
              className="mb-10"
            >
              <View className="bg-white/5 border border-white/10 rounded-[30px] p-6 flex-row items-center gap-5 overflow-hidden shadow-2xl">
                {/* Neon Ring Gradient Border */}
                <View className="relative">
                  <LinearGradient 
                    colors={['#b428d4', '#06b6d4']}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                    style={{ width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', padding: 2 }}
                  >
                    <View className="w-full h-full bg-[#111114] items-center justify-center overflow-hidden border-2 border-[#111114]" style={{ borderRadius: 38 }}>
                      <Image 
                        source={{ uri: user?.avatar || "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-4.jpg" }} 
                        className="w-full h-full" 
                        style={{ borderRadius: 38 }} 
                      />
                    </View>
                  </LinearGradient>
                  <View className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-2 border-[#111114] rounded-full" />
                </View>
                
                <View className="flex-1">
                  <Text className="text-xl font-bold text-white mb-1">{user?.name || "Alex Carter"}</Text>
                  <Text className="text-sm text-gray-400">@{user?.name?.toLowerCase().replace(' ', '.') || "alex.carter"}</Text>
                </View>
                
                <TouchableOpacity className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  <MaterialCommunityIcons name="qrcode-scan" size={20} color="#d1d5db" />
                </TouchableOpacity>
              </View>
            </Animated.View>

            {/* Settings List Section */}
            <View className="gap-4">
              {SETTINGS_OPTIONS.map((item, index) => (
                <Animated.View 
                  key={item.id}
                  entering={FadeInDown.delay(200 + index * 100).duration(600)}
                >
                  <TouchableOpacity
                    activeOpacity={0.7}
                    className="bg-white/5 border border-white/10 rounded-3xl p-5 flex-row items-center justify-between"
                  >
                    <View className="flex-row items-center gap-4">
                      {/* Icon Container with Glow */}
                      <View 
                        className="w-12 h-12 rounded-2xl items-center justify-center"
                        style={{ backgroundColor: item.bg }}
                      >
                        <FontAwesome5 name={item.icon} size={20} color={item.color} />
                      </View>
                      <Text className="text-lg font-medium text-gray-200">{item.title}</Text>
                    </View>
                    
                    <View className="flex-row items-center gap-3">
                      {item.hasBadge && (
                         <View 
                            className="w-2 h-2 rounded-full bg-[#ec4899]" 
                            style={{ shadowColor: '#ec4899', shadowOpacity: 0.8, shadowRadius: 4, elevation: 5 }} 
                          />
                      )}
                      <Ionicons name="chevron-forward" size={18} color="#6b7280" />
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>

            {/* Logout Section */}
            <Animated.View 
              entering={FadeInUp.delay(800)} 
              className="mt-12"
            >
              <TouchableOpacity 
                onPress={handleLogout}
                activeOpacity={0.8}
                className="w-full py-5 rounded-3xl bg-white/5 border border-red-500/20 flex-row items-center justify-center gap-3"
              >
                <Ionicons name="log-out-outline" size={22} color="#f43f5e" />
                <Text className="text-red-400 font-bold text-lg">Logout</Text>
              </TouchableOpacity>
              
              <Text className="text-center text-[10px] text-gray-600 mt-8 font-bold tracking-[3px] uppercase">
                Version 2.4.1
              </Text>
            </Animated.View>

          </ScrollView>
        </View>
      </SafeAreaView>
    </AnimatedBackground>
  );
}
