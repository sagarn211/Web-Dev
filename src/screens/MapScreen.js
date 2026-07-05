import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  SafeAreaView,
  Platform,
  Dimensions,
  StatusBar,
} from "react-native";
import MapView, { Marker, PROVIDER_DEFAULT } from "react-native-maps";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

const PLAN_LOCATIONS = [
  { id: "1", lat: 37.7749, lng: -122.4194 },
  { id: "2", lat: 37.7849, lng: -122.4094 },
  { id: "3", lat: 37.7649, lng: -122.4294 },
  { id: "4", lat: 37.7949, lng: -122.4394 },
  { id: "5", lat: 37.7549, lng: -122.4494 },
  { id: "6", lat: 37.7849, lng: -122.4394 },
  { id: "7", lat: 37.7649, lng: -122.4094 },
  { id: "8", lat: 37.7949, lng: -122.4194 },
];

const PLANS = [
  {
    id: "1",
    title: "Jazz Night Vibes",
    distance: "0.8 km away",
    emoji: "🎵",
    gradientColors: ["#a855f7", "#ec4899"],
    time: "Tonight, 8 PM",
    location: "Blue Moon Bar",
    attendees: 8,
    extraCount: 5,
    liked: true,
    avatars: [
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg",
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg",
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-8.jpg",
    ],
  },
  {
    id: "2",
    title: "Pizza & Chill",
    distance: "1.2 km away",
    emoji: "🍕",
    gradientColors: ["#3b82f6", "#a855f7"],
    time: "Tomorrow, 7 PM",
    location: "Mario's Pizza",
    attendees: 3,
    extraCount: 0,
    liked: true,
    avatars: [
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg",
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-6.jpg",
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-9.jpg",
    ],
  },
  {
    id: "3",
    title: "Morning Coffee Run",
    distance: "0.5 km away",
    emoji: "☕",
    gradientColors: ["#ec4899", "#a855f7"],
    time: "Today, 9 AM",
    location: "Brew House",
    attendees: 4,
    extraCount: 2,
    liked: false,
    avatars: [
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-1.jpg",
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-7.jpg",
    ],
  },
  {
    id: "4",
    title: "Gaming Marathon",
    distance: "2.1 km away",
    emoji: "🎮",
    gradientColors: ["#eab308", "#f97316"],
    time: "Saturday, 2 PM",
    location: "Game Zone",
    attendees: 6,
    extraCount: 3,
    liked: false,
    avatars: [
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-4.jpg",
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-8.jpg",
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg",
    ],
  },
  {
    id: "5",
    title: "Morning Jog",
    distance: "1.8 km away",
    emoji: "🏃",
    gradientColors: ["#22c55e", "#10b981"],
    time: "Tomorrow, 6 AM",
    location: "Central Park",
    attendees: 2,
    extraCount: 0,
    liked: false,
    avatars: [
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg",
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-9.jpg",
    ],
  },
];

// ─── Custom map style (dark/night theme) ─────────────────────────────────────
const DARK_MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#1a1a2e" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0d0d1a" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#6b7280" }] },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#9ca3af" }],
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#6b7280" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#162032" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#262640" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#1a1a2e" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#3b3b6e" }],
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#1e1e3a" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#0d1a2a" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#374151" }],
  },
];

// ─── Plan Card component ──────────────────────────────────────────────────────
function PlanCard({ plan, onJoin }) {
  const [liked, setLiked] = useState(plan.liked);

  return (
    <View
      style={{
        width: 290,
        backgroundColor: "rgba(18,18,30,0.96)",
        borderRadius: 24,
        padding: 16,
        marginRight: 12,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      {/* Header */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1 }}>
          <LinearGradient
            colors={plan.gradientColors}
            style={{ width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" }}
          >
            <Text style={{ fontSize: 18 }}>{plan.emoji}</Text>
          </LinearGradient>
          <View style={{ flex: 1 }}>
            <Text style={{ color: "white", fontSize: 14, fontWeight: "700" }} numberOfLines={1}>
              {plan.title}
            </Text>
            <Text style={{ color: "#6b7280", fontSize: 11, marginTop: 1 }}>{plan.distance}</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => setLiked(!liked)}
          style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.05)", alignItems: "center", justifyContent: "center" }}
        >
          <Ionicons name={liked ? "heart" : "heart-outline"} size={16} color={liked ? "#ec4899" : "#6b7280"} />
        </TouchableOpacity>
      </View>

      {/* Avatars */}
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <View style={{ flexDirection: "row" }}>
          {plan.avatars.slice(0, 3).map((uri, i) => (
            <Image
              key={i}
              source={{ uri }}
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                borderWidth: 2,
                borderColor: "#0a0a1a",
                marginLeft: i === 0 ? 0 : -8,
              }}
            />
          ))}
          {plan.extraCount > 0 && (
            <View
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                backgroundColor: "#7c3aed",
                borderWidth: 2,
                borderColor: "#0a0a1a",
                marginLeft: -8,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "white", fontSize: 9, fontWeight: "900" }}>+{plan.extraCount}</Text>
            </View>
          )}
        </View>
        <Text style={{ color: "#6b7280", fontSize: 11 }}>{plan.attendees} attending</Text>
      </View>

      {/* Meta info */}
      <View style={{ flexDirection: "row", gap: 16, marginBottom: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
          <Ionicons name="time-outline" size={12} color="#22d3ee" />
          <Text style={{ color: "#d1d5db", fontSize: 11 }}>{plan.time}</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
          <Ionicons name="location" size={12} color="#ec4899" />
          <Text style={{ color: "#d1d5db", fontSize: 11 }}>{plan.location}</Text>
        </View>
      </View>

      {/* Join Button */}
      <TouchableOpacity onPress={() => onJoin?.(plan)} style={{ borderRadius: 12, overflow: "hidden" }}>
        <LinearGradient
          colors={["#7c3aed", "#06b6d4"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ paddingVertical: 11, alignItems: "center" }}
        >
          <Text style={{ color: "white", fontSize: 13, fontWeight: "700" }}>Join Plan</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

// ─── Custom Marker ────────────────────────────────────────────────────────────
function CustomMarker({ selected }) {
  return (
    <View style={{ alignItems: "center" }}>
      <LinearGradient
        colors={selected ? ["#ec4899", "#a855f7"] : ["#7c3aed", "#06b6d4"]}
        style={{
          width: 36,
          height: 36,
          borderRadius: 18,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: selected ? "#ec4899" : "#7c3aed",
          shadowOpacity: 0.8,
          shadowRadius: 8,
          elevation: 8,
        }}
      >
        <Ionicons name="location" size={20} color="white" />
      </LinearGradient>
      <View
        style={{
          width: 0,
          height: 0,
          borderLeftWidth: 6,
          borderRightWidth: 6,
          borderTopWidth: 8,
          borderStyle: "solid",
          backgroundColor: "transparent",
          borderLeftColor: "transparent",
          borderRightColor: "transparent",
          borderTopColor: selected ? "#ec4899" : "#7c3aed",
          marginTop: -2,
        }}
      />
    </View>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function MapScreen({ navigation }) {
  const [selectedMarker, setSelectedMarker] = useState(null);
  const mapRef = useRef(null);

  const centerOnUser = () => {
    mapRef.current?.animateToRegion({
      latitude: 37.7749,
      longitude: -122.4194,
      latitudeDelta: 0.04,
      longitudeDelta: 0.04,
    }, 800);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0a0a1a" }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* ── Full Screen Map ── */}
      <MapView
        ref={mapRef}
        style={{ position: "absolute", width, height }}
        provider={PROVIDER_DEFAULT}
        customMapStyle={DARK_MAP_STYLE}
        initialRegion={{
          latitude: 37.7749,
          longitude: -122.4194,
          latitudeDelta: 0.06,
          longitudeDelta: 0.06,
        }}
        showsUserLocation
        showsMyLocationButton={false}
        showsCompass={false}
      >
        {PLAN_LOCATIONS.map((loc) => (
          <Marker
            key={loc.id}
            coordinate={{ latitude: loc.lat, longitude: loc.lng }}
            onPress={() => setSelectedMarker(loc.id)}
            anchor={{ x: 0.5, y: 1 }}
          >
            <CustomMarker selected={selectedMarker === loc.id} />
          </Marker>
        ))}
      </MapView>

      {/* ── Top Search Bar ── */}
      <SafeAreaView style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 100 }}>
        <Animated.View
          entering={FadeInDown.delay(100)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingHorizontal: 16,
            paddingTop: Platform.OS === "android" ? 40 : 8,
            paddingBottom: 12,
          }}
        >
          <TouchableOpacity
            onPress={() => navigation.navigate("Main", { screen: "Explore" })}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: "rgba(18,18,30,0.9)",
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.1)",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="chevron-back" size={22} color="white" />
          </TouchableOpacity>

          <View
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "rgba(18,18,30,0.92)",
              borderRadius: 18,
              paddingHorizontal: 14,
              paddingVertical: 11,
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.08)",
              gap: 10,
            }}
          >
            <Ionicons name="search" size={18} color="#22d3ee" />
            <TextInput
              placeholder="Search locations, events..."
              placeholderTextColor="#4b5563"
              style={{ flex: 1, color: "white", fontSize: 14, padding: 0 }}
            />
            <TouchableOpacity style={{ borderRadius: 12, overflow: "hidden" }}>
              <LinearGradient
                colors={["#7c3aed", "#06b6d4"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ width: 32, height: 32, borderRadius: 12, alignItems: "center", justifyContent: "center" }}
              >
                <Ionicons name="options" size={15} color="white" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </SafeAreaView>

      {/* ── Top Right Floating Buttons ── */}
      <Animated.View
        entering={FadeInDown.delay(200)}
        style={{
          position: "absolute",
          top: Platform.OS === "android" ? 110 : 100,
          right: 16,
          zIndex: 100,
          gap: 10,
        }}
      >
        <TouchableOpacity
          onPress={centerOnUser}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: "rgba(18,18,30,0.9)",
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.1)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="locate" size={20} color="#22d3ee" />
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: "rgba(18,18,30,0.9)",
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.1)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="layers" size={20} color="white" />
        </TouchableOpacity>
      </Animated.View>

      {/* ── Floating "+" Create Button ── */}
      <Animated.View
        entering={FadeInUp.delay(300)}
        style={{
          position: "absolute",
          bottom: 230,
          right: 16,
          zIndex: 100,
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.navigate("CreatePlan")}
          style={{ borderRadius: 28, overflow: "hidden" }}
        >
          <LinearGradient
            colors={["#7c3aed", "#06b6d4"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              alignItems: "center",
              justifyContent: "center",
              shadowColor: "#7c3aed",
              shadowOpacity: 0.7,
              shadowRadius: 14,
              elevation: 12,
            }}
          >
            <Ionicons name="add" size={28} color="white" />
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      {/* ── Bottom Plan Cards ── */}
      <Animated.View
        entering={FadeInUp.delay(150)}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          paddingBottom: Platform.OS === "ios" ? 30 : 16,
        }}
      >
        {/* Label row */}
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, marginBottom: 10 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#a855f7" }} />
            <Text style={{ color: "white", fontSize: 13, fontWeight: "700" }}>12 Plans Nearby</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate("Main", { screen: "Explore" })}>
            <Text style={{ color: "#22d3ee", fontSize: 12, fontWeight: "700" }}>View All</Text>
          </TouchableOpacity>
        </View>

        {/* Horizontal scrollable cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
        >
          {PLANS.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onJoin={(p) => navigation.navigate("PlanDetail", { plan: p })}
            />
          ))}
        </ScrollView>
      </Animated.View>
    </View>
  );
}
