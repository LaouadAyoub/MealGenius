import api from "../axios";
import { UserDashboard, Version } from "./type";

export const getDashboardDetails = async (): Promise<UserDashboard> => {
  const response = await api.get<UserDashboard>(
    "api/UserDashboard/GetUserDashboard",
  );
  return response.data;
};

export const getGroceryList = async (): Promise<GroceryData> => {
  const response = await api.get<GroceryData>("api/Mealplan/GetGroceryList");
  return response.data;
};

export const getMealRecipe = async (): Promise<MealPlan> => {
  const response = await api.get<MealPlan>(`api/Mealplan/GetMealRecipe`);
  return response.data;
};
export const getVersion = async (): Promise<Version> => {
  const response = await api.get<Version>("api/status/GetStatus");
  return response.data;
};


export const postFeedback = async (feedback: FeedbackData): Promise<any> => {
  const response = await api.post('/api/feedback', feedback);
  return response.data;
};