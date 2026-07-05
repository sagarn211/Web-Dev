import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import Animated, { FadeInDown, FadeInUp, Layout } from "react-native-reanimated";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import ImagePicker from "react-native-image-crop-picker";
import LinearGradient from "react-native-linear-gradient";
import AnimatedBackground from "../components/AnimatedBackground";
import { updateProfile } from "../api/userService";
import { useAuth } from "../context/AuthContext";


const INTERESTS = [
  { id: "movies", label: "Movies", icon: "film", color: "#c084fc", bg: "rgba(192, 132, 252, 0.2)" },
  { id: "music", label: "Music", icon: "music", color: "#f472b6", bg: "rgba(244, 114, 182, 0.2)" },
  { id: "tech", label: "Tech", icon: "laptop-code", color: "#60a5fa", bg: "rgba(96, 165, 250, 0.2)" },
  { id: "food", label: "Food", icon: "utensils", color: "#fb923c", bg: "rgba(251, 146, 60, 0.2)" },
  { id: "sports", label: "Sports", icon: "futbol", color: "#4ade80", bg: "rgba(74, 222, 128, 0.2)" },
  { id: "travel", label: "Travel", icon: "plane", color: "#22d3ee", bg: "rgba(34, 211, 238, 0.2)" },
  { id: "art", label: "Art", icon: "palette", color: "#c084fc", bg: "rgba(192, 132, 252, 0.2)" },
  { id: "gaming", label: "Gaming", icon: "gamepad", color: "#f472b6", bg: "rgba(244, 114, 182, 0.2)" },
  { id: "reading", label: "Reading", icon: "book", color: "#60a5fa", bg: "rgba(96, 165, 250, 0.2)" },
  { id: "fitness", label: "Fitness", icon: "dumbbell", color: "#4ade80", bg: "rgba(74, 222, 128, 0.2)" },
  { id: "photo", label: "Photo", icon: "camera", color: "#facc15", bg: "rgba(250, 204, 21, 0.2)" },
  { id: "fashion", label: "Fashion", icon: "tshirt", color: "#f472b6", bg: "rgba(244, 114, 182, 0.2)" },
];

export default function ProfileSetupScreen({ navigation }) {
  const { updateUser, logout } = useAuth();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
        includeBase64: false,
        mediaType: "photo",
      });
      setAvatar(image.path);
    } catch (error) {
      if (error.message !== "User cancelled image selection") {
        console.error(error);
        Alert.alert("Error", "Could not select image. Please try again.");
      }
    }
  };

  const toggleInterest = (id) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(selectedInterests.filter((item) => item !== id));
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const handleContinue = async () => {
    if (!name || !age || !bio) {
      Alert.alert("Required Fields", "Please fill in your name, age, and bio.");
      return;
    }

    setLoading(true);
    try {
      const response = await updateProfile({
        name,
        age: parseInt(age),
        bio,
        interests: selectedInterests,
        isProfileComplete: true,
      });

      // Update local context to trigger navigation to Main
      await updateUser(response.data.data);
      
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error(error);
      Alert.alert("Profile Update Failed", error.response?.data?.message || "Could not save your profile. Please try again.");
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
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="flex-row items-center justify-between mt-14 mb-4">
            <TouchableOpacity
              onPress={() => navigation.canGoBack() ? navigation.goBack() : logout()}
              className="w-10 h-10 rounded-xl bg-white/5 items-center justify-center border border-white/10"
            >
              <Ionicons name="arrow-back" size={24} color="#d1d5db" />
            </TouchableOpacity>
            <Text className="text-gray-400 text-sm font-medium">Step 1 of 2</Text>
          </View>

          {/* Progress Bar */}
          <View className="h-1.5 w-full bg-white/10 rounded-full mb-8 overflow-hidden">
            <Animated.View 
              entering={FadeInUp.delay(300)}
              className="h-full bg-purple-500 w-1/2 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" 
            />
          </View>

          {/* Title Section */}
          <Animated.View entering={FadeInDown.delay(200)} className="mb-8">
            <Text className="text-4xl font-bold text-white mb-2">
              Create Your <Text className="text-purple-400">Profile</Text>
            </Text>
            <Text className="text-gray-400 text-sm">Let's make you stand out! ✨</Text>
          </Animated.View>

          {/* Avatar Section */}
          <Animated.View entering={FadeInDown.delay(300)} className="items-center mb-8">
            <TouchableOpacity 
              onPress={pickImage}
              className="relative"
              activeOpacity={0.9}
            >
              <View className="w-36 h-36 rounded-full glass-card border-4 border-purple-500/30 overflow-hidden shadow-2xl">
                {avatar ? (
                  <Image source={{ uri: avatar }} className="w-full h-full object-cover" />
                ) : (
                  <Image 
                    source={{ uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg" }} 
                    className="w-full h-full object-cover" 
                  />
                )}
                <View className="absolute inset-0 bg-black/40 items-center justify-center">
                   <Ionicons name="camera" size={32} color="white" />
                   <Text className="text-[10px] text-white font-medium mt-1">Change Photo</Text>
                </View>
              </View>
              <View className="absolute bottom-0 right-0 w-12 h-12 bg-purple-600 rounded-full items-center justify-center border-4 border-[#0a0a1a]">
                <Ionicons name="add" size={24} color="white" />
              </View>
            </TouchableOpacity>
          </Animated.View>

          {/* Form Fields */}
          <Animated.View entering={FadeInDown.delay(400)} className="space-y-6">
            <View className="space-y-2">
              <Text className="text-sm font-medium text-gray-300 ml-1">Full Name</Text>
              <View className="relative">
                <View className="absolute left-4 top-[14px] z-10">
                  <Ionicons name="person-outline" size={20} color="#6b7280" />
                </View>
                <TextInput
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white"
                  placeholder="Enter your name"
                  placeholderTextColor="#4b5563"
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </View>

            <View className="space-y-2">
              <Text className="text-sm font-medium text-gray-300 ml-1">Age</Text>
              <View className="relative">
                <View className="absolute left-4 top-[14px] z-10">
                   <MaterialCommunityIcons name="cake-variant-outline" size={20} color="#6b7280" />
                </View>
                <TextInput
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white"
                  placeholder="18"
                  placeholderTextColor="#4b5563"
                  keyboardType="numeric"
                  value={age}
                  onChangeText={setAge}
                />
              </View>
            </View>

            <View className="space-y-2">
              <Text className="text-sm font-medium text-gray-300 ml-1">Bio</Text>
              <View className="relative">
                <View className="absolute left-4 top-[14px] z-10">
                  <MaterialCommunityIcons name="pencil-outline" size={20} color="#6b7280" />
                </View>
                <TextInput
                  className="w-full bg-[#0f0f2a] border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white min-h-[120px]"
                  placeholder="Tell us about yourself..."
                  placeholderTextColor="#4b5563"
                  multiline
                  maxLength={150}
                  textAlignVertical="top"
                  value={bio}
                  onChangeText={setBio}
                />
                <TouchableOpacity className="absolute top-4 right-4">
                  <MaterialCommunityIcons name="arrow-expand" size={20} color="white" />
                </TouchableOpacity>
                <View className="absolute bottom-2 right-4">
                  <Text className={`text-[10px] ${bio.length > 140 ? 'text-pink-500' : 'text-gray-500'}`}>
                    {bio.length}/150
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>

          {/* Interests Section */}
          <Animated.View entering={FadeInDown.delay(500)} className="mt-8">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-sm font-medium text-gray-300 ml-1">Interests</Text>
              <Text className="text-xs text-gray-500">Select all that apply</Text>
            </View>

            <View className="flex-row flex-wrap -mx-2">
              {INTERESTS.map((interest) => {
                const isSelected = selectedInterests.includes(interest.id);
                return (
                  <View key={interest.id} className="w-1/2 px-2 pb-4">
                    <TouchableOpacity
                      onPress={() => toggleInterest(interest.id)}
                      activeOpacity={0.7}
                      className={`flex-row items-center p-3 rounded-2xl border ${
                        isSelected ? 'bg-purple-600/20 border-purple-500' : 'bg-white/5 border-white/10'
                      }`}
                      style={{ height: 75 }}
                    >
                      <View 
                        className="w-10 h-10 rounded-xl items-center justify-center mr-3"
                        style={{ backgroundColor: isSelected ? 'rgba(168,85,247,0.3)' : interest.bg }}
                      >
                        <FontAwesome5 name={interest.icon} size={16} color={isSelected ? 'white' : interest.color} />
                      </View>
                      <Text className={`font-semibold text-base ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                        {interest.label}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </Animated.View>

          {/* CTA Section */}
          <Animated.View entering={FadeInDown.delay(600)} className="mt-12 mb-10">
            <TouchableOpacity
              onPress={handleContinue}
              disabled={loading}
              activeOpacity={0.8}
              className="w-full rounded-[20px] overflow-hidden shadow-2xl"
            >
              <LinearGradient
                colors={['#a855f7', '#3b82f6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="py-4 flex-row items-center justify-center"
              >
                {loading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <>
                    <Text className="text-white font-bold text-xl mr-2">Continue</Text>
                    <Text className="text-2xl">🚀</Text>
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>
            
            {/* Help Button Floating-style */}
            <View className="flex-row items-center justify-between mt-6">
              <Text className="text-[10px] text-gray-500 uppercase tracking-widest flex-1">
                You can always change this later in settings
              </Text>
              <TouchableOpacity className="bg-purple-600 rounded-full px-4 py-2 flex-row items-center">
                <Ionicons name="help-circle" size={16} color="white" />
                <Text className="text-white font-bold ml-1">Help</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AnimatedBackground>
  );
}
