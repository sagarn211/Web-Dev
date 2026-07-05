import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 10.0.2.2 is the special IP for Android emulator to reach host's localhost
const API = axios.create({
  baseURL: "http://10.0.2.2:4005",
  timeout: 10000,
});

// Interceptor to add JWT token to every request
API.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
