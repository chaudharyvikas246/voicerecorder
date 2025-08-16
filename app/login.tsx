import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, Pressable, Text, TextInput, View } from "react-native";

export default function Login() {
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    if (!number) {
      setError("Mobile number is required.");
      return;
    }
    if (!/^\d{10}$/.test(number)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    router.push("/otp");
  };

  return (
    <View className="flex-1 justify-center items-center"
      style={{
        backgroundColor: "#FF9800",
      }}
    >
      <View className="bg-white rounded-2xl shadow-lg p-8 w-80 items-center">
        <View className="mb-6">
          <View
            className="rounded-full p-2 items-center justify-center shadow-md"
            style={{
              backgroundColor: "#FF9800",
            }}
          >
            <View className="bg-white rounded-full p-2">
              <Image
                source={require("../assets/images/react-logo.png")}
                style={{ width: 56, height: 56 }}
              />
            </View>
          </View>
        </View>
        <Text className="text-2xl font-bold" style={{ color: "#FF5722" }}>Login</Text>
        <Text className="text-base text-gray-700 mb-4">
          Enter your mobile number
        </Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-4 py-3 mb-2 w-full text-lg"
          style={{
            borderColor: "#FF9800",
          }}
          keyboardType="number-pad"
          maxLength={10}
          value={number}
          onChangeText={(text) => {
            if (/^\d*$/.test(text)) {
              setNumber(text);
            }
          }}
          placeholder="Mobile Number"
          placeholderTextColor="#FFB74D"
        />
        {error ? (
          <Text className="text-red-500 text-sm mb-4 text-center w-full">
            {error}
          </Text>
        ) : null}
        <Pressable
          className="rounded-lg px-4 py-3 w-full items-center"
          style={{
            backgroundColor: "#FF5722",
          }}
          onPress={handleSubmit}
        >
          <Text className="text-white text-lg font-semibold">Submit</Text>
        </Pressable>
      </View>
    </View>
  );
}
