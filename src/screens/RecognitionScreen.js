// src/screens/RecognitionScreen.js
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { recognizeFace } from "../utils/FaceRecognition";

export default function RecognitionScreen() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const handleRecognize = async () => {
    const res = await recognizeFace({ name: input });
    setResult(res);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Face Recognition</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter name to check"
        value={input}
        onChangeText={setInput}
      />

      <Button title="Recognize" onPress={handleRecognize} />

      {result && (
        <View style={styles.result}>
          {result.success ? (
            <Text style={styles.success}>✅ Found: {result.person.name}</Text>
          ) : (
            <Text style={styles.error}>❌ No match found</Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    width: "100%",
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginBottom: 20,
  },
  result: { marginTop: 20 },
  success: { fontSize: 18, color: "green" },
  error: { fontSize: 18, color: "red" },
});
