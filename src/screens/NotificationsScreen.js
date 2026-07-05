import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
  Platform,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import AnimatedBackground from "../components/AnimatedBackground";

const FILTERS = ["All (5)", "Events", "Social", "System"];

// ─── Reusable notification row ────────────────────────────────────────────────
function NotifRow({ children, unread, opacity = 1 }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={{
        backgroundColor: "rgba(28,28,36,0.85)",
        borderRadius: 20,
        padding: 16,
        borderWidth: 1,
        borderColor: unread
          ? "rgba(168,85,247,0.2)"
          : "rgba(255,255,255,0.05)",
        opacity,
        marginBottom: 10,
      }}
    >
      {children}
    </TouchableOpacity>
  );
}

function Row({ children }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 14 }}>
      {children}
    </View>
  );
}

function TimeStamp({ time }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 6 }}>
      <Ionicons name="time-outline" size={11} color="#6b7280" />
      <Text style={{ color: "#6b7280", fontSize: 11 }}>{time}</Text>
    </View>
  );
}

function UnreadDot({ color = "#a855f7" }) {
  return (
    <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color, marginTop: 4 }} />
  );
}

function AvatarBadge({ src, emoji, badgeColor, badgeIcon }) {
  return (
    <View style={{ position: "relative", width: 48, height: 48 }}>
      {src ? (
        <Image source={{ uri: src }} style={{ width: 48, height: 48, borderRadius: 24 }} />
      ) : (
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: "rgba(168,85,247,0.2)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {emoji ? (
            <Text style={{ fontSize: 22 }}>{emoji}</Text>
          ) : null}
        </View>
      )}
      {badgeIcon && (
        <View
          style={{
            position: "absolute",
            bottom: -2,
            right: -2,
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: badgeColor || "#a855f7",
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 2,
            borderColor: "#111114",
          }}
        >
          <Ionicons name={badgeIcon} size={10} color="white" />
        </View>
      )}
    </View>
  );
}

function SectionLabel({ label }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12, marginTop: 4 }}>
      <Text style={{ color: "#6b7280", fontSize: 11, fontWeight: "700", letterSpacing: 1.5, textTransform: "uppercase" }}>
        {label}
      </Text>
    </View>
  );
}

// ──────────────────────────────────────────────────────────────────────────────

