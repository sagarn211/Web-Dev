import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  SafeAreaView,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Animated, { FadeInDown, FadeInUp, FadeInRight } from "react-native-reanimated";
import LinearGradient from "react-native-linear-gradient";
import { useAuth } from "../context/AuthContext";
import AnimatedBackground from "../components/AnimatedBackground";

const { width } = Dimensions.get("window");

const CATEGORIES = [
  { id: "movie", label: "Movie", icon: "film", activeColor: "#a855f7" },
  { id: "cafe", label: "Café", icon: "coffee", activeColor: "#fb923c" },
  { id: "event", label: "Event", icon: "ticket-alt", activeColor: "#3b82f6" },
  { id: "sport", label: "Sport", icon: "running", activeColor: "#4ade80" },
];

const TIME_FILTERS = ["Now", "1 Hour", "Tonight"];

export default function FindBuddyScreen({ navigation }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("Now");
  const [activeCategory, setActiveCategory] = useState("movie");

  return (
    <AnimatedBackground>
      <SafeAreaView className="flex-1">
        <ScrollView 
          className="flex-1" 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 220 }}
        >
          {/* Header */}
          <View className="px-6 flex-row items-center justify-between mt-8 mb-8">
            <View className="flex-row items-center">
              <Text className="text-3xl font-extrabold text-white mr-2 tracking-tight">Find Your Vibe</Text>
              <Text className="text-2xl">👀</Text>
            </View>
            <TouchableOpacity className="w-12 h-12 items-center justify-center rounded-full bg-[#1a1a2e] border border-white/5">
              <Ionicons name="notifications" size={22} color="white" />
              <View className="absolute top-3 right-3 w-2.5 h-2.5 bg-pink-500 rounded-full border-2 border-[#1a1a2e]" />
            </TouchableOpacity>
          </View>

          {/* Category Filters */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            className="px-6 mb-8"
            contentContainerStyle={{ paddingRight: 40, gap: 12 }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setActiveCategory(cat.id)}
                  className={`flex-row items-center px-6 py-4 rounded-3xl border ${
                    isActive ? 'bg-purple-600/20 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]' : 'bg-[#1a1a2e] border-white/5'
                  }`}
                  style={{ minWidth: 100, justifyContent: 'center' }}
                >
                  <FontAwesome5 name={cat.icon} size={16} color={isActive ? "white" : cat.activeColor} className="mr-2" />
                  <Text className={`font-bold text-base ${isActive ? 'text-white' : 'text-white'}`}>{cat.label}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Time Filter Tabs */}
          <View className="px-6 mb-8">
            <View className="flex-row bg-[#1a1a2e] rounded-3xl p-1.5 border border-white/5">
              {TIME_FILTERS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <TouchableOpacity
                    key={tab}
                    onPress={() => setActiveTab(tab)}
                    className={`flex-1 py-3.5 rounded-2xl items-center ${
                      isActive ? 'bg-[#2a2a4a] border border-white/10 shadow-lg' : ''
                    }`}
                  >
                    <Text className={`font-bold ${isActive ? 'text-white' : 'text-gray-400'}`}>{tab}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Location Area Card */}
          <Animated.View entering={FadeInDown.delay(200)} className="px-6 mb-8">
            <TouchableOpacity className="bg-[#1a1a2e] border border-white/5 rounded-[40px] py-12 items-center justify-center">
              <View className="w-14 h-14 bg-blue-600/20 rounded-full items-center justify-center mb-5 border border-blue-500/30">
                <Ionicons name="location" size={28} color="#60a5fa" />
              </View>
              <Text className="text-white font-bold text-base">
                Downtown Area <Text className="text-gray-400 font-normal ml-1">• 2km radius</Text>
              </Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Event Result Card */}
          <Animated.View entering={FadeInUp.delay(400)} className="px-6 mb-32">
            <TouchableOpacity 
              activeOpacity={0.9}
              className="bg-[#1a1a2e] border border-white/5 rounded-[40px] p-7 shadow-2xl overflow-hidden"
            >
              <View className="flex-row items-center justify-between mb-5">
                <View className="flex-row items-center gap-4">
                  <View className="px-4 py-1.5 bg-[#2d1b4e] rounded-xl border border-purple-500/30">
                    <Text className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">Movie</Text>
                  </View>
                  <View className="flex-row items-center gap-1.5">
                    <Ionicons name="time-outline" size={16} color="#9ca3af" />
                    <Text className="text-sm text-gray-400">In 30 mins</Text>
                  </View>
                </View>
                <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full bg-white/5">
                  <Ionicons name="ellipsis-horizontal" size={22} color="#9ca3af" />
                </TouchableOpacity>
              </View>

              <Text className="text-[28px] font-extrabold text-white mb-2 tracking-tight">Dune: Part Two</Text>
              
              <View className="flex-row items-center gap-2 mb-6">
                <Ionicons name="navigate-outline" size={16} color="#9ca3af" />
                <Text className="text-sm text-gray-400">1.2 km away <Text className="text-gray-500 mr-2">•</Text> AMC Loews</Text>
              </View>

              <Text className="text-white/80 text-base leading-7 mb-8" numberOfLines={3}>
                Looking for 2 more people to join me and Alex for the 8 PM showing. We already have ticke...
              </Text>

              <View className="h-[1px] bg-white/5 mb-6" />

              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <View className="flex-row">
                    <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg" }} className="w-11 h-11 rounded-full border-2 border-[#1a1a2e]" />
                    <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg" }} className="w-11 h-11 rounded-full border-2 border-[#1a1a2e] -ml-4" />
                    <View className="w-11 h-11 rounded-full bg-[#2a2a4a] border-2 border-[#1a1a2e] -ml-4 items-center justify-center">
                      <Text className="text-white text-xs font-bold">+1</Text>
                    </View>
                  </View>
                </View>
                
                <View className="flex-row items-center gap-3">
                  <TouchableOpacity className="w-11 h-11 rounded-full bg-[#1e1e10] items-center justify-center">
                    <Ionicons name="star" size={20} color="#facc15" />
                  </TouchableOpacity>
                  <TouchableOpacity className="w-11 h-11 rounded-full bg-[#0d2a1a] items-center justify-center">
                    <Ionicons name="checkmark" size={24} color="#4ade80" />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>

      {/* Main Action Button */}
      <View className="absolute bottom-[105px] left-6 right-6">
        <TouchableOpacity activeOpacity={0.9} className="rounded-[25px] overflow-hidden shadow-[0_20px_40px_rgba(236,72,153,0.3)] border border-pink-500/30">
          <LinearGradient
            colors={['#b428d4', '#f13f8d']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="py-[22px] flex-row items-center justify-center"
          >
            <Text className="text-white text-xl font-bold mr-3 tracking-wide">Find Buddy</Text>
            <Text className="text-xl">🚀</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </AnimatedBackground>
  );
}
