import API from "./api";


export const getAssetsService = async () => {
  const response = await API.get("/admin/assets/");
  return response.data;
};

export const assetActionService = async (assetId, payload) => {
  const response = await API.post(`/admin/assets/${assetId}/action`, payload);
  return response.data;
};