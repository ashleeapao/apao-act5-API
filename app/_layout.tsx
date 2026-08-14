import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Products",
          headerShown: true,
        }}
      />

      <Stack.Screen
        name="product/[id]"
        options={{
          title: "Product Details",
          headerShown: true,
        }}
      />
    </Stack>
  );
}