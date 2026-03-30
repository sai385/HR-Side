"use client";

import { useEffect, useState } from "react";
import { getAssetsService, assetActionService } from "@/app/services/assests";

export default function useAssets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAssets = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await getAssetsService();
      setAssets(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      console.error("Fetch assets error:", err);
      console.log("Fetch assets backend error:", err?.response?.data);

      const detail = err?.response?.data?.detail;
      const message =
        typeof detail === "string"
          ? detail
          : Array.isArray(detail)
          ? detail.map((item) => item.msg).join(", ")
          : "Failed to fetch assets";

      setError(message);
      setAssets([]);
    } finally {
      setLoading(false);
    }
  };

  const updateAssetAction = async (assetId, payload) => {
    try {
      setActionLoading(true);
      setError(null);

      console.log("Sending asset action payload:", payload);

      const res = await assetActionService(assetId, payload);
      await fetchAssets();

      return {
        success: true,
        data: res,
      };
    } catch (err) {
      console.error("Asset action error:", err);
      console.log("Asset action backend error:", err?.response?.data);

      const detail = err?.response?.data?.detail;
      const message =
        typeof detail === "string"
          ? detail
          : Array.isArray(detail)
          ? detail.map((item) => item.msg).join(", ")
          : "Failed to update asset action";

      setError(message);

      return {
        success: false,
        error: message,
      };
    } finally {
      setActionLoading(false);
    }
  };

  const assignAsset = async (asset) => {
    return await updateAssetAction(asset.asset_id, {
      action: "assign",
      employee_id: asset.employee_id,
      reason: "Assigned by admin",
    });
  };

  const unassignAsset = async (asset, reason) => {
    return await updateAssetAction(asset.asset_id, {
      action: "unassign",
      employee_id: asset.employee_id,
      reason: reason?.trim(),
    });
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  return {
    assets,
    loading,
    actionLoading,
    error,
    refetch: fetchAssets,
    assignAsset,
    unassignAsset,
  };
}