import { useState } from "react";
import { Text, TextInput, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import ThemedText from "../../../components/ThemedText";
import FontAwesome from '@expo/vector-icons/FontAwesome';

const TextInputModal = () => {
  const router = useRouter();
  const [text, setText] = useState("");

  const handleSubmit = async () => {
    console.log("Submitted:", text);
    try {
      const response = await fetch('http://10.0.2.2:5500/v1/entries', {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          text: text
        })
      })

      if (!response.ok) {
        throw new Error("error");
      }

      const responseJson = await response.json();
      console.log("response = ", responseJson)

    } catch (error) {
      console.log("Error creating entry: ", error);
    }
    
    closeModal();
  };

  const closeModal = () => {
    setText("");
    router.back();
  };

  const redirectToVoiceModal = async () => {
    setText("");
    router.replace("dashboard/(modal)/VoiceInput");
  }

  return (
    <Pressable style={styles.overlayContainer} onPress={closeModal}>
      <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
        <Pressable onPress={closeModal} style={styles.closeButton}>
          <Text style={styles.closeText}>×</Text>
        </Pressable>

        <ThemedText style={styles.title}>How are you doing today?</ThemedText>
        <ThemedText style={styles.subtext}>Record how your are feeling (e.g. symptoms, diet, activities, timestamps, etc.) </ThemedText>
        <ThemedText style={[styles.subtext, {color: "#626262ff", fontSize: 12}]}>Medical terms not required. Your entry will be translated into medical terms for analysis upon submit.</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Begin typing..."
          multiline
          value={text}
          onChangeText={setText}
          scrollEnabled={true}
          textAlignVertical="top"
        />

        <Pressable onPress={() => {setText("")}} style={({pressed}) => [styles.resetButton, pressed && styles.buttonPressed]}><Text style={styles.resetText}>Reset</Text></Pressable>

        {text && 
          <Pressable style={({pressed}) => [styles.submitButton, pressed && styles.buttonPressed]} onPress={handleSubmit}>
            <ThemedText style={styles.submitText}>Submit</ThemedText>
          </Pressable>
        }

        <Pressable style={({pressed}) => [styles.voiceButton, pressed && styles.buttonPressed]} onPress={redirectToVoiceModal}>
          <ThemedText style={styles.voiceButtonText}><FontAwesome name="microphone" size={20} color="black" /> Use voice instead</ThemedText>
        </Pressable>
      </Pressable>
    </Pressable>
  );
}

export default TextInputModal;

const styles = StyleSheet.create({
  overlayContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 20,
    width: "90%",
    padding: 20,
  },
  backText: { 
    fontSize: 22, 
    alignSelf: "flex-end" 
  },
  title: { 
    fontSize: 20, 
    marginBottom: 10, 
    fontWeight: 700 
  },
  subtext: {
    fontSize: 15,
    marginBottom: 10
  },
  closeButton: {
    alignSelf: "flex-end",
  },
  closeText: {
    fontSize: 26,
    color: "#999",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    textAlignVertical: "top",
    height: 300,
  },
  resetButton: {
    alignSelf: "flex-end",
  },
  resetText: {
    fontWeight: 700,
    color: "#eb0000ff"
  },
  voiceButton: {
    marginTop: 10,
    borderRadius: 10,
    paddingVertical: 6,
    alignItems: "center",
    alignSelf: "center",
  },
  buttonPressed: {
    opacity: 0.5
  },
  voiceButtonText: {
    color: "black",
    fontWeight: "600",
    textAlign: "center",
    fontSize: 16,
    textDecorationLine: "underline"
  },
  submitButton: {
    backgroundColor: "#007AFF",
    marginTop: 20,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  submitText: { 
    color: "#fff", 
    fontWeight: "600" 
  },
});