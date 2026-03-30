import API from "./api";

export const getEmployees = async () => {
  const res = await API.get("/admin/employee/");
  return res.data;
};

export const createEmployee = async (formData) => {
  const res = await API.post("/admin/employee/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};



export const getEmployeeById = async (empId) => {
  const res = await API.get(`/admin/employee/${empId}`);
  return res.data;
};

export const updateEmployee = async (empId, formData) => {
  const res = await API.patch(`/admin/employee/${empId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const deleteEmployee = async (empId) => {
  const res = await API.delete(`/admin/employee/${empId}`);
  return res.data;
};