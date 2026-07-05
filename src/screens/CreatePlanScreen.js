import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import Animated, { FadeInDown } from "react-native-reanimated";
import DateTimePicker from "@react-native-community/datetimepicker";
import { createPlan } from "../api/planService";
import { useAuth } from "../context/AuthContext";

const { width } = Dimensions.get("window");

const CATEGORIES = [
  { id: "movie", label: "Movie", emoji: "🎬", color: "#a855f7" },
  { id: "cafe", label: "Café", emoji: "☕", color: "#6b7280" },
  { id: "event", label: "Event", emoji: "🎉", color: "#ec4899" },
  { id: "gaming", label: "Gaming", emoji: "🎮", color: "#06b6d4" },
  { id: "food", label: "Food", emoji: "🍕", color: "#eab308" },
  { id: "sports", label: "Sports", emoji: "🏃", color: "#3b82f6" },
];

export default function CreatePlanScreen({ navigation }) {
  const { user } = useAuth();
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("movie");
  const [dateTime, setDateTime] = useState(new Date());
  const [address, setAddress] = useState("");
  const [maxPeople, setMaxPeople] = useState(9); // Initial based on image
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateMode, setDateMode] = useState("date");
  const [loading, setLoading] = useState(false);

  const handleCreatePlan = async () => {
    if (!title || !category || !address) {
      Alert.alert("Missing Fields", "Please fill in all required fields (Title, Category, Location).");
      return;
    }

    setLoading(true);
    try {
      const planData = {
        title,
        description,
        category,
        dateTime,
        location: {
          address,
          coordinates: [0, 0], // Placeholder
        },
        maxPeople: parseInt(maxPeople),
      };

      await createPlan(planData);
      navigation.navigate("Home");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", error.response?.data?.message || "Failed to create plan.");
    } finally {
      setLoading(false);
    }
  };

  const showPicker = (mode) => {
    setDateMode(mode);
    setShowDatePicker(true);
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) setDateTime(selectedDate);
  };

  // Custom static slider press handler
  const handleTrackPress = (event) => {
    const { locationX } = event.nativeEvent;
    // We assume the track width is approx width - 48 (padding 24 * 2)
    const trackWidth = width - 96; // Adjust for actual inner padding
    let percentage = locationX / trackWidth;
    percentage = Math.max(0, Math.min(1, percentage));
    const val = Math.round(2 + percentage * 8);
    setMaxPeople(val);
  };

  return (
    <View className="flex-1 bg-[#111114]">
      {/* Background Blurs */}
      <View className="absolute top-[-5%] left-[-15%] w-72 h-72 bg-purple-600/10 rounded-full blur-[80px]" />
      <View className="absolute bottom-[20%] right-[-10%] w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]" />
      <View className="absolute top-[40%] right-[-5%] w-48 h-48 bg-pink-600/10 rounded-full blur-[60px]" />

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="flex-1 z-10">
        
        {/* Header */}
        <View className="px-6 pt-14 pb-6">
          <View className="flex-row justify-between items-center mb-6">
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              className="w-10 h-10 rounded-full bg-[#1c1c24] flex items-center justify-center border border-white/5"
            >
              <Ionicons name="arrow-back" size={20} color="#d1d5db" />
            </TouchableOpacity>
            <Text className="text-xl font-bold tracking-tight text-white">Create New Plan</Text>
            <TouchableOpacity className="w-10 h-10 rounded-full bg-[#1c1c24] flex items-center justify-center border border-white/5">
              <Ionicons name="ellipsis-horizontal" size={20} color="#d1d5db" />
            </TouchableOpacity>
          </View>


        </View>

        <ScrollView className="flex-1 px-6 pb-24" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 150 }}>
          
          {/* Category Section */}
          <Animated.View entering={FadeInDown.delay(100)} className="bg-[#181820] rounded-[28px] p-6 mb-4 border border-white/5 shadow-2xl">
            <View className="flex-row items-center gap-3 mb-5">
              <View className="w-10 h-10 rounded-[14px] bg-[#a855f7]/20 flex items-center justify-center text-purple-400">
                <Ionicons name="layers" size={20} color="#a855f7" />
              </View>
              <View>
                <Text className="text-[17px] font-bold text-white">Choose Category</Text>
                <Text className="text-[11px] text-gray-400">What are you planning?</Text>
              </View>
            </View>

            <View className="flex-row flex-wrap justify-between gap-y-3">
              {CATEGORIES.map((cat) => {
                const isActive = category === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => setCategory(cat.id)}
                    className={`w-[31%] aspect-square rounded-[20px] flex-col items-center justify-center gap-2 transition-all ${
                      isActive 
                        ? `bg-[#a855f7]/10 border border-[#a855f7]/60 shadow-[0_0_20px_rgba(168,85,247,0.3)]` 
                        : `bg-[#1c1c24] border border-white/5`
                    }`}
                  >
                    <Text className="text-3xl">{cat.emoji}</Text>
                    <Text className={`text-[11px] font-semibold ${isActive ? 'text-white' : 'text-gray-400'}`}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Animated.View>

          {/* Title Section */}
          <Animated.View entering={FadeInDown.delay(150)} className="bg-[#181820] rounded-[28px] p-6 mb-4 border border-white/5 shadow-2xl">
            <View className="flex-row items-center gap-3 mb-5">
              <View className="w-10 h-10 rounded-[14px] bg-[#3b82f6]/20 flex items-center justify-center">
                <Ionicons name="pencil" size={20} color="#60a5fa" />
              </View>
              <View>
                <Text className="text-[17px] font-bold text-white">Plan Title</Text>
                <Text className="text-[11px] text-gray-400">Make it catchy!</Text>
              </View>
            </View>

            <TextInput
              className="w-full px-5 py-[14px] bg-[#111118] border border-white/5 rounded-2xl text-white font-medium text-[13px]"
              placeholder="e.g., Avengers Night 🎥"
              placeholderTextColor="#6b7280"
              value={title}
              onChangeText={setTitle}
            />
          </Animated.View>

          {/* Location Section */}
          <Animated.View entering={FadeInDown.delay(200)} className="bg-[#181820] rounded-[28px] p-6 mb-4 border border-white/5 shadow-2xl">
            <View className="flex-row items-center gap-3 mb-5">
              <View className="w-10 h-10 rounded-[14px] bg-[#0ea5e9]/20 flex items-center justify-center">
                <Ionicons name="location" size={20} color="#38bdf8" />
              </View>
              <View>
                <Text className="text-[17px] font-bold text-white">Location</Text>
                <Text className="text-[11px] text-gray-400">Where's it happening?</Text>
              </View>
            </View>

            <View className="relative mb-5">
              <View className="absolute left-4 top-[15px] z-10">
                <Ionicons name="search" size={16} color="#9ca3af" />
              </View>
              <TextInput
                className="w-full px-5 py-[14px] pl-[44px] bg-[#111118] border border-white/5 rounded-2xl text-white font-medium text-[13px]"
                placeholder="Search location..."
                placeholderTextColor="#6b7280"
                value={address}
                onChangeText={setAddress}
              />
            </View>

            {/* Map Preview Fake Card */}
            <View className="h-36 bg-[#16162a] border border-white/5 rounded-[20px] overflow-hidden relative items-center justify-center">
               <View className="absolute inset-0 opacity-[0.15] bg-[#1e1e2d] border border-white/5" />
               <View className="absolute inset-0 bg-[#111118]/70 z-10 items-center justify-center">
                  <View className="w-11 h-11 rounded-full bg-blue-600/30 items-center justify-center mb-2 shadow-[0_0_20px_rgba(59,130,246,0.6)]">
                    <Ionicons name="map" size={20} color="#60a5fa" />
                  </View>
                  <Text className="text-[13px] font-bold text-gray-200 mt-1">{address || "Enter an address above"}</Text>
                  <Text className="text-[10px] text-gray-400 mt-[2px]">Location details</Text>
               </View>
            </View>
          </Animated.View>

          {/* Time Section */}
          <Animated.View entering={FadeInDown.delay(250)} className="bg-[#181820] rounded-[28px] p-6 mb-4 border border-white/5 shadow-2xl">
            <View className="flex-row items-center gap-3 mb-5">
              <View className="w-10 h-10 rounded-[14px] bg-[#e11d48]/20 flex items-center justify-center">
                <Ionicons name="time" size={20} color="#f43f5e" />
              </View>
              <View>
                <Text className="text-[17px] font-bold text-white">Date & Time</Text>
                <Text className="text-[11px] text-gray-400">When should we meet?</Text>
              </View>
            </View>

            <View className="flex-row gap-3">
              <View className="flex-1">
                <Text className="text-[11px] text-gray-400 mb-[6px] font-medium">Date</Text>
                <TouchableOpacity 
                  onPress={() => showPicker("date")}
                  className="bg-[#111118] border border-white/5 rounded-2xl px-4 py-[14px] flex-row items-center gap-2"
                >
                  <Ionicons name="calendar-outline" size={16} color="#9ca3af" />
                  <Text className="text-[13px] font-medium text-white">
                    {dateTime.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </Text>
                </TouchableOpacity>
              </View>
              <View className="flex-1">
                <Text className="text-[11px] text-gray-400 mb-[6px] font-medium">Time</Text>
                <TouchableOpacity 
                  onPress={() => showPicker("time")}
                  className="bg-[#111118] border border-white/5 rounded-2xl px-4 py-[14px] flex-row items-center gap-2"
                >
                  <Ionicons name="time-outline" size={16} color="#9ca3af" />
                  <Text className="text-[13px] font-medium text-white">
                    {dateTime.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {showDatePicker && (
              <DateTimePicker
                value={dateTime}
                mode={dateMode}
                display="default"
                onChange={onDateChange}
                themeVariant="dark"
              />
            )}
          </Animated.View>

          {/* People Section */}
          <Animated.View entering={FadeInDown.delay(300)} className="bg-[#181820] rounded-[28px] p-6 mb-4 border border-white/5 shadow-2xl">
            <View className="flex-row items-center justify-between mb-5">
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 rounded-[14px] bg-[#9333ea]/20 flex items-center justify-center">
                  <FontAwesome5 name="user-friends" size={16} color="#c084fc" />
                </View>
                <View>
                  <Text className="text-[17px] font-bold text-white">Max People</Text>
                  <Text className="text-[11px] text-gray-400">How many buddies?</Text>
                </View>
              </View>
              
              <View className="items-end">
                <Text className="text-2xl font-black text-white">{maxPeople}</Text>
                <Text className="text-[10px] text-gray-400 mt-[-2px]">people</Text>
              </View>
            </View>

            {/* Custom Range Slider exact match to image */}
            <TouchableOpacity 
               activeOpacity={1} 
               onPress={handleTrackPress} 
               className="h-10 justify-center my-1"
            >
              <View className="h-[3px] bg-gray-700 rounded-full w-full relative">
                {/* Active Track */}
                <View 
                   className="h-full bg-purple-600 rounded-full absolute left-0" 
                   style={{ width: `${((maxPeople - 2) / 8) * 100}%` }} 
                />
                {/* Thumb */}
                <View 
                   className="w-[18px] h-[18px] bg-[#ec4899] rounded-full absolute top-1/2 -mt-[9px] shadow-[0_0_12px_rgba(236,72,153,0.9)]" 
                   style={{ left: `${((maxPeople - 2) / 8) * 100}%`, marginLeft: -9 }} 
                />
              </View>
            </TouchableOpacity>
            
            <View className="flex-row justify-between -mt-1 px-1">
               <Text className="text-gray-500 text-[11px] font-medium">2</Text>
               <Text className="text-gray-500 text-[11px] font-medium">10</Text>
            </View>
          </Animated.View>

          {/* Description Section */}
          <Animated.View entering={FadeInDown.delay(350)} className="bg-[#181820] rounded-[28px] p-6 mb-8 border border-white/5 shadow-2xl">
            <View className="flex-row items-center gap-3 mb-5">
              <View className="w-10 h-10 rounded-[14px] bg-[#4f46e5]/20 flex items-center justify-center">
                <Ionicons name="reorder-four" size={22} color="#818cf8" />
              </View>
              <View>
                <Text className="text-[17px] font-bold text-white">Description</Text>
                <Text className="text-[11px] text-gray-400">Optional details</Text>
              </View>
            </View>

            <TextInput
              className="w-full px-5 py-[14px] bg-[#111118] border border-white/5 rounded-2xl text-[13px] text-white font-medium text-left leading-5"
              placeholder="Tell people what to expect..."
              placeholderTextColor="#6b7280"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              value={description}
              onChangeText={setDescription}
              style={{ minHeight: 90 }}
            />
          </Animated.View>

          {/* Action Buttons */}
          <Animated.View entering={FadeInDown.delay(400)} className="mb-4">
            <TouchableOpacity 
              onPress={handleCreatePlan}
              disabled={loading}
              activeOpacity={0.9} 
              className="w-full rounded-[20px] overflow-hidden shadow-[0_15px_30px_rgba(236,72,153,0.3)] border border-pink-500/20 mb-3"
            >
              <LinearGradient
                colors={['#b428d4', '#f13f8d']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="py-[16px] flex-row items-center justify-center"
              >
                {loading ? (
                  <ActivityIndicator color="white" size="small" />
                ) : (
                  <>
                    <Text className="text-white text-[17px] font-extrabold mr-2 tracking-wide">Create Plan</Text>
                    <Text className="text-lg -translate-y-[1px]">🚀</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              activeOpacity={0.8}
              className="w-full py-[16px] rounded-[20px] bg-[#181820] border border-white/5 items-center justify-center shadow-lg"
            >
              <Text className="text-gray-300 font-bold text-[15px]">Save as Draft</Text>
            </TouchableOpacity>
          </Animated.View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
