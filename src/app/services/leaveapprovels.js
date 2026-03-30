import API from "./api";

export const getLeaves = async () => {
  const res = await API.get("/admin/leaves/");
  return res.data;
};

export const getLeaveInsights = async (employeeId) => {
  const res = await API.get(`/admin/leaves/${employeeId}/insights`);
  return res.data;
};

export const leaveAction = async (leaveId, payload) => {
  const res = await API.post(`/admin/leaves/${leaveId}/action`, payload);
  return res.data;
};