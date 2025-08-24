import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function Onboarding2({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/splash.png")}
        style={styles.image}
      />

      <Text style={styles.title}>Remember Faces Easily</Text>
      <Text style={styles.subtitle}>
        FaceMate helps you save faces with details so you’ll never forget
        important people again.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Onboarding3")}
      >
        <Text style={styles.buttonText}>Next</Text>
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
  image: {
    width: 250,
    height: 250,
    marginBottom: 30,
    resizeMode: "contain",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginHorizontal: 20,
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#4A90E2",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
