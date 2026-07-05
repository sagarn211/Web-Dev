import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
  SafeAreaView,
  Platform
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { useAuth } from "../context/AuthContext";
import { getMe } from "../api/userService";
import AnimatedBackground from "../components/AnimatedBackground";

export default function ProfileScreen({ navigation }) {
  const { logout, user: authUser } = useAuth();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const response = await getMe();
      setUser(response.data.user);
    } catch (error) {
      console.error("Error fetching profile:", error);
      Alert.alert("Error", "Could not load profile data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: logout },
    ]);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: "#0a0a15", justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#a855f7" />
      </View>
    );
  }

  // Fallbacks against mock UI aesthetic
  const displayName = user?.name || "Elena Rostova";
  const displayEmail = user?.phone ? `@${user.phone}` : "@elenarostova";
  const avatarUrl = user?.avatar || "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg";

  return (
    <AnimatedBackground>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView 
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          {/* Header */}
          <View className="px-5 pt-3 mb-6 flex-row items-center justify-between z-10" style={{ paddingTop: Platform.OS === 'android' ? 40 : 12 }}>
             <TouchableOpacity 
                onPress={() => navigation.goBack()}
                className="w-10 h-10 rounded-full bg-[#1c1c24] border border-white/5 flex items-center justify-center shadow-lg"
             >
                <Ionicons name="chevron-back" size={22} color="white" />
             </TouchableOpacity>

             <Text className="text-[18px] font-bold text-white tracking-wide">Profile</Text>

             <TouchableOpacity 
                onPress={() => navigation.navigate("Settings")}
                className="w-10 h-10 rounded-full bg-[#1c1c24] border border-white/5 flex items-center justify-center shadow-lg"
             >
                <Ionicons name="settings-outline" size={20} color="white" />
             </TouchableOpacity>
          </View>

          {/* Profile Summary Section */}
          <Animated.View entering={FadeInDown.delay(100)} className="items-center px-6 mb-8 mt-2">
             <View className="relative mb-5">
                {/* Neon Ring Gradient Border */}
                <LinearGradient 
                   colors={['#b428d4', '#06b6d4']}
                   start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                   style={{ width: 120, height: 120, borderRadius: 60, alignItems: 'center', justifyContent: 'center', padding: 4 }}
                >
                   <View className="w-full h-full bg-[#111114] items-center justify-center overflow-hidden border-4 border-[#111114]" style={{ borderRadius: 56 }}>
                      <Image source={{ uri: avatarUrl }} className="w-full h-full" style={{ borderRadius: 56 }} />
                   </View>
                </LinearGradient>

                {/* Verified Checkmark Badge */}
                <View className="absolute bottom-1 right-2 w-8 h-8 rounded-full bg-[#111114] flex items-center justify-center border-2 border-[#111114] shadow-[0_0_10px_rgba(6,182,212,0.6)]">
                   <View className="w-6 h-6 rounded-full bg-[#06b6d4]/20 flex items-center justify-center">
                      <Ionicons name="checkmark" size={14} color="#22d3ee" />
                   </View>
                </View>
             </View>

             <Text className="text-[28px] font-extrabold text-white mb-1 tracking-tight">{displayName}</Text>
             <Text className="text-[14px] text-gray-400 font-medium mb-4">{displayEmail}</Text>

             <Text className="text-[14px] text-gray-300 text-center leading-6 px-4">
                Digital creator & UI designer. Exploring the intersection of art and technology. 🎨✨ Let's build something amazing together.
             </Text>
          </Animated.View>

          {/* Edit Profile & Share Buttons */}
          <Animated.View entering={FadeInDown.delay(200)} className="flex-row items-center justify-center gap-3 px-6 mb-10">
             <TouchableOpacity className="flex-1 shadow-[0_10px_25px_rgba(180,40,212,0.3)] border border-pink-500/20" style={{ borderRadius: 16, overflow: 'hidden' }}>
                <LinearGradient 
                   colors={['#b428d4', '#06b6d4']}
                   start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                   style={{ paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}
                >
                   <Text className="text-white text-[15px] font-bold tracking-wide">Edit Profile</Text>
                </LinearGradient>
             </TouchableOpacity>

             <TouchableOpacity className="w-[50px] h-[50px] bg-[#1c1c24] border border-white/5 flex items-center justify-center shadow-lg active:bg-white/10 transition-colors" style={{ borderRadius: 16 }}>
                <Ionicons name="share-social" size={20} color="white" />
             </TouchableOpacity>
          </Animated.View>

          {/* Statistics Grid */}
          <Animated.View entering={FadeInDown.delay(300)} className="flex-row gap-3 px-6 mb-10">
             {/* Stat 1 */}
             <TouchableOpacity className="flex-1 bg-[#1c1c24]/80 border border-white/5 rounded-3xl p-5 items-center justify-center hover:bg-white/10 transition-all">
                <Text className="text-white text-[24px] font-extrabold mb-1">142</Text>
                <Text className="text-gray-400 text-[11px] text-center font-semibold leading-4 uppercase tracking-wide">Events{'\n'}Joined</Text>
             </TouchableOpacity>
             
             {/* Stat 2 */}
             <TouchableOpacity className="flex-1 bg-[#1c1c24]/80 border border-white/5 rounded-3xl p-5 items-center justify-center hover:bg-white/10 transition-all">
                <Text className="text-white text-[24px] font-extrabold mb-1">89</Text>
                <Text className="text-gray-400 text-[11px] text-center font-semibold leading-4 uppercase tracking-wide">Events{'\n'}Attended</Text>
             </TouchableOpacity>

             {/* Stat 3 */}
             <TouchableOpacity className="flex-1 bg-[#1c1c24]/80 border border-white/5 rounded-3xl p-5 items-center justify-center hover:bg-white/10 transition-all">
                <View className="flex-row items-center justify-center gap-1 mb-1">
                   <Text className="text-white text-[24px] font-extrabold">4.9</Text>
                   <Ionicons name="star" size={12} color="#facc15" />
                </View>
                <Text className="text-gray-400 text-[11px] text-center font-semibold leading-4 uppercase tracking-wide">User{'\n'}Rating</Text>
             </TouchableOpacity>
          </Animated.View>

          {/* Achievements Slider */}
          <Animated.View entering={FadeInUp.delay(400)} className="mb-10">
             <View className="flex-row items-center justify-between px-6 mb-4">
                <Text className="text-[18px] font-bold text-white tracking-wide">Achievements</Text>
                <TouchableOpacity onPress={() => navigation.navigate("Credibility")}>
                   <Text className="text-[13px] font-bold text-[#22d3ee]">View All</Text>
                </TouchableOpacity>
             </View>

             <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 24, gap: 16 }}
             >
                {/* Badge 1 */}
                <TouchableOpacity className="w-[140px] bg-[#1c1c24]/80 border border-purple-500/30 rounded-[24px] p-5 items-center justify-center shadow-[0_4px_20px_rgba(168,85,247,0.15)]">
                   <View className="w-12 h-12 rounded-2xl bg-purple-500/20 items-center justify-center mb-3">
                      <Text className="text-[20px]">⭐</Text>
                   </View>
                   <Text className="text-white text-[13px] font-bold text-center mb-0.5" numberOfLines={1}>Trusted Buddy</Text>
                   <Text className="text-gray-400 text-[10px] text-center">Top 5% reliable</Text>
                </TouchableOpacity>

                {/* Badge 2 */}
                <TouchableOpacity className="w-[140px] bg-[#1c1c24]/80 border border-cyan-500/30 rounded-[24px] p-5 items-center justify-center shadow-[0_4px_20px_rgba(6,182,212,0.15)]">
                   <View className="w-12 h-12 rounded-2xl bg-cyan-500/20 items-center justify-center mb-3">
                      <Ionicons name="checkmark" size={24} color="#22d3ee" />
                   </View>
                   <Text className="text-white text-[13px] font-bold text-center mb-0.5" numberOfLines={1}>Verified ID</Text>
                   <Text className="text-gray-400 text-[10px] text-center">Identity confirmed</Text>
                </TouchableOpacity>

                {/* Badge 3 */}
                <TouchableOpacity className="w-[140px] bg-[#1c1c24]/80 border border-pink-500/30 rounded-[24px] p-5 items-center justify-center shadow-[0_4px_20px_rgba(236,72,153,0.15)]">
                   <View className="w-12 h-12 rounded-2xl bg-pink-500/20 items-center justify-center mb-3">
                      <Text className="text-[20px]">🔥</Text>
                   </View>
                   <Text className="text-white text-[13px] font-bold text-center mb-0.5" numberOfLines={1}>Active User</Text>
                   <Text className="text-gray-400 text-[10px] text-center">30 day streak</Text>
                </TouchableOpacity>
             </ScrollView>
          </Animated.View>

          {/* Recent Activity */}
          <Animated.View entering={FadeInUp.delay(500)} className="px-6 mb-10">
             <Text className="text-[18px] font-bold text-white tracking-wide mb-4">Recent Activity</Text>
             <View className="gap-3">
                {/* Activity 1 */}
                <TouchableOpacity className="bg-[#1c1c24]/80 border border-white/5 rounded-2xl p-4 flex-row items-center gap-4">
                   <View className="w-[45px] h-[45px] rounded-xl bg-purple-500/20 items-center justify-center">
                      <FontAwesome5 name="music" size={16} color="#c084fc" />
                   </View>
                   <View className="flex-1 justify-center">
                      <Text className="text-white text-[14px] font-bold mb-0.5" numberOfLines={1}>Neon Nights Festival</Text>
                      <Text className="text-gray-400 text-[11px]" numberOfLines={1}>Joined as attendee • Tomorrow, 9 PM</Text>
                   </View>
                   <Text className="text-gray-500 text-[10px] font-semibold">2h ago</Text>
                </TouchableOpacity>

                {/* Activity 2 */}
                <TouchableOpacity className="bg-[#1ca]/80 border border-white/5 rounded-2xl p-4 flex-row items-center gap-4" style={{ backgroundColor: 'rgba(28, 28, 36, 0.8)' }}>
                   <View className="w-[45px] h-[45px] rounded-xl bg-cyan-500/20 items-center justify-center">
                      <FontAwesome5 name="paint-brush" size={16} color="#22d3ee" />
                   </View>
                   <View className="flex-1 justify-center">
                      <Text className="text-white text-[14px] font-bold mb-0.5" numberOfLines={1}>Digital Art Workshop</Text>
                      <Text className="text-gray-400 text-[11px]" numberOfLines={1}>Hosted event • Completed</Text>
                   </View>
                   <Text className="text-gray-500 text-[10px] font-semibold">2d ago</Text>
                </TouchableOpacity>
             </View>
          </Animated.View>

          {/* Personal Details Section */}
          <Animated.View entering={FadeInUp.delay(600)} className="px-6 mb-10">
             <Text className="text-[18px] font-bold text-white tracking-wide mb-4">Personal Details</Text>
             <View className="bg-[#1c1c24]/80 border border-white/5 rounded-[24px] overflow-hidden">
                <View className="p-4 border-b border-white/5 flex-col">
                   <Text className="text-gray-400 text-[12px] font-semibold tracking-wide mb-1">Location</Text>
                   <Text className="text-white text-[14px] font-bold">Los Angeles, CA</Text>
                </View>
                <View className="p-4 border-b border-white/5 flex-col">
                   <Text className="text-gray-400 text-[12px] font-semibold tracking-wide mb-1">Joined</Text>
                   <Text className="text-white text-[14px] font-bold">October 2023</Text>
                </View>
                <View className="p-4 flex-col">
                   <Text className="text-gray-400 text-[12px] font-semibold tracking-wide mb-2">Interests</Text>
                   <View className="flex-row flex-wrap gap-2">
                      <View className="px-3 py-1.5 rounded-full bg-white/10 border border-white/5">
                         <Text className="text-white text-[11px] font-bold tracking-wide">Design</Text>
                      </View>
                      <View className="px-3 py-1.5 rounded-full bg-white/10 border border-white/5">
                         <Text className="text-white text-[11px] font-bold tracking-wide">Music</Text>
                      </View>
                      <View className="px-3 py-1.5 rounded-full bg-white/10 border border-white/5">
                         <Text className="text-white text-[11px] font-bold tracking-wide">Tech</Text>
                      </View>
                   </View>
                </View>
             </View>
          </Animated.View>

        </ScrollView>
      </SafeAreaView>
    </AnimatedBackground>
  );
}
