import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Dimensions
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function GroupChatScreen({ navigation }) {
  const [message, setMessage] = useState("");
  const scrollViewRef = useRef(null);

  return (
    <View className="flex-1 bg-[#111114]">
      {/* Background Ambience Blurs */}
      <View className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-purple-600/10 rounded-full blur-[80px]" />
      <View className="absolute bottom-[20%] right-[-10%] w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]" />
      <View className="absolute top-[40%] right-[-5%] w-48 h-48 bg-pink-600/10 rounded-full blur-[60px]" />

      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View className="px-5 pt-3 pb-3 flex-row items-center justify-between bg-[#111114]/90 border-b border-white/5 z-20" style={{ paddingTop: Platform.OS === 'android' ? 40 : 12 }}>
          <View className="flex-row items-center flex-1 gap-4">
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              className="w-10 h-10 rounded-full bg-[#1c1c24] border border-white/5 flex items-center justify-center transform transition-all active:bg-white/10"
            >
              <Ionicons name="arrow-back" size={20} color="#d1d5db" />
            </TouchableOpacity>

            <View className="flex-1">
              <View className="flex-row items-center gap-2 mb-0.5">
                <Text className="text-lg font-bold text-white tracking-tight">Dune Watch Party</Text>
                <View className="w-[22px] h-[22px] rounded-full flex items-center justify-center overflow-hidden">
                   <LinearGradient colors={['#b428d4', '#ec4899']} className="absolute inset-0" />
                   <Text className="text-[12px]">🎬</Text>
                </View>
              </View>
              <View className="flex-row items-center gap-2">
                <View className="flex-row -space-x-2">
                  <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg" }} className="w-5 h-5 rounded-full border border-[#111114]" />
                  <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg" }} className="w-5 h-5 rounded-full border border-[#111114]" />
                  <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg" }} className="w-5 h-5 rounded-full border border-[#111114]" />
                </View>
                <Text className="text-xs text-gray-400 font-medium tracking-wide">3 participants</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity className="w-10 h-10 rounded-full bg-[#1c1c24] border border-white/5 flex items-center justify-center transform transition-all active:bg-white/10 ml-2">
            <Ionicons name="ellipsis-vertical" size={20} color="#d1d5db" />
          </TouchableOpacity>
        </View>

        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : undefined} 
          className="flex-1"
        >
          <ScrollView
            ref={scrollViewRef}
            className="flex-1 px-5 pt-4"
            contentContainerStyle={{ paddingBottom: 24 }}
            showsVerticalScrollIndicator={false}
          >
            {/* Date Divider */}
            <Animated.View entering={FadeInDown.delay(100)} className="flex-row items-center justify-center mb-6">
              <View className="px-4 py-1.5 rounded-full bg-[#1c1c24] border border-white/5">
                <Text className="text-[11px] text-gray-400 font-semibold tracking-wide">Today</Text>
              </View>
            </Animated.View>

            {/* Message 1: Alex Chen */}
            <Animated.View entering={FadeInDown.delay(150)} className="flex-row items-end gap-3 mb-4">
              <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg" }} className="w-8 h-8 rounded-full mb-1" />
              <View className="flex-1 items-start">
                 <View className="flex-row items-center gap-2 mb-1 px-1">
                    <Text className="text-[12px] font-bold text-white tracking-wide">Alex Chen</Text>
                    <Text className="text-[9px] font-semibold text-gray-500">2:34 PM</Text>
                 </View>
                 <View className="bg-[#1c1c24] border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                    <Text className="text-[14px] text-[#f3f4f6] leading-5 font-normal tracking-wide">Hey everyone! Super excited for tonight 🎉</Text>
                 </View>
              </View>
            </Animated.View>

            {/* Message 2: Alex Chen (Sequential) */}
            <Animated.View entering={FadeInDown.delay(200)} className="flex-row items-end gap-3 mb-6">
              <View className="w-8 h-8 rounded-full mb-1 opacity-0" />
              <View className="flex-1 items-start">
                 <View className="bg-[#1c1c24] border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                    <Text className="text-[14px] text-[#f3f4f6] leading-5 font-normal tracking-wide">I got us premium seats in row G! Perfect view 👀</Text>
                 </View>
                 <Text className="text-[9px] font-semibold text-gray-500 mt-1.5 ml-1">2:34 PM</Text>
              </View>
            </Animated.View>

            {/* Message 3: You */}
            <Animated.View entering={FadeInDown.delay(250)} className="flex-row items-end justify-end gap-3 mb-6">
              <View className="flex-1 items-end">
                 <View className="flex-row items-center gap-2 mb-1 px-1">
                    <Text className="text-[9px] font-semibold text-pink-500/80">2:36 PM</Text>
                    <Text className="text-[12px] font-bold text-white tracking-wide">You</Text>
                 </View>
                 <View className="bg-[#4d2c5e]/80 border border-pink-500/20 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%] shadow-[0_4px_15px_rgba(236,72,153,0.15)]">
                    <Text className="text-[14px] text-[#fdf8ff] leading-5 font-normal tracking-wide">Amazing! Can't wait 🍿</Text>
                 </View>
              </View>
              <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-8.jpg" }} className="w-8 h-8 rounded-full mb-1 border border-pink-500/30" />
            </Animated.View>

            {/* Message 4: Sarah Kim */}
            <Animated.View entering={FadeInDown.delay(300)} className="flex-row items-end gap-3 mb-6">
              <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg" }} className="w-8 h-8 rounded-full mb-1" />
              <View className="flex-1 items-start">
                 <View className="flex-row items-center gap-2 mb-1 px-1">
                    <Text className="text-[12px] font-bold text-white tracking-wide">Sarah Kim</Text>
                    <Text className="text-[9px] font-semibold text-gray-500">2:38 PM</Text>
                 </View>
                 <View className="bg-[#1c1c24] border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                    <Text className="text-[14px] text-[#f3f4f6] leading-5 font-normal tracking-wide">Perfect! Should we meet 30 mins early?</Text>
                 </View>
              </View>
            </Animated.View>

            {/* Location Share Card - System Message styled */}
            <Animated.View entering={FadeInDown.delay(350)} className="flex-row justify-center mb-6 px-4">
              <View className="bg-[#161b22] border border-cyan-500/20 rounded-2xl p-4 w-[90%] flex-row shadow-[0_5px_15px_rgba(6,182,212,0.1)]">
                 <View className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center mr-3 mt-1">
                    <Ionicons name="location" size={20} color="#22d3ee" />
                 </View>
                 <View className="flex-1">
                    <View className="flex-row items-center gap-1.5 mb-1">
                       <Ionicons name="pin" size={12} color="#f43f5e" />
                       <Text className="text-[11px] font-extrabold text-[#22d3ee] tracking-wide">Location Shared</Text>
                    </View>
                    <Text className="text-[14px] font-bold text-white mb-0.5 tracking-tight">AMC Loews Lincoln Square</Text>
                    <Text className="text-[11px] text-gray-400 mb-3 tracking-wide">1998 Broadway, New York, NY</Text>
                    <TouchableOpacity className="self-start px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/30">
                       <Text className="text-[11px] font-bold text-[#22d3ee]">Open in Maps</Text>
                    </TouchableOpacity>
                 </View>
              </View>
            </Animated.View>

            {/* Message 5: You */}
            <Animated.View entering={FadeInDown.delay(400)} className="flex-row items-end justify-end gap-3 mb-6">
              <View className="flex-1 items-end">
                 <View className="bg-[#4d2c5e]/80 border border-pink-500/20 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%] shadow-[0_4px_15px_rgba(236,72,153,0.15)]">
                    <Text className="text-[14px] text-[#fdf8ff] leading-5 font-normal tracking-wide">Sounds good! I'll be there at 7:30 👍</Text>
                 </View>
                 <Text className="text-[9px] font-semibold text-gray-500 mt-1.5 mr-1">2:42 PM</Text>
              </View>
              <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-8.jpg" }} className="w-8 h-8 rounded-full mb-1 border border-pink-500/30" />
            </Animated.View>

            {/* Message 6: Mike */}
            <Animated.View entering={FadeInDown.delay(450)} className="flex-row items-end gap-3 mb-6">
              <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg" }} className="w-8 h-8 rounded-full mb-1" />
              <View className="flex-1 items-start">
                 <View className="flex-row items-center gap-2 mb-1 px-1">
                    <Text className="text-[12px] font-bold text-white tracking-wide">Mike Johnson</Text>
                    <Text className="text-[9px] font-semibold text-gray-500">2:45 PM</Text>
                 </View>
                 <View className="bg-[#1c1c24] border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                    <Text className="text-[14px] text-[#f3f4f6] leading-5 font-normal tracking-wide">Same here! This is gonna be epic 🔥</Text>
                 </View>
              </View>
            </Animated.View>

            {/* Message 7: Alex */}
            <Animated.View entering={FadeInDown.delay(500)} className="flex-row items-end gap-3 mb-8">
              <Image source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg" }} className="w-8 h-8 rounded-full mb-1" />
              <View className="flex-1 items-start">
                 <View className="flex-row items-center gap-2 mb-1 px-1">
                    <Text className="text-[12px] font-bold text-white tracking-wide">Alex Chen</Text>
                    <Text className="text-[9px] font-semibold text-gray-500">2:47 PM</Text>
                 </View>
                 <View className="bg-[#1c1c24] border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                    <Text className="text-[14px] text-[#f3f4f6] leading-5 font-normal tracking-wide">I'll grab popcorn for everyone! Any allergies?</Text>
                 </View>
              </View>
            </Animated.View>

          </ScrollView>

          {/* Input Section */}
          <Animated.View entering={FadeInUp.delay(550)} className="bg-[#111114]/95 border-t border-white/5 px-4 py-3 flex-row items-center gap-2" style={{ paddingBottom: Platform.OS === 'ios' ? 34 : 12 }}>
             <TouchableOpacity className="w-10 h-10 rounded-full bg-[#1c1c24] border border-white/10 flex items-center justify-center">
                <Ionicons name="add" size={24} color="#9ca3af" />
             </TouchableOpacity>
             
             <View className="flex-1 bg-[#1a1a24] border border-white/10 rounded-2xl px-4 flex-row items-center h-[46px]">
                <TextInput 
                   placeholder="Type a message..."
                   placeholderTextColor="#6b7280"
                   className="flex-1 text-white text-[14px] h-full"
                   value={message}
                   onChangeText={setMessage}
                />
                <TouchableOpacity>
                   <Ionicons name="happy-outline" size={20} color="#6b7280" />
                </TouchableOpacity>
             </View>

             <TouchableOpacity className="w-12 h-12 rounded-full overflow-hidden shadow-[0_0_15px_rgba(236,72,153,0.5)] bg-[#111114]" style={{ borderRadius: 24 }}>
                <LinearGradient 
                   colors={['#b428d4', '#f13f8d']}
                   start={{ x: 0, y: 0 }}
                   end={{ x: 1, y: 1 }}
                   className="w-full h-full items-center justify-center -ml-[2px]"
                >
                   <Ionicons name="send" size={18} color="white" style={{ transform: [{ rotate: '-45deg' }] }} />
                </LinearGradient>
             </TouchableOpacity>
          </Animated.View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
