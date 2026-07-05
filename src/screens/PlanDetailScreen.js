import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const { height } = Dimensions.get("window");

const CATEGORY_STYLES = {
  movie: { label: "Movie", emoji: "🎬", color: "#d946ef", bg: "bg-[#d946ef]/20", text: "text-[#d946ef]", border: "border-[#d946ef]/30" },
  cafe: { label: "Café", emoji: "☕", color: "#6b7280", bg: "bg-gray-500/20", text: "text-gray-400", border: "border-gray-500/30" },
  event: { label: "Event", emoji: "🎉", color: "#ec4899", bg: "bg-[#ec4899]/20", text: "text-[#ec4899]", border: "border-[#ec4899]/30" },
  gaming: { label: "Gaming", emoji: "🎮", color: "#06b6d4", bg: "bg-[#06b6d4]/20", text: "text-[#06b6d4]", border: "border-[#06b6d4]/30" },
  food: { label: "Food", emoji: "🍕", color: "#eab308", bg: "bg-[#eab308]/20", text: "text-[#eab308]", border: "border-[#eab308]/30" },
  sports: { label: "Sports", emoji: "🏃", color: "#3b82f6", bg: "bg-[#3b82f6]/20", text: "text-[#3b82f6]", border: "border-[#3b82f6]/30" },
};

export default function PlanDetailScreen({ route, navigation }) {
  const { plan } = route.params;

  // Fallbacks for data mapping
  const categoryData = CATEGORY_STYLES[plan.category?.toLowerCase()] || CATEGORY_STYLES.event;
  const planDate = new Date(plan.dateTime);
  const isToday = planDate.toDateString() === new Date().toDateString();
  const dateStr = isToday ? "Today" : planDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const timeStr = planDate.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const participantsCount = plan.participants?.length || 1;
  const maxPeople = plan.maxPeople || 4;
  const spotsLeft = Math.max(0, maxPeople - participantsCount);

  return (
    <View className="flex-1 bg-[#111114]">
      {/* Background Ambience Blurs */}
      <View className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-purple-600/10 rounded-full blur-[80px]" />
      <View className="absolute bottom-[20%] right-[-10%] w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]" />
      <View className="absolute top-[40%] right-[-5%] w-48 h-48 bg-pink-600/10 rounded-full blur-[60px]" />
      <View className="absolute top-[60%] left-[-10%] w-56 h-56 bg-cyan-600/10 rounded-full blur-[70px]" />

      {/* Header */}
      <View className="px-6 pt-14 pb-4 z-20 flex-row justify-between items-center">
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          className="w-10 h-10 rounded-full bg-[#1c1c24] border border-white/5 flex items-center justify-center transform transition-all active:bg-white/10"
        >
          <Ionicons name="arrow-back" size={20} color="#d1d5db" />
        </TouchableOpacity>
        <TouchableOpacity className="w-10 h-10 rounded-full bg-[#1c1c24] border border-white/5 flex items-center justify-center transform transition-all active:bg-white/10">
          <Ionicons name="share-social" size={20} color="#d1d5db" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        className="flex-1 px-6 pb-32" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Main Hero Card */}
        <Animated.View entering={FadeInDown.delay(100)} className="bg-[#181820] rounded-[28px] p-6 mb-5 border border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.15)] overflow-hidden relative">
          <View className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[40px]" />

          <View className="flex-row items-center gap-2 mb-3 z-10">
            <View className={`w-12 h-12 rounded-[16px] flex items-center justify-center shadow-[0_0_15px_rgba(217,70,239,0.3)] bg-gradient-to-r from-[#d946ef] to-[#a855f7]`}>
              <LinearGradient colors={['#ec4899', '#8b5cf6']} className="w-full h-full rounded-[16px] items-center justify-center">
                 <Text className="text-2xl">{categoryData.emoji}</Text>
              </LinearGradient>
            </View>
            <View className={`px-3 py-1 rounded-full ${categoryData.bg} border ${categoryData.border}`}>
              <Text className={`text-[11px] font-bold ${categoryData.text}`}>{categoryData.label}</Text>
            </View>
          </View>

          <Text className="text-[22px] font-bold text-white mb-5 leading-8 tracking-tight z-10">
            {plan.title || "Untitled Plan"}
          </Text>

          <View className="flex-col gap-4 z-10">
            {/* Time */}
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-xl bg-blue-600/20 items-center justify-center">
                <Ionicons name="time-outline" size={18} color="#60a5fa" />
              </View>
              <View>
                <Text className="text-[11px] text-gray-400">{dateStr}</Text>
                <Text className="text-[14px] font-bold text-white">{timeStr}</Text>
              </View>
            </View>
            
            {/* Location */}
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-xl bg-cyan-500/20 items-center justify-center">
                <Ionicons name="location-outline" size={18} color="#22d3ee" />
              </View>
              <View className="flex-1">
                <Text className="text-[14px] font-bold text-white" numberOfLines={1}>
                  {plan.location?.address?.split(',')[0] || "No Location Info"}
                </Text>
                <Text className="text-[11px] text-gray-400" numberOfLines={1}>
                  {plan.location?.address || "Address unavailable"}
                </Text>
              </View>
            </View>

            {/* People Status */}
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-xl bg-pink-500/20 items-center justify-center">
                <Ionicons name="people-outline" size={18} color="#f472b6" />
              </View>
              <View>
                <Text className="text-[14px] font-bold text-white">{participantsCount} / {maxPeople} Joined</Text>
                <Text className="text-[11px] text-gray-400">{spotsLeft > 0 ? `${spotsLeft} spots left` : 'Plan represents fully booked'}</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Hosted By Section */}
        <Animated.View entering={FadeInDown.delay(150)} className="bg-[#181820] rounded-[28px] p-6 mb-5 border border-white/5 shadow-xl">
          <View className="flex-row items-center gap-2 mb-4">
             <FontAwesome5 name="crown" size={16} color="#c084fc" />
             <Text className="text-[16px] font-bold text-white">Hosted by</Text>
          </View>

          <View className="flex-row items-center gap-4">
            <View className="relative">
              <Image 
                 source={{ uri: plan.creator?.avatar || "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg" }} 
                 className="w-16 h-16 rounded-[20px] border-2 border-purple-500/40"
              />
              <View className="absolute -bottom-1 -right-1 w-[22px] h-[22px] rounded-full bg-[#ec4899] items-center justify-center shadow-[0_0_10px_rgba(236,72,153,0.8)] border-2 border-[#181820]">
                <Ionicons name="star" size={10} color="white" />
              </View>
            </View>
            
            <View className="flex-1 justify-center">
              <View className="flex-row items-center gap-2 mb-1">
                <Text className="text-[15px] font-bold text-white">{plan.creator?.name || "Alex Chen"}</Text>
                <View className="w-[18px] h-[18px] rounded-full bg-blue-600 items-center justify-center shadow-[0_0_8px_rgba(37,99,235,0.6)]">
                  <Ionicons name="checkmark" size={10} color="white" />
                </View>
              </View>
              
              <View className="flex-row items-center gap-2 flex-wrap mb-1">
                <View className="px-2 py-[2px] rounded-full bg-purple-600/20 border border-purple-500/30 flex-row items-center">
                  <Ionicons name="star" size={10} color="#c084fc" />
                  <Text className="text-[9px] font-bold text-purple-400 ml-1">Trusted Buddy</Text>
                </View>
                <View className="px-2 py-[2px] rounded-full bg-blue-600/20 border border-blue-500/30">
                  <Text className="text-[9px] font-bold text-blue-400">✔ Verified</Text>
                </View>
              </View>
              <Text className="text-[10px] text-gray-400">Hosted 12 plans • 5.0 rating</Text>
            </View>
          </View>
        </Animated.View>

        {/* Participants Section */}
        <Animated.View entering={FadeInDown.delay(200)} className="bg-[#181820] rounded-[28px] p-6 mb-5 border border-white/5 shadow-xl">
          <View className="flex-row items-center justify-between mb-5">
            <View className="flex-row items-center gap-2">
               <Ionicons name="people" size={18} color="#22d3ee" />
               <Text className="text-[16px] font-bold text-white">Participants</Text>
            </View>
            <Text className="text-[11px] text-gray-400">{participantsCount} joined</Text>
          </View>

          <View className="flex-col gap-3">
             {/* Host Mock Participant */}
             <View className="flex-row items-center gap-3 bg-[#1c1c24] rounded-2xl p-3 border border-white/5">
                <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg" }} className="w-11 h-11 rounded-xl" />
                <View className="flex-1">
                   <View className="flex-row items-center gap-1.5 mb-[2px]">
                      <Text className="font-bold text-white text-[13px]">Sarah Kim</Text>
                      <View className="w-3.5 h-3.5 rounded-full bg-blue-600 items-center justify-center">
                         <Ionicons name="checkmark" size={8} color="white" />
                      </View>
                   </View>
                   <Text className="text-[10px] text-gray-400">Movie enthusiast • 4.8 ⭐</Text>
                </View>
                <View className="px-2 py-1 bg-purple-600/20 border border-purple-500/30 rounded-lg">
                   <Text className="text-[10px] font-bold text-purple-400">Host</Text>
                </View>
             </View>

             {/* Participant Mock 2 */}
             {participantsCount > 1 && (
               <View className="flex-row items-center gap-3 bg-[#1c1c24] rounded-2xl p-3 border border-white/5">
                  <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg" }} className="w-11 h-11 rounded-xl" />
                  <View className="flex-1">
                     <View className="flex-row items-center gap-1.5 mb-[2px]">
                        <Text className="font-bold text-white text-[13px]">Mike Johnson</Text>
                     </View>
                     <Text className="text-[10px] text-gray-400">Sci-fi fan • 4.9 ⭐</Text>
                  </View>
               </View>
             )}

             {/* Empty Slots */}
             {spotsLeft > 0 && (
               <View className="flex-row flex-wrap justify-between pt-2">
                 {[...Array(Math.min(2, spotsLeft))].map((_, index) => (
                   <View key={`empty-${index}`} className="w-[48%] bg-[#1c1c24] rounded-2xl p-4 border border-dashed border-white/10 opacity-70 flex-col items-center justify-center gap-2">
                      <View className="w-10 h-10 rounded-full bg-[#181820] flex items-center justify-center">
                         <Ionicons name="person-add" size={16} color="#6b7280" />
                      </View>
                      <Text className="text-[11px] font-bold text-gray-500">Available</Text>
                   </View>
                 ))}
               </View>
             )}
          </View>
        </Animated.View>

        {/* About Section */}
        <Animated.View entering={FadeInDown.delay(250)} className="bg-[#181820] rounded-[28px] p-6 mb-5 border border-white/5 shadow-xl">
          <View className="flex-row items-center gap-2 mb-4">
             <Ionicons name="information-circle" size={18} color="#60a5fa" />
             <Text className="text-[16px] font-bold text-white">About</Text>
          </View>
          
          <Text className="text-[13px] text-gray-300 leading-[22px] mb-5">
            {plan.description || "Looking for movie lovers to join! We have premium seats in row G. Popcorn and drinks on me! 🍿"}
          </Text>

          <View className="flex-row flex-wrap gap-2">
             <View className="px-3 py-1.5 rounded-full bg-[#111118] border border-white/5 flex-row items-center">
                <Text className="text-[12px] mr-1">🍿</Text>
                <Text className="text-[10px] font-bold text-gray-300">Snacks Included</Text>
             </View>
             <View className="px-3 py-1.5 rounded-full bg-[#111118] border border-white/5 flex-row items-center">
                <Ionicons name="bed" size={12} color="#c084fc" className="mr-1" />
                <Text className="text-[10px] font-bold text-gray-300 ml-1">Premium Seats</Text>
             </View>
             <View className="px-3 py-1.5 rounded-full bg-[#111118] border border-white/5 flex-row items-center">
                <Ionicons name="people" size={12} color="#22d3ee" className="mr-1" />
                <Text className="text-[10px] font-bold text-gray-300 ml-1">Small Group</Text>
             </View>
          </View>
        </Animated.View>

        {/* Safety Section */}
        <Animated.View entering={FadeInDown.delay(300)} className="bg-[#0ea5e9]/10 rounded-[28px] p-5 border border-blue-500/20 shadow-xl mb-4">
          <View className="flex-row gap-3">
             <View className="w-10 h-10 rounded-[14px] bg-blue-500/20 items-center justify-center">
                <Ionicons name="shield-checkmark" size={20} color="#38bdf8" />
             </View>
             <View className="flex-1 justify-center">
                <Text className="text-[14px] font-bold text-white mb-1">Safety First</Text>
                <Text className="text-[11px] text-gray-400 leading-4">
                   All participants are verified. Meet in public places and trust your instincts.
                </Text>
             </View>
          </View>
        </Animated.View>

      </ScrollView>

      {/* Floating CTA Footer (Outside ScrollView) */}
      <Animated.View entering={FadeInUp.delay(400)} className="absolute bottom-0 w-full pt-4 pb-8 px-6 bg-[#111114] border-t border-white/5" style={{ paddingBottom: Platform.OS === 'ios' ? 34 : 24 }}>
        <View className="flex-row gap-3 items-center justify-center">
          <TouchableOpacity activeOpacity={0.9} className="flex-1 shadow-[0_15px_30px_rgba(236,72,153,0.3)] border border-pink-500/20" style={{ borderRadius: 20, overflow: 'hidden' }}>
             <LinearGradient
                colors={['#b428d4', '#f13f8d']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 20 }}
              >
                <Text className="text-white text-[16px] font-extrabold mr-2 tracking-wide">Join Plan</Text>
                <Text className="text-lg -translate-y-[1px]">🚀</Text>
             </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
             onPress={() => navigation.navigate("GroupChat")}
             className="w-[60px] h-[60px] bg-[#181820] border border-white/10 items-center justify-center transition-all active:border-cyan-500/50" style={{ borderRadius: 20 }}>
             <Ionicons name="chatbubble" size={20} color="#d1d5db" />
          </TouchableOpacity>
          
          <TouchableOpacity className="w-[60px] h-[60px] bg-[#181820] border border-white/10 items-center justify-center transition-all active:border-pink-500/50" style={{ borderRadius: 20 }}>
             <Ionicons name="bookmark-outline" size={20} color="#d1d5db" />
          </TouchableOpacity>
        </View>
      </Animated.View>
      
    </View>
  );
}
