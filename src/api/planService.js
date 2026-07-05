import API from "./api";

export const getPlans = (category) => {
  const url = category && category !== "all" ? `/plans?category=${category}` : "/plans";
  return API.get(url);
};

export const createPlan = (planData) => {
  return API.post("/plans", planData);
};

export const getPlanById = (id) => {
  return API.get(`/plans/${id}`);
};
