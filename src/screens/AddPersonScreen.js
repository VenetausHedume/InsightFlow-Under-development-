import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";

export default function AddPersonScreen({ navigation }) {
  const [name, setName] = useState("");

  const handleSave = () => {
    if (name.trim() === "") {
      alert("Please enter a name 🙂");
      return;
    }
    alert(`Person "${name}" added successfully! ✅`);
    setName("");
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add a New Person</Text>
      <Text style={styles.subtitle}>
        Enter the person’s name and capture their face to save them.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter person's name"
        value={name}
        onChangeText={setName}
      />

      <View style={styles.cameraPlaceholder}>
        <Text style={styles.cameraText}>📷 Capture Face</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Person</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonOutline}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonOutlineText}>⬅ Back to Library</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    width: "90%",
    height: 50,
    borderColor: "#4A90E2",
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
  },
  cameraPlaceholder: {
    width: "90%",
    height: 250,
    backgroundColor: "#E6F0FA",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    borderWidth: 2,
    borderColor: "#4A90E2",
  },
  cameraText: {
    fontSize: 18,
    color: "#4A90E2",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#4A90E2",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 15,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonOutline: {
    borderColor: "#4A90E2",
    borderWidth: 2,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginTop: 10,
    width: "80%",
    alignItems: "center",
  },
  buttonOutlineText: {
    color: "#4A90E2",
    fontSize: 16,
    fontWeight: "bold",
  },
});
