import API from "./api";

export const getHolidays = async () => {
  const response = await API.get("/holidays");
  return response.data;
};

export const createHoliday = async (payload) => {
  const response = await API.post("/holidays", payload);
  return response.data;
};

export const deleteHoliday = async (holidayId) => {
  const response = await API.delete(`/holidays/${holidayId}`);
  return response.data;
};