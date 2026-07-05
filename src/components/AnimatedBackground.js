import React, { useEffect } from "react";
import { StyleSheet, View, Dimensions } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

const Particle = ({ delay, duration, startPos }) => {
  const translateY = useSharedValue(0);
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withTiming(-height, {
          duration,
          easing: Easing.linear,
        }),
        -1,
        false
      )
    );
    translateX.value = withDelay(
      delay,
      withRepeat(
        withTiming(Math.random() * 50 - 25, {
          duration: duration / 2,
          easing: Easing.inOut(Easing.quad),
        }),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.particle,
        { left: startPos.x, top: startPos.y },
        animatedStyle,
      ]}
    />
  );
};

const AnimatedBackground = ({ children }) => {
  const blob1Pos = useSharedValue(0);
  const blob2Pos = useSharedValue(0);

  useEffect(() => {
    blob1Pos.value = withRepeat(
      withTiming(1, { duration: 5000, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );
    blob2Pos.value = withRepeat(
      withTiming(1, { duration: 7000, easing: Easing.inOut(Easing.quad) }),
      -1,
      true
    );
  }, []);

  const blob1Style = useAnimatedStyle(() => ({
    transform: [
      { scale: 1 + blob1Pos.value * 0.2 },
      { translateX: blob1Pos.value * 20 },
    ],
  }));

  const blob2Style = useAnimatedStyle(() => ({
    transform: [
      { scale: 1 + blob2Pos.value * 0.3 },
      { translateX: -blob2Pos.value * 30 },
    ],
  }));

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#0a0b1e", "#10112e", "#0a0b1e"]}
        style={StyleSheet.absoluteFill}
      />

      {/* Animated Blobs */}
      <Animated.View
        style={[styles.blob, styles.blobPurple, blob1Style, { top: "15%", left: "10%" }]}
      />
      <Animated.View
        style={[styles.blob, styles.blobBlue, blob2Style, { bottom: "20%", right: "10%" }]}
      />
      <Animated.View
        style={[styles.blob, styles.blobPink, { top: "50%", right: "20%", opacity: 0.15 }]}
      />

      {/* Particles */}
      {[...Array(6)].map((_, i) => (
        <Particle
          key={i}
          delay={i * 1500}
          duration={8000 + Math.random() * 4000}
          startPos={{
            x: Math.random() * width,
            y: height + 20,
          }}
        />
      ))}

      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0b1e",
  },
  blob: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    opacity: 0.2,
  },
  blobPurple: {
    backgroundColor: "#a855f7",
    shadowColor: "#a855f7",
    shadowRadius: 100,
    shadowOpacity: 1,
    elevation: 20,
  },
  blobBlue: {
    backgroundColor: "#3b82f6",
    shadowColor: "#3b82f6",
    shadowRadius: 100,
    shadowOpacity: 1,
    elevation: 20,
  },
  blobPink: {
    backgroundColor: "#ec4899",
    shadowColor: "#ec4899",
    shadowRadius: 100,
    shadowOpacity: 1,
    elevation: 20,
  },
  particle: {
    position: "absolute",
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
  },
});

export default AnimatedBackground;
