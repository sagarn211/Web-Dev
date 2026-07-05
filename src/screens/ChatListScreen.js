import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import Animated, { FadeInDown, FadeInRight } from "react-native-reanimated";

const ACTIVE_BUDDIES = [
  { id: '1', name: 'Sarah', avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg', hasStory: true },
  { id: '2', name: 'Mike', avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg', hasStory: false },
  { id: '3', name: 'Alex', avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg', hasStory: true },
  { id: '4', name: 'Emma', avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-4.jpg', hasStory: false },
  { id: '5', name: 'David', avatar: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg', hasStory: false },
];

const CHATS = [
  {
    id: "g1",
    title: "Dune Watch Party",
    isGroup: true,
    avatars: [
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg",
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg"
    ],
    lastMessage: "Alex: I'll grab popcorn for everyone!",
    time: "2:47 PM",
    unread: 3,
    typing: false,
    color: "#b428d4"
  },
  {
    id: "u1",
    title: "Sarah Kim",
    isGroup: false,
    avatars: ["https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg"],
    lastMessage: "Are we still meeting at 7?",
    time: "1:20 PM",
    unread: 1,
    typing: true,
    color: "#ec4899"
  },
  {
    id: "g2",
    title: "Weekend Hiking 🏔️",
    isGroup: true,
    avatars: [
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg",
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg"
    ],
    lastMessage: "Mike: I have space in my car.",
    time: "Yesterday",
    unread: 0,
    typing: false,
    color: "#06b6d4"
  },
  {
    id: "u2",
    title: "Alex Chen",
    isGroup: false,
    avatars: ["https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg"],
    lastMessage: "You: Sounds good! 👍",
    time: "Mon",
    unread: 0,
    typing: false,
    color: "#3b82f6"
  }
];

export default function ChatListScreen({ navigation }) {
  return (
    <View className="flex-1 bg-[#111114]">
      {/* Background Ambience Blurs */}
      <View className="absolute top-[-5%] left-[-15%] w-72 h-72 bg-purple-600/10 rounded-full blur-[80px]" />
      <View className="absolute top-[30%] right-[-10%] w-64 h-64 bg-pink-600/10 rounded-full blur-[80px]" />

      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View className="px-6 pt-6 pb-2">
          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-3xl font-extrabold text-white tracking-tight">Messages</Text>
            <TouchableOpacity className="w-11 h-11 items-center justify-center rounded-full bg-[#1c1c24] border border-white/5 shadow-xl relative">
              <Ionicons name="create-outline" size={20} color="#d1d5db" />
              <View className="absolute top-[10px] right-[10px] w-[8px] h-[8px] bg-pink-500 rounded-full shadow-[0_0_8px_rgba(236,72,153,1)]" />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View className="flex-row items-center bg-[#1c1c24] border border-white/5 rounded-2xl px-4 h-12 mb-6 shadow-lg">
            <Ionicons name="search" size={18} color="#6b7280" />
            <TextInput 
              placeholder="Search chats, buddies..."
              placeholderTextColor="#6b7280"
              className="flex-1 ml-3 text-white font-medium text-[14px]"
            />
            <Ionicons name="mic" size={18} color="#9ca3af" />
          </View>
        </View>

        <ScrollView 
          className="flex-1" 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          {/* Active Buddies Horizontal List */}
          <View className="mb-6">
            <Text className="px-6 text-[15px] font-bold text-white mb-4">Active Buddies</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
            >
              {/* Add New Status */}
              <TouchableOpacity className="items-center">
                <View className="w-[60px] h-[60px] rounded-[22px] bg-[#1c1c24] border border-white/5 border-dashed flex items-center justify-center mb-2">
                  <View className="w-8 h-8 rounded-full bg-[#111114] flex items-center justify-center">
                    <Ionicons name="add" size={18} color="#6b7280" />
                  </View>
                </View>
                <Text className="text-[11px] font-semibold text-gray-500">Add Box</Text>
              </TouchableOpacity>

              {ACTIVE_BUDDIES.map((buddy, index) => (
                <Animated.View key={buddy.id} entering={FadeInRight.delay(index * 100).duration(500)}>
                  <TouchableOpacity className="items-center" activeOpacity={0.8}>
                    <View className={`w-[60px] h-[60px] rounded-[22px] flex items-center justify-center mb-2 ${buddy.hasStory ? 'p-[2px]' : ''}`}>
                      {buddy.hasStory && (
                        <LinearGradient colors={['#b428d4', '#f13f8d']} className="absolute inset-0 rounded-[22px]" />
                      )}
                      <View className="w-full h-full rounded-[20px] bg-[#111114] flex items-center justify-center overflow-hidden border-2 border-[#111114]">
                         <Image source={{ uri: buddy.avatar }} className="w-full h-full" />
                      </View>
                      <View className="absolute -bottom-1 -right-1 w-[18px] h-[18px] bg-green-500 rounded-full border-2 border-[#111114]" />
                    </View>
                    <Text className="text-[11px] font-bold text-gray-300">{buddy.name}</Text>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </ScrollView>
          </View>

          {/* Chats List */}
          <View className="px-4 bg-[#181820] rounded-t-[35px] border-t border-white/5 pt-6 pb-4">
             {CHATS.map((chat, index) => (
                <Animated.View key={chat.id} entering={FadeInDown.delay(index * 150).duration(600)}>
                  <TouchableOpacity 
                    onPress={() => navigation.navigate("GroupChat")}
                    activeOpacity={0.7}
                    className={`flex-row items-center p-3 mb-2 rounded-2xl ${chat.unread > 0 ? "bg-[#1c1c24]/50 border border-white/5" : "bg-transparent"}`}
                  >
                    {/* Avatar Container */}
                    <View className="w-14 h-14 justify-center items-center mr-4">
                      {chat.isGroup ? (
                        <View className="w-full h-full relative">
                          <Image source={{ uri: chat.avatars[0] }} className="absolute top-0 right-0 w-9 h-9 rounded-full border-2 border-[#181820] z-10" />
                          <Image source={{ uri: chat.avatars[1] }} className="absolute bottom-0 left-0 w-9 h-9 rounded-full border-2 border-[#181820] z-0" />
                          {chat.unread > 0 && (
                            <View className="absolute -top-1 -right-1 w-[16px] h-[16px] bg-[#ec4899] rounded-full flex items-center justify-center border-2 border-[#181820] z-20 shadow-[0_0_10px_rgba(236,72,153,0.6)]">
                               <Text className="text-[8px] font-extrabold text-white">{chat.unread}</Text>
                            </View>
                          )}
                        </View>
                      ) : (
                        <View className="w-14 h-14 relative">
                          <Image source={{ uri: chat.avatars[0] }} className="w-full h-full rounded-[22px]" />
                          {chat.unread > 0 && (
                            <View className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-[#ec4899] rounded-full flex items-center justify-center border-2 border-[#181820] shadow-[0_0_10px_rgba(236,72,153,0.6)]">
                               <Text className="text-[9px] font-extrabold text-white">{chat.unread}</Text>
                            </View>
                          )}
                        </View>
                      )}
                    </View>

                    {/* Chat Info */}
                    <View className="flex-1 justify-center">
                      <View className="flex-row items-center justify-between mb-1">
                        <Text 
                           className={`text-[16px] font-bold ${chat.unread > 0 ? 'text-white' : 'text-gray-300'}`} 
                           numberOfLines={1}
                        >
                          {chat.title}
                        </Text>
                        <Text className={`text-[10px] font-bold ${chat.unread > 0 ? 'text-pink-400' : 'text-gray-500'}`}>
                           {chat.time}
                        </Text>
                      </View>
                      
                      {chat.typing ? (
                         <Text className="text-[12px] font-semibold text-pink-500">Sarah is typing...</Text>
                      ) : (
                        <Text 
                           className={`text-[13px] pr-2 ${chat.unread > 0 ? 'text-[#fdf8ff] font-semibold' : 'text-gray-500 font-medium'}`} 
                           numberOfLines={1}
                        >
                           {chat.lastMessage}
                        </Text>
                      )}
                    </View>
                  </TouchableOpacity>
                </Animated.View>
             ))}
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
