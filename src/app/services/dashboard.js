import API from "./api";

export const getDashboard = async () => {
  try {
    const res = await API.get("/admin/dashboard");
    console.log("Dashboard response:", res.data);
    return res.data;
  } catch (error) {
    console.log("Dashboard error:", error);
    console.log("Error response:", error?.response);
    console.log("Error data:", error?.response?.data);
    throw error;
  }
};