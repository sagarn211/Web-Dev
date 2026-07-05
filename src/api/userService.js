import API from "./api";

export const getMe = () => {
  return API.get("/users/me");
};

export const updateProfile = (userData) => {
  return API.put("/users/me", userData);
};
