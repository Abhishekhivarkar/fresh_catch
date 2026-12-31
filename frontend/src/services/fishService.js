
import api from "./api";

export const getAllFish = async () => {
  const response = await api.get("/fish");
  return response.data.data;
};

export const createFish = async (fishData) => {
  const response = await api.post("/fish", fishData);
  return response.data.data;
};

export const updateFish = async (id, fishData) => {
  const response = await api.put(`/fish/${id}`, fishData);
  return response.data.data;
};

export const deleteFish = async (id) => {
  const response = await api.delete(`/fish/${id}`);
  return response.data;
};
