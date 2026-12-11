import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, Text, useWindowDimensions, View } from "react-native";

import { LinearGradient } from "expo-linear-gradient";

interface Props {
  poster: string;
  originalTitle: string;
  title: string;
}

const MovieHeader = ({ poster, originalTitle, title }: Props) => {
  const { height: screenHeight } = useWindowDimensions();

  return (
    <>
      <View style={{ height: screenHeight * 0.72 }} className="shadow-xl shadow-black/20">
        <View className="relative flex-1 overflow-hidden rounded-[25px]">
          <Image source={{ uri: poster }} resizeMode="cover" className="h-full w-full" />
          <LinearGradient
            colors={[
              "rgba(0,0,0,0.32)",
              "rgba(0,0,0,0.2)",
              "rgba(0,0,0,0.08)",
              "transparent",
            ]}
            locations={[0, 0.35, 0.72, 1]}
            start={[0, 0]}
            pointerEvents="none"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "70%",
            }}
          />
          <Pressable
            accessibilityLabel="Volver"
            accessibilityRole="button"
            onPress={() => router.dismiss()}
            className="absolute left-4 top-12 h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40"
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </Pressable>
        </View>
      </View>

      <View className="mt-4 px-5">
        <Text className="text-sm text-neutral-500">{originalTitle}</Text>
        <Text className="text-2xl font-bold text-neutral-900">{title}</Text>
      </View>
    </>
  );
};
export default MovieHeader;
