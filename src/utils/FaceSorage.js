// src/utils/FaceStorage.js
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "FACEMATE_PEOPLE";

// Save a new person
export const savePerson = async (person) => {
  try {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    const people = existing ? JSON.parse(existing) : [];
    people.push(person);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(people));
  } catch (e) {
    console.error("Error saving person", e);
  }
};

// Get all people
export const getPeople = async () => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error loading people", e);
    return [];
  }
};

// Clear storage (optional)
export const clearPeople = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error("Error clearing storage", e);
  }
};
