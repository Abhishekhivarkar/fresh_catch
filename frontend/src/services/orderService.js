
import api from "./api";

export const validateOrder = async (items) => {
  const response = await api.post("/orders/validate", {
    items,
  });

  return response.data.data;
};
