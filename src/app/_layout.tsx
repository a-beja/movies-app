import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import "./global.css";

const queryClient = new QueryClient();

const RootLayout = () => (
  <QueryClientProvider client={queryClient}>
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
    <StatusBar barStyle="dark-content" />
  </QueryClientProvider>
);

export default RootLayout;
