import API from "./api"; // your existing axios instance

export const getAttendanceOverview = async (year, month) => {
  const response = await API.get("/admin/attendance/overview", {
    params: { year, month },
  });

  return response.data;
};