import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  Image,
  Dimensions,
  FlatList,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Animated, { FadeInDown, FadeInUp, FadeInRight } from "react-native-reanimated";
import { useAuth } from "../context/AuthContext";
import { getPlans } from "../api/planService";
import AnimatedBackground from "../components/AnimatedBackground";

const { width } = Dimensions.get("window");

const APP_QUICK_ACTIONS = [
  {
    id: "find",
    title: "Find Buddy",
    subtitle: "Match with someone",
    icon: "bullseye",
    colors: ["#a855f7", "#3b82f6"],
    shadow: "rgba(168, 85, 247, 0.4)",
    target: "Buddies"
  },
  {
    id: "create",
    title: "Create Plan",
    subtitle: "Start something new",
    icon: "plus",
    colors: ["#ec4899", "#a855f7"],
    shadow: "rgba(236, 72, 153, 0.4)",
    target: "CreatePlan"
  },
  {
    id: "browse",
    title: "Browse Events",
    subtitle: "See what's happening",
    icon: "ticket-alt",
    colors: ["#3b82f6", "#22d3ee"],
    shadow: "rgba(59, 130, 246, 0.4)",
    target: "Map"
  },
];

const TRENDING = [
  { id: "music", label: "Live Music", count: "32 events", icon: "music", bg: "rgba(249, 115, 22, 0.2)", color: "#f97316" },
  { id: "food", label: "Food Crawl", count: "18 events", icon: "utensils", bg: "rgba(34, 197, 94, 0.2)", color: "#22c55e" },
  { id: "fitness", label: "Fitness", count: "25 events", icon: "dumbbell", bg: "rgba(168, 85, 247, 0.2)", color: "#a855f7" },
  { id: "art", label: "Art & Culture", count: "12 events", icon: "palette", bg: "rgba(6, 182, 212, 0.2)", color: "#06b6d4" },
];

const MOCK_PLANS = [
  {
    _id: "mock1",
    title: "Coffee & Chill ☕",
    category: "cafe",
    dateTime: new Date().toISOString(),
    location: { address: "Starbucks, MG Road" },
    maxPeople: 4,
    participants: ["mock_u1"],
    creator: { name: "Sarah Kim", avatar: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg" },
    description: "Looking for someone to grab coffee with and chat about tech!",
  },
  {
    _id: "mock2",
    title: "Dune: Part Two Watch Party",
    category: "movie",
    dateTime: new Date().toISOString(),
    location: { address: "AMC Loews Lincoln Square, 1998 Broadway" },
    maxPeople: 8,
    participants: ["mock_u1", "mock_u2", "mock_u3"],
    creator: { name: "Alex Chen", avatar: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg" },
    description: "Looking for movie lovers to join! We have premium seats in row G. Popcorn and drinks on me! 🍿",
  }
];

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPlans = async () => {
    try {
      const response = await getPlans();
      setPlans(response.data.plans || []);
    } catch (error) {
      console.error("Error fetching plans:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchPlans();
  };

  const renderHeader = () => (
    <View className="px-6 pt-6 pb-4">
      <View className="flex-row items-center justify-between mb-6">
        <View className="flex-row items-center gap-3">
          <View className="relative">
            <Image
              source={{ uri: user?.avatar || "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg" }}
              className="w-12 h-12 rounded-full border-2 border-purple-500/50"
            />
            <View className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0a0a1a]" />
          </View>
          <View>
            <Text className="text-2xl font-bold text-white">Hey {user?.name?.split(' ')[0] || "Friend"} 👋</Text>
            <Text className="text-sm text-gray-400">What's the plan today?</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("Notifications")} className="w-11 h-11 items-center justify-center rounded-xl bg-white/5 border border-white/10 relative">
          <Ionicons name="notifications" size={20} color="#d1d5db" />
          <View className="absolute top-3 right-3 w-2.5 h-2.5 bg-pink-500 rounded-full border-2 border-[#0a0a1a]" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderQuickActions = () => (
    <View className="px-6 mb-8">
      <Text className="text-lg font-semibold text-white mb-4">Quick Actions</Text>
      <View className="gap-4">
        {APP_QUICK_ACTIONS.map((action, index) => (
          <Animated.View key={action.id} entering={FadeInDown.delay(index * 100).duration(600)}>
            <TouchableOpacity
              onPress={() => {
                console.log('Action Pressed:', action.id, 'Target:', action.target);
                if (action.target === "Map") {
                  // Navigate to Map which is outside MainTabs
                  navigation.getParent()?.navigate("Map");
                } else if (action.target) {
                  navigation.navigate(action.target);
                }
              }}
              activeOpacity={0.9}
              className="bg-white/5 border border-white/10 rounded-[30px] p-6 flex-row items-center justify-between"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.03)" }}
            >
              <View className="flex-row items-center gap-4">
                <LinearGradient
                  colors={action.colors}
                  className="w-14 h-14 rounded-2xl items-center justify-center"
                  style={{ shadowColor: action.shadow, shadowOpacity: 0.4, shadowRadius: 10, elevation: 5 }}
                >
                  <FontAwesome5 name={action.icon} size={24} color="white" />
                </LinearGradient>
                <View>
                  <Text className="text-lg font-semibold text-white">{action.title}</Text>
                  <Text className="text-sm text-gray-400">{action.subtitle}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#6b7280" />
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>
    </View>
  );

  const renderNearbyPlans = () => (
    <View className="mb-8">
      <View className="px-6 flex-row items-center justify-between mb-4">
        <Text className="text-lg font-semibold text-white">Nearby Plans</Text>
        <TouchableOpacity onPress={() => navigation.getParent()?.navigate("Map")}>
          <Text className="text-sm text-purple-400 font-medium">See All</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="small" color="#a855f7" className="mt-4" />
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={plans.length > 0 ? plans : MOCK_PLANS} // Use realistic mock data
          keyExtractor={(item, index) => item._id || index.toString()}
          contentContainerStyle={{ paddingHorizontal: 24, gap: 16 }}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInRight.delay(index * 200).duration(800)}>
              <TouchableOpacity
                onPress={() => item._id && navigation.navigate("PlanDetail", { plan: item })}

                activeOpacity={0.9}
                className="bg-white/5 border border-white/10 rounded-[35px] p-5"
                style={{ width: width * 0.75, backgroundColor: "rgba(255, 255, 255, 0.03)" }}
              >
                <View className="flex-row items-start justify-between mb-4">
                  <View className="flex-row items-center gap-2">
                    <View className="w-2 h-2 bg-green-500 rounded-full" />
                    <Text className="text-xs text-gray-400">Live now</Text>
                  </View>
                  <View className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                    <Text className="text-xs text-purple-400 font-bold">2.3 km</Text>
                  </View>
                </View>

                <Text className="text-lg font-bold text-white mb-1" numberOfLines={1}>
                  {item.title || "Coffee & Chill ☕"}
                </Text>
                <Text className="text-sm text-gray-400 mb-4" numberOfLines={1}>
                  {item.location?.address || "Starbucks, MG Road"}
                </Text>

                <View className="flex-row items-center gap-2">
                  <Ionicons name="time-outline" size={16} color="#60a5fa" />
                  <Text className="text-sm text-gray-300">2:00 PM - 4:00 PM</Text>
                </View>

                <View className="flex-row items-center justify-between mt-4 pt-4 border-t border-white/10">
                  <View className="flex-row">
                    <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg" }} className="w-8 h-8 rounded-full border-2 border-[#0a0a1a]" />
                    <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg" }} className="w-8 h-8 rounded-full border-2 border-[#0a0a1a] -ml-3" />
                    <View className="w-8 h-8 rounded-full bg-purple-500/30 border-2 border-[#0a0a1a] -ml-3 items-center justify-center">
                      <Text className="text-[10px] text-white font-bold">+5</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => item._id && navigation.navigate("PlanDetail", { plan: item })} className="rounded-xl overflow-hidden">
                    <LinearGradient
                      colors={['#a855f7', '#3b82f6']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      className="px-4 py-2"
                    >
                      <Text className="text-white font-bold text-sm">Join</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </Animated.View>
          )}
        />
      )}
    </View>
  );

  const renderTrending = () => (
    <View className="px-6 mb-10">
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-lg font-semibold text-white">Trending Now 🔥</Text>
        <TouchableOpacity onPress={() => navigation.getParent()?.navigate("Map")}>
          <Text className="text-sm text-pink-400 font-medium">Explore</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row flex-wrap -mx-2">
        {TRENDING.map((item, index) => (
          <View key={item.id} className="w-1/2 px-2 pb-4">
            <Animated.View entering={FadeInDown.delay(index * 100).duration(600)}>
              <TouchableOpacity
                activeOpacity={0.8}
                className="bg-white/5 border border-white/10 rounded-2xl p-4"
              >
                <View
                  className="w-12 h-12 rounded-xl items-center justify-center mb-3"
                  style={{ backgroundColor: item.bg }}
                >
                  <FontAwesome5 name={item.icon} size={20} color={item.color} />
                </View>
                <Text className="font-bold text-white mb-1">{item.label}</Text>
                <Text className="text-xs text-gray-500">{item.count}</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <AnimatedBackground>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#a855f7" />
          }
        >
          {renderHeader()}
          {renderQuickActions()}
          {renderNearbyPlans()}
          {renderTrending()}
        </ScrollView>
      </SafeAreaView>
    </AnimatedBackground>
  );
}
