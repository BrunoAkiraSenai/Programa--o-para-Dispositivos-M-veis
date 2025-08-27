import AsyncStorage from "@react-native-async-storage/async-storage";

export const setItem = async (KeyboardEvent, value) => {
  try {
    await AsyncStorage.setItem(KeyboardEvent, value);
  } catch (error) {
    console.log(error);
  }
};

export const getItem = async (KeyboardEvent, value) => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value;
  } catch (error) {
    console.log(error);
  }
};

export const removeItem = async (KeyboardEvent, value) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.log(error);
  }
};
