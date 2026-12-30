
import api from "./api";

// Fetch public shop settings
export const getSettings = async () => {
  const response = await api.get("/settings");
  return response.data.data;
};

// Update settings (Admin only)
export const updateSettings = async (settingsData) => {
  const response = await api.put("/settings", settingsData);
  return response.data.data;
};
