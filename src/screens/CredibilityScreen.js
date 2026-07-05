import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Image, SafeAreaView, Platform } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import Animated, { FadeInUp, FadeInDown } from "react-native-reanimated";
import AnimatedBackground from "../components/AnimatedBackground";

export default function CredibilityScreen({ navigation }) {
  return (
    <AnimatedBackground>
      <SafeAreaView style={{ flex: 1 }}>
        <View className="px-5 pt-3 mb-6 flex-row items-center justify-between z-10" style={{ paddingTop: Platform.OS === 'android' ? 40 : 12 }}>
           <TouchableOpacity 
              onPress={() => navigation.goBack()}
              className="w-10 h-10 rounded-full bg-[#1c1c24] border border-white/5 flex items-center justify-center shadow-lg"
           >
              <Ionicons name="chevron-back" size={22} color="white" />
           </TouchableOpacity>

           <Text className="text-[18px] font-bold text-white tracking-wide">Your Credibility 🏆</Text>

           <TouchableOpacity className="w-10 h-10 rounded-full bg-[#1c1c24] border border-white/5 flex items-center justify-center shadow-lg">
              <Ionicons name="ellipsis-vertical" size={20} color="white" />
           </TouchableOpacity>
        </View>

        <ScrollView 
            className="flex-1" 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}
        >
          {/* Trust Score Header */}
          <Animated.View entering={FadeInDown.delay(100)} className="mb-10">
            <View className="bg-[#1c1c24]/80 border border-white/5 rounded-3xl p-6 overflow-hidden">
                <View className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />
                
                <View className="flex-row items-center gap-6 z-10">
                    {/* Clean Trust Score Ring */}
                    <View style={{
                        width: 110, height: 110,
                        borderRadius: 55,
                        borderWidth: 8,
                        borderColor: '#b428d4',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#111114',
                        shadowColor: '#b428d4',
                        shadowOpacity: 0.6,
                        shadowRadius: 12,
                        elevation: 8,
                    }}>
                        <View style={{
                            position: 'absolute', width: 110, height: 110, borderRadius: 55,
                            borderWidth: 8, borderColor: '#06b6d4', borderTopColor: 'transparent',
                            borderRightColor: 'transparent',
                        }} />
                        <Text style={{ fontSize: 30, fontWeight: '900', color: 'white', lineHeight: 34 }}>80</Text>
                        <Text style={{ fontSize: 9, color: '#9ca3af', fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase' }}>Trust Score</Text>
                    </View>

                    <View className="flex-1">
                        <Text className="text-[22px] font-bold text-white mb-2 leading-tight">Your Credibility 🏆</Text>
                        <Text className="text-gray-400 text-[13px] mb-4">You're in the top 15% of trusted users!</Text>
                        <View className="flex-row gap-2 flex-wrap">
                            <View className="px-3 py-1.5 rounded-full bg-purple-500/20 border border-purple-500/30">
                                <Text className="text-[#c084fc] text-[11px] font-bold tracking-wide">8 Earned</Text>
                            </View>
                            <View className="px-3 py-1.5 rounded-full bg-white/10 border border-white/5">
                                <Text className="text-gray-300 text-[11px] font-bold tracking-wide">4 Locked</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
          </Animated.View>

          {/* Earned Badges */}
          <Animated.View entering={FadeInUp.delay(200)} className="mb-10">
            <View className="flex-row items-center gap-2 mb-4">
                <Text className="text-[18px] font-bold text-white tracking-wide">Earned Badges</Text>
                <Text className="text-gray-400 text-[14px]">(8)</Text>
            </View>

            <View className="flex-row flex-wrap justify-between gap-y-4">
                {/* Badge 1 */}
                <TouchableOpacity className="w-[48%] bg-[#1c1c24]/80 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)] rounded-3xl p-5 items-center justify-center">
                    <View className="w-14 h-14 rounded-2xl bg-purple-500/20 items-center justify-center mb-3">
                        <Text className="text-[24px]">⭐</Text>
                    </View>
                    <Text className="text-white text-[13px] font-bold text-center mb-1">Trusted Buddy</Text>
                    <Text className="text-gray-400 text-[10px] text-center">Top 5% most reliable</Text>
                </TouchableOpacity>

                {/* Badge 2 */}
                <TouchableOpacity className="w-[48%] bg-[#1c1c24]/80 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)] rounded-3xl p-5 items-center justify-center">
                    <View className="w-14 h-14 rounded-2xl bg-cyan-500/20 items-center justify-center mb-3">
                        <Ionicons name="checkmark" size={28} color="#22d3ee" />
                    </View>
                    <Text className="text-white text-[13px] font-bold text-center mb-1">Verified ID</Text>
                    <Text className="text-gray-400 text-[10px] text-center">Identity confirmed</Text>
                </TouchableOpacity>

                {/* Badge 3 */}
                <TouchableOpacity className="w-[48%] bg-[#1c1c24]/80 border border-pink-500/30 shadow-[0_0_15px_rgba(236,72,153,0.2)] rounded-3xl p-5 items-center justify-center">
                    <View className="w-14 h-14 rounded-2xl bg-pink-500/20 items-center justify-center mb-3">
                        <Text className="text-[24px]">🔥</Text>
                    </View>
                    <Text className="text-white text-[13px] font-bold text-center mb-1">Active User</Text>
                    <Text className="text-gray-400 text-[10px] text-center">30 day streak</Text>
                </TouchableOpacity>

                {/* Badge 4 */}
                <TouchableOpacity className="w-[48%] bg-[#1c1c24]/80 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)] rounded-3xl p-5 items-center justify-center">
                    <View className="w-14 h-14 rounded-2xl bg-purple-500/20 items-center justify-center mb-3">
                        <Text className="text-[24px]">🦋</Text>
                    </View>
                    <Text className="text-white text-[13px] font-bold text-center mb-1">Social Butterfly</Text>
                    <Text className="text-gray-400 text-[10px] text-center">Connected with 50+</Text>
                </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Locked Badges */}
          <Animated.View entering={FadeInUp.delay(300)} className="mb-10">
            <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center gap-2">
                    <Text className="text-[18px] font-bold text-white tracking-wide">Locked Badges</Text>
                    <Text className="text-gray-400 text-[14px]">(4)</Text>
                </View>
                <TouchableOpacity>
                   <Text className="text-[13px] font-bold text-[#22d3ee]">View All</Text>
                </TouchableOpacity>
            </View>

            <View className="flex-row flex-wrap justify-between gap-y-4">
                {/* Locked Badge 1 */}
                <TouchableOpacity style={{ width: '48%', backgroundColor: 'rgba(28,28,36,0.5)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)', borderRadius: 24, padding: 20, alignItems: 'center', justifyContent: 'center' }}>
                    <View style={{ position: 'relative', width: 56, height: 56, marginBottom: 12 }}>
                        <View style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.06)', alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontSize: 24, opacity: 0.35 }}>🏆</Text>
                        </View>
                        <View style={{ position: 'absolute', bottom: -4, right: -4, width: 20, height: 20, borderRadius: 10, backgroundColor: '#1c1c24', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.1)' }}>
                            <Ionicons name="lock-closed" size={10} color="#6b7280" />
                        </View>
                    </View>
                    <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, fontWeight: '700', textAlign: 'center', marginBottom: 4 }}>Legend</Text>
                    <Text style={{ color: '#6b7280', fontSize: 10, textAlign: 'center', marginBottom: 12 }}>Attend 100 events</Text>
                    <View style={{ width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden', marginBottom: 4 }}>
                        <LinearGradient colors={['#b428d4', '#06b6d4']} start={{x:0, y:0}} end={{x:1, y:0}} style={{ height: '100%', width: '89%', borderRadius: 3 }} />
                    </View>
                    <Text style={{ color: '#6b7280', fontSize: 9, fontWeight: '600' }}>89/100</Text>
                </TouchableOpacity>

                {/* Locked Badge 2 */}
                <TouchableOpacity style={{ width: '48%', backgroundColor: 'rgba(28,28,36,0.5)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)', borderRadius: 24, padding: 20, alignItems: 'center', justifyContent: 'center' }}>
                    <View style={{ position: 'relative', width: 56, height: 56, marginBottom: 12 }}>
                        <View style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.06)', alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontSize: 24, opacity: 0.35 }}>💫</Text>
                        </View>
                        <View style={{ position: 'absolute', bottom: -4, right: -4, width: 20, height: 20, borderRadius: 10, backgroundColor: '#1c1c24', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.1)' }}>
                            <Ionicons name="lock-closed" size={10} color="#6b7280" />
                        </View>
                    </View>
                    <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, fontWeight: '700', textAlign: 'center', marginBottom: 4 }}>Influencer</Text>
                    <Text style={{ color: '#6b7280', fontSize: 10, textAlign: 'center', marginBottom: 12 }}>1000 followers</Text>
                    <View style={{ width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden', marginBottom: 4 }}>
                        <LinearGradient colors={['#06b6d4', '#ec4899']} start={{x:0, y:0}} end={{x:1, y:0}} style={{ height: '100%', width: '42%', borderRadius: 3 }} />
                    </View>
                    <Text style={{ color: '#6b7280', fontSize: 9, fontWeight: '600' }}>420/1000</Text>
                </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Badge Categories */}
          <Animated.View entering={FadeInUp.delay(400)} className="mb-10">
             <Text className="text-[18px] font-bold text-white tracking-wide mb-4">Browse by Category</Text>
             <View className="flex-row flex-wrap justify-between gap-y-3">
                <TouchableOpacity className="w-[48%] bg-[#1c1c24]/80 border border-white/5 rounded-2xl p-3 flex-row items-center gap-3">
                    <View className="w-[40px] h-[40px] rounded-xl bg-purple-500/20 items-center justify-center">
                        <Text className="text-[18px]">🎯</Text>
                    </View>
                    <View className="flex-1">
                        <Text className="text-white text-[13px] font-bold mb-0.5">Achievement</Text>
                        <Text className="text-gray-400 text-[10px]">6 badges</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity className="w-[48%] bg-[#1c1c24]/80 border border-white/5 rounded-2xl p-3 flex-row items-center gap-3">
                    <View className="w-[40px] h-[40px] rounded-xl bg-cyan-500/20 items-center justify-center">
                        <Text className="text-[18px]">👥</Text>
                    </View>
                    <View className="flex-1">
                        <Text className="text-white text-[13px] font-bold mb-0.5">Social</Text>
                        <Text className="text-gray-400 text-[10px]">4 badges</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity className="w-[48%] bg-[#1c1c24]/80 border border-white/5 rounded-2xl p-3 flex-row items-center gap-3">
                    <View className="w-[40px] h-[40px] rounded-xl bg-pink-500/20 items-center justify-center">
                        <Text className="text-[18px]">⚡</Text>
                    </View>
                    <View className="flex-1">
                        <Text className="text-white text-[13px] font-bold mb-0.5">Activity</Text>
                        <Text className="text-gray-400 text-[10px]">3 badges</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity className="w-[48%] bg-[#1c1c24]/80 border border-white/5 rounded-2xl p-3 flex-row items-center gap-3">
                    <LinearGradient colors={['rgba(180,40,212,0.25)', 'rgba(6,182,212,0.25)']} start={{x:0, y:0}} end={{x:1, y:1}} style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
                        <Text className="text-[18px]">💎</Text>
                    </LinearGradient>
                    <View className="flex-1">
                        <Text className="text-white text-[13px] font-bold mb-0.5">Exclusive</Text>
                        <Text className="text-gray-400 text-[10px]">2 badges</Text>
                    </View>
                </TouchableOpacity>
             </View>
          </Animated.View>

          {/* Leaderboard */}
          <Animated.View entering={FadeInUp.delay(500)} className="mb-4">
             <View className="bg-[#1c1c24]/80 border border-white/5 rounded-3xl p-6 overflow-hidden">
                <View className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl" />
                
                <View className="flex-row items-center justify-between mb-5 z-10">
                    <Text className="text-[18px] font-bold text-white tracking-wide">Badge Leaderboard</Text>
                    <TouchableOpacity>
                       <Text className="text-[13px] font-bold text-[#22d3ee]">View All</Text>
                    </TouchableOpacity>
                </View>

                {/* Leader 1 */}
                <View className="flex-row items-center gap-3 mb-4 z-10">
                    <View className="w-8 h-8 rounded-full bg-[#eab308] items-center justify-center">
                        <Text className="text-white font-black text-[12px]">1</Text>
                    </View>
                    <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg" }} className="w-10 h-10 rounded-full" />
                    <View className="flex-1 flex-col">
                        <Text className="text-white text-[14px] font-bold mb-0.5">Alex Rivera</Text>
                        <Text className="text-gray-400 text-[11px]">12 badges earned</Text>
                    </View>
                    <Text className="text-[20px]">🏆</Text>
                </View>

                {/* Leader 2 */}
                <View className="flex-row items-center gap-3 mb-4 z-10">
                    <View className="w-8 h-8 rounded-full bg-[#9ca3af] items-center justify-center">
                        <Text className="text-white font-black text-[12px]">2</Text>
                    </View>
                    <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-6.jpg" }} className="w-10 h-10 rounded-full" />
                    <View className="flex-1 flex-col">
                        <Text className="text-white text-[14px] font-bold mb-0.5">Sophie Chen</Text>
                        <Text className="text-gray-400 text-[11px]">11 badges earned</Text>
                    </View>
                    <Text className="text-[20px]">🥈</Text>
                </View>

                {/* Leader 3 */}
                <View className="flex-row items-center gap-3 mb-4 z-10">
                    <View className="w-8 h-8 rounded-full bg-[#d97706] items-center justify-center">
                        <Text className="text-white font-black text-[12px]">3</Text>
                    </View>
                    <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-9.jpg" }} className="w-10 h-10 rounded-full" />
                    <View className="flex-1 flex-col">
                        <Text className="text-white text-[14px] font-bold mb-0.5">Marcus Johnson</Text>
                        <Text className="text-gray-400 text-[11px]">10 badges earned</Text>
                    </View>
                    <Text className="text-[20px]">🥉</Text>
                </View>

                {/* Current User */}
                <View className="flex-row items-center gap-3 pt-4 mt-2 border-t border-white/10 z-10">
                    <View className="w-8 h-8 rounded-full bg-white/10 items-center justify-center border border-white/5">
                        <Text className="text-white font-black text-[12px]">15</Text>
                    </View>
                    <View className="w-10 h-10 rounded-full border-2 border-pink-500 overflow-hidden">
                        <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg" }} className="w-full h-full" />
                    </View>
                    <View className="flex-1 flex-col">
                        <Text className="text-white text-[14px] font-bold mb-0.5">You</Text>
                        <Text className="text-gray-400 text-[11px]">8 badges earned</Text>
                    </View>
                    <Text className="text-[18px]">⭐</Text>
                </View>

             </View>
          </Animated.View>

        </ScrollView>
      </SafeAreaView>
    </AnimatedBackground>
  );
}
