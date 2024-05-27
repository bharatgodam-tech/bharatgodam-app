
import AsyncStorage from '@react-native-async-storage/async-storage';

export const removeToken = async () => {
  try {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userRole');
  } catch (error) {
    console.error(error);
  }
};

export const storeToken = async (token:string) => {
  try {
    await AsyncStorage.setItem('userToken', token);
  } catch (error) {
    console.error(error);
  }
};

export const storeRole = async (role:string) => {
  try {
    await AsyncStorage.setItem('userRole', role);
  } catch (error) {
    console.error(error);
  }
};

export const getToken = async () => {
  try {
    const token = await AsyncStorage.getItem('userToken');
    return token;
  } catch (error) {
    console.error(error);
  }
};

export const getRole = async () => {
  try {
    const role = await AsyncStorage.getItem('userRole');
    return role;
  } catch (error) {
    console.error(error);
  }
};