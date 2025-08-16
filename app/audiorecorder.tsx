import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function AudioRecorder() {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [recordedURI, setRecordedURI] = useState<string | null>(null);

  useEffect(() => {
    Audio.requestPermissionsAsync();
  }, []);

  const startRecording = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== "granted") return;

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const newRecording = new Audio.Recording();
      await newRecording.prepareToRecordAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      await newRecording.startAsync();

      setRecording(newRecording);
    } catch (err) {
      console.error("Failed to start recording", err);
    }
  };

  const stopRecording = async () => {
    if (!recording) return;

    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setRecordedURI(uri);
    setRecording(null);
  };

  const playSound = async () => {
    if (!recordedURI) return;

    const { sound } = await Audio.Sound.createAsync({ uri: recordedURI });
    setSound(sound);
    await sound.playAsync();
  };

  return (
    <View className="flex-1 justify-center items-center bg-orange-200">
      <Text className="text-3xl font-bold mb-8 text-orange-900">
        🎙 Majdoor Audio Recorder
      </Text>

      {/* Mic / Stop Button */}
      <Pressable
        className="bg-orange-600 p-6 rounded-full shadow-lg"
        onPress={recording ? stopRecording : startRecording}
      >
        <Ionicons
          name={recording ? "stop" : "mic"}
          size={40}
          color="white"
        />
      </Pressable>

      {/* Play Button */}
      {recordedURI && (
        <Pressable
          className="bg-green-600 px-6 py-3 rounded-lg mt-6 shadow-md"
          onPress={playSound}
        >
          <Text className="text-white font-bold text-lg">▶ Play Recording</Text>
        </Pressable>
      )}
    </View>
  );
}