export default function NotificationsScreen({ navigation }) {
  const [activeFilter, setActiveFilter] = useState(0);

  return (
    <AnimatedBackground>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 20,
            paddingTop: Platform.OS === "android" ? 40 : 12,
            paddingBottom: 12,
          }}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: "rgba(28,28,36,0.9)",
              borderWidth: 1, borderColor: "rgba(255,255,255,0.05)",
              alignItems: "center", justifyContent: "center",
            }}
          >
            <Ionicons name="chevron-back" size={22} color="white" />
          </TouchableOpacity>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Text style={{ color: "white", fontSize: 18, fontWeight: "800" }}>Notifications</Text>
            <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: "#a855f7", alignItems: "center", justifyContent: "center" }}>
              <Text style={{ color: "white", fontSize: 11, fontWeight: "900" }}>5</Text>
            </View>
          </View>

          <TouchableOpacity
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: "rgba(28,28,36,0.9)",
              borderWidth: 1, borderColor: "rgba(255,255,255,0.05)",
              alignItems: "center", justifyContent: "center",
            }}
          >
            <Ionicons name="checkmark-done" size={18} color="#22d3ee" />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}
        >
          {/* Filter Tabs */}
          <Animated.View entering={FadeInDown.delay(100)}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, paddingVertical: 8, paddingBottom: 16 }}
            >
              {FILTERS.map((f, i) => (
                <TouchableOpacity
                  key={f}
                  onPress={() => setActiveFilter(i)}
                  style={{ borderRadius: 30, overflow: "hidden" }}
                >
                  {i === activeFilter ? (
                    <LinearGradient
                      colors={["#b428d4", "#06b6d4"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={{ paddingHorizontal: 18, paddingVertical: 10 }}
                    >
                      <Text style={{ color: "white", fontSize: 13, fontWeight: "700" }}>{f}</Text>
                    </LinearGradient>
                  ) : (
                    <View
                      style={{
                        paddingHorizontal: 18, paddingVertical: 10,
                        backgroundColor: "rgba(28,28,36,0.9)",
                        borderWidth: 1, borderColor: "rgba(255,255,255,0.06)",
                        borderRadius: 30,
                      }}
                    >
                      <Text style={{ color: "#9ca3af", fontSize: 13, fontWeight: "600" }}>{f}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>

          {/* TODAY */}
          <Animated.View entering={FadeInUp.delay(150)}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <Text style={{ color: "#6b7280", fontSize: 11, fontWeight: "700", letterSpacing: 1.5, textTransform: "uppercase" }}>Today</Text>
              <TouchableOpacity>
                <Text style={{ color: "#22d3ee", fontSize: 11, fontWeight: "700" }}>Mark all read</Text>
              </TouchableOpacity>
            </View>

            {/* 1 — New Join */}
            <NotifRow unread>
              <Row>
                <AvatarBadge
                  src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg"
                  badgeColor="#a855f7"
                  badgeIcon="person-add"
                />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19 }}>
                    <Text style={{ fontWeight: "700" }}>Rahul Kumar</Text> joined your plan{" "}
                    <Text style={{ fontWeight: "700", color: "#22d3ee" }}>"Weekend Brunch Vibes"</Text>
                  </Text>
                  <TimeStamp time="2 min ago" />
                </View>
                <UnreadDot color="#a855f7" />
              </Row>
            </NotifRow>

            {/* 2 — New Messages */}
            <NotifRow unread>
              <Row>
                <View style={{ position: "relative", width: 48, height: 48 }}>
                  <LinearGradient
                    colors={["rgba(6,182,212,0.3)", "rgba(168,85,247,0.3)"]}
                    style={{ width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" }}
                  >
                    <Ionicons name="chatbubble" size={22} color="#22d3ee" />
                  </LinearGradient>
                  <View style={{ position: "absolute", bottom: -2, right: -2, width: 20, height: 20, borderRadius: 10, backgroundColor: "#06b6d4", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#111114" }}>
                    <Text style={{ color: "white", fontSize: 10, fontWeight: "900" }}>3</Text>
                  </View>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19 }}>
                    New messages in{" "}
                    <Text style={{ fontWeight: "700", color: "#c084fc" }}>"Avengers Night Out"</Text>
                  </Text>
                  <Text style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }} numberOfLines={1}>
                    Sophie: Can't wait to see you all! 🎉
                  </Text>
                  <TimeStamp time="15 min ago" />
                </View>
                <UnreadDot color="#06b6d4" />
              </Row>
            </NotifRow>

            {/* 3 — Event Reminder */}
            <NotifRow unread>
              <Row>
                <LinearGradient
                  colors={["rgba(236,72,153,0.3)", "rgba(168,85,247,0.3)"]}
                  style={{ width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" }}
                >
                  <Ionicons name="calendar-sharp" size={22} color="#f472b6" />
                </LinearGradient>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19 }}>
                    <Text style={{ fontWeight: "700", color: "#f472b6" }}>"Rooftop Sunset Session"</Text> starts in 2 hours
                  </Text>
                  <Text style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }}>Don't forget to check in when you arrive!</Text>
                  <TimeStamp time="1 hour ago" />
                </View>
                <UnreadDot color="#ec4899" />
              </Row>
            </NotifRow>

            {/* 4 — Badge Earned */}
            <NotifRow>
              <Row>
                <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: "rgba(234,179,8,0.2)", alignItems: "center", justifyContent: "center" }}>
                  <Text style={{ fontSize: 22 }}>🏆</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19 }}>
                    You earned a new badge:{" "}
                    <Text style={{ fontWeight: "700", color: "#facc15" }}>"Active User"</Text>
                  </Text>
                  <Text style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }}>Keep up the great work! 🔥</Text>
                  <TimeStamp time="3 hours ago" />
                </View>
              </Row>
            </NotifRow>

            {/* 5 — Friend Request */}
            <NotifRow>
              <Row>
                <AvatarBadge
                  src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-6.jpg"
                  badgeColor="#06b6d4"
                  badgeIcon="person-add"
                />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19, marginBottom: 10 }}>
                    <Text style={{ fontWeight: "700" }}>Emma Wilson</Text> wants to connect with you
                  </Text>
                  <View style={{ flexDirection: "row", gap: 10 }}>
                    <TouchableOpacity style={{ flex: 1, borderRadius: 12, overflow: "hidden" }}>
                      <LinearGradient
                        colors={["#b428d4", "#06b6d4"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={{ paddingVertical: 10, alignItems: "center" }}
                      >
                        <Text style={{ color: "white", fontSize: 13, fontWeight: "700" }}>Accept</Text>
                      </LinearGradient>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={{
                        paddingHorizontal: 18, paddingVertical: 10, borderRadius: 12,
                        backgroundColor: "rgba(255,255,255,0.07)",
                        borderWidth: 1, borderColor: "rgba(255,255,255,0.08)",
                      }}
                    >
                      <Text style={{ color: "#9ca3af", fontSize: 13, fontWeight: "600" }}>Ignore</Text>
                    </TouchableOpacity>
                  </View>
                  <TimeStamp time="5 hours ago" />
                </View>
              </Row>
            </NotifRow>
          </Animated.View>

          {/* YESTERDAY */}
          <Animated.View entering={FadeInUp.delay(300)} style={{ marginTop: 8 }}>
            <SectionLabel label="Yesterday" />

            {/* 6 — Event Completed */}
            <NotifRow opacity={0.72}>
              <Row>
                <LinearGradient
                  colors={["rgba(74,222,128,0.25)", "rgba(16,185,129,0.25)"]}
                  style={{ width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" }}
                >
                  <Ionicons name="checkmark-circle" size={24} color="#4ade80" />
                </LinearGradient>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19 }}>
                    You attended{" "}
                    <Text style={{ fontWeight: "700", color: "#4ade80" }}>"Jazz Night at Blue Moon"</Text>
                  </Text>
                  <Text style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }}>Rate your experience to help others!</Text>
                  <TimeStamp time="Yesterday, 11:30 PM" />
                </View>
              </Row>
            </NotifRow>

            {/* 7 — Like */}
            <NotifRow opacity={0.72}>
              <Row>
                <AvatarBadge
                  src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-9.jpg"
                  badgeColor="#ec4899"
                  badgeIcon="heart"
                />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19 }}>
                    <Text style={{ fontWeight: "700" }}>Marcus Johnson</Text> and{" "}
                    <Text style={{ fontWeight: "700" }}>12 others</Text> liked your event
                  </Text>
                  <TimeStamp time="Yesterday, 6:45 PM" />
                </View>
              </Row>
            </NotifRow>

            {/* 8 — Comment */}
            <NotifRow opacity={0.72}>
              <Row>
                <AvatarBadge
                  src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg"
                  badgeColor="#06b6d4"
                  badgeIcon="chatbubble"
                />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19 }}>
                    <Text style={{ fontWeight: "700" }}>Priya Sharma</Text> commented on your plan
                  </Text>
                  <Text style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }} numberOfLines={1}>
                    "This looks amazing! Count me in! 🙌"
                  </Text>
                  <TimeStamp time="Yesterday, 2:15 PM" />
                </View>
              </Row>
            </NotifRow>
          </Animated.View>

          {/* THIS WEEK */}
          <Animated.View entering={FadeInUp.delay(450)} style={{ marginTop: 8 }}>
            <SectionLabel label="This Week" />

            {/* 9 — Trust Score */}
            <NotifRow opacity={0.6}>
              <Row>
                <LinearGradient
                  colors={["rgba(168,85,247,0.25)", "rgba(6,182,212,0.25)"]}
                  style={{ width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" }}
                >
                  <Ionicons name="trending-up" size={22} color="#a855f7" />
                </LinearGradient>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19 }}>
                    Your Trust Score increased to{" "}
                    <Text style={{ fontWeight: "700", color: "#c084fc" }}>80</Text>
                  </Text>
                  <Text style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }}>You're now in the top 15%! 🎉</Text>
                  <TimeStamp time="3 days ago" />
                </View>
              </Row>
            </NotifRow>

            {/* 10 — Invitation */}
            <NotifRow opacity={0.6}>
              <Row>
                <AvatarBadge
                  src="https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-8.jpg"
                  badgeColor="#ec4899"
                  badgeIcon="mail"
                />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19 }}>
                    <Text style={{ fontWeight: "700" }}>Alex Chen</Text> invited you to{" "}
                    <Text style={{ fontWeight: "700", color: "#f472b6" }}>"Tech Meetup 2024"</Text>
                  </Text>
                  <TimeStamp time="5 days ago" />
                </View>
              </Row>
            </NotifRow>

            {/* 11 — System */}
            <NotifRow opacity={0.6}>
              <Row>
                <LinearGradient
                  colors={["rgba(6,182,212,0.25)", "rgba(168,85,247,0.25)"]}
                  style={{ width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" }}
                >
                  <Ionicons name="sparkles" size={22} color="#22d3ee" />
                </LinearGradient>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "white", fontSize: 13, lineHeight: 19, fontWeight: "700" }}>
                    New features available!
                  </Text>
                  <Text style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }}>Check out our latest updates and improvements</Text>
                  <TimeStamp time="6 days ago" />
                </View>
              </Row>
            </NotifRow>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </AnimatedBackground>
  );
}
