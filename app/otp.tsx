import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Image, Pressable, Text, TextInput, View } from "react-native";

export default function OTP() {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const inputs = Array.from({ length: 6 }, () => useRef<TextInput>(null));
  const router = useRouter();

  const handleChange = (value: string, idx: number) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[idx] = value;
      setOtp(newOtp);
      if (value && idx < 5) inputs[idx + 1].current?.focus();
      if (!value && idx > 0) inputs[idx - 1].current?.focus();
    }
  };

  const handleKeyPress = (e: any, idx: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[idx] && idx > 0) {
      inputs[idx - 1].current?.focus();
    }
  };

  const handleSubmit = () => {
    const otpValue = otp.join("");
    if (!otpValue) {
      setError("OTP is required.");
      return;
    }
    if (!/^\d{6}$/.test(otpValue)) {
      setError("Enter a valid 6-digit OTP.");
      return;
    }
    setError("");
    router.push("/audiorecorder" as any);
  };

  return (
    <LinearGradient
      colors={["#E65100", "#FF9800", "#FFC107"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
    >
      <View className="bg-white rounded-2xl shadow-lg p-8 w-72 items-center">
        <View className="mb-6">
          <LinearGradient
            colors={["#E65100", "#FF9800", "#FFC107"]}
            style={{
              padding: 8,
              borderRadius: 999,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View className="bg-white rounded-full p-2">
              <Image
                source={require("../assets/images/react-logo.png")}
                style={{ width: 56, height: 56 }}
              />
            </View>
          </LinearGradient>
        </View>
        <Text className="text-2xl font-bold text-[#E65100] mb-6">OTP Verification</Text>
        <Text className="text-base text-gray-700 mb-4">Enter the 6-digit OTP</Text>
        <View className="flex-row justify-center mb-2 w-full">
          {otp.map((digit, idx) => (
            <TextInput
              key={idx}
              ref={inputs[idx]}
              className="border border-gray-300 rounded-lg w-10 h-12 mx-1 text-center text-xl bg-gray-50"
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(value) => handleChange(value, idx)}
              onKeyPress={(e) => handleKeyPress(e, idx)}
              placeholder="-"
              placeholderTextColor="#FFB74D"
              autoFocus={idx === 0}
            />
          ))}
        </View>
        {error ? (
          <Text className="text-red-500 text-sm mb-4 text-center w-full">{error}</Text>
        ) : null}
        <Pressable
          className="bg-[#E65100] rounded-lg px-4 py-3 w-full items-center"
          onPress={handleSubmit}
        >
          <Text className="text-white text-lg font-semibold">Verify</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}
