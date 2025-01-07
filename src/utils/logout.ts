// utils/logout.ts
import { logout } from "../redux/slices/user";
import { store } from "../redux/store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { reset } from "./navigation";
export const performLogout = () => {
  AsyncStorage.clear();
  store.dispatch(logout());
  console.log('User logged out successfully');
  reset('LoginAs')
};
