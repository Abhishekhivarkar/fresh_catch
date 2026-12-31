
import api from "./api";

// Get all fish species categories
export const getAllFishCategories = async () => {
  const response = await api.get("/fish-categories");
  return response.data.data;
};

// Create new fish species category with image
export const createFishCategory = async (categoryData) => {
  const response = await api.post(
    "/fish-categories",
    categoryData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data.data;
};
