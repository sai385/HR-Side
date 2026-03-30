


// "use client";

// import { useState } from "react";
// import Table from "@/app/components/table/table";
// import EmptyState from "@/app/components/table/emptytable";
// import ReasonModal from "@/app/components/reasonmodel";
// import ConfirmModel from "@/app/components/conformmodel";

// export default function AssetsPage() {
//   const columns = [
//     "Employee",
//     "Laptop Asset ID",
//     "Access Card",
//     "Additional Asset",
//     "Status",
//     "Reason",
//     "Action",
//   ];

//   const assets = [
//     {
//       id: 1,
//       name: "Rahul Sharma",
//       accessCard: "AC-1001",
//       laptopAssetId: "LP-2024-001",
//       additionalAssets: "Mouse, Monitor",
//       reason: "dfghjk",
//       status: "Assigned",
//     },
//     {
//       id: 2,
//       name: "Priya Patel",
//       accessCard: "AC-1002",
//       laptopAssetId: "LP-2024-002",
//       additionalAssets: "Keyboard",
//       reason: "dfghjk",
//       status: "Assigned",
//     },
//     {
//       id: 3,
//       name: "Amit Kumar",
//       accessCard: "AC-1003",
//       laptopAssetId: "LP-2024-003",
//       additionalAssets: "Mouse",
//       reason: "dfghjk",
//       status: "Assigned",
//     },
//   ];

//   const [showReasonModal, setShowReasonModal] = useState(false);
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [selectedAsset, setSelectedAsset] = useState(null);
//   const [selectedAction, setSelectedAction] = useState("");
//   const [reason, setReason] = useState("");

//   const handleActionChange = (asset, action) => {
//     setSelectedAsset(asset);
//     setSelectedAction(action);

//     if (action === "assign") {
//       setReason("");
//       setShowReasonModal(false);
//       setShowConfirmModal(true);
//       return;
//     }

//     if (action === "takeback") {
//       setReason("");
//       setShowConfirmModal(false);
//       setShowReasonModal(true);
//     }
//   };

//   const handleCloseReasonModal = () => {
//     setShowReasonModal(false);
//     setSelectedAsset(null);
//     setSelectedAction("");
//     setReason("");
//   };

//   const handleNext = () => {
//     if (!reason.trim()) return;

//     setShowReasonModal(false);
//     setShowConfirmModal(true);
//   };

//   const handleCloseConfirmModal = () => {
//     setShowConfirmModal(false);

//     if (selectedAction === "takeback") {
//       setShowReasonModal(true);
//     } else {
//       setSelectedAsset(null);
//       setSelectedAction("");
//       setReason("");
//     }
//   };

//   const handleConfirm = () => {
//     console.log("Selected asset:", selectedAsset);
//     console.log("Selected action:", selectedAction);
//     console.log("Reason:", reason);

//     setShowConfirmModal(false);
//     setShowReasonModal(false);
//     setSelectedAsset(null);
//     setSelectedAction("");
//     setReason("");
//   };

//   return (
//     <>
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-xl font-bold text-slate-900">
//             Assets Management
//           </h1>

//           <p className="text-sm text-slate-500">
//             Track and manage employee assets
//           </p>
//         </div>

//         <Table columns={columns}>
//           {assets.length === 0 ? (
//             <EmptyState
//               colSpan={columns.length}
//               message="No assets assigned yet"
//             />
//           ) : (
//             assets.map((asset) => (
//               <tr key={asset.id} className="border-b border-slate-100">
//                 <td className="px-6 py-4 font-medium text-slate-900">
//                   {asset.name}
//                 </td>

//                 <td className="px-6 py-4 text-slate-700">
//                   <span className="flex items-center gap-2">
//                     {asset.laptopAssetId}
//                   </span>
//                 </td>

//                 <td className="px-6 py-4 text-slate-700">
//                   <span className="flex items-center gap-2">
//                     {asset.accessCard}
//                   </span>
//                 </td>

//                 <td className="px-6 py-4 text-slate-700">
//                   {asset.additionalAssets}
//                 </td>

//                 <td className="px-6 py-4">
//                   <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
//                     {asset.status}
//                   </span>
//                 </td>

//                 <td className="px-6 py-4 text-slate-700">
//                   {asset.reason}
//                 </td>

//                 <td className="px-6 py-4">
//                   <select
//                     onChange={(e) => {
//                       const action = e.target.value;
//                       if (!action) return;

//                       handleActionChange(asset, action);
//                       e.target.value = "";
//                     }}
//                     className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 outline-none focus:border-blue-500"
//                   >
//                     <option value="">Actions</option>
//                     <option value="assign">Assign</option>
//                     <option value="takeback">Take Back</option>
//                   </select>
//                 </td>
//               </tr>
//             ))
//           )}
//         </Table>
//       </div>

//       <ReasonModal
//         open={showReasonModal}
//         title="Take Back Asset"
//         label="Reason"
//         placeholder="Reason for taking back this asset"
//         buttonText="Next"
//         buttonClassName="bg-blue-600 hover:bg-blue-700"
//         value={reason}
//         onChange={setReason}
//         onClose={handleCloseReasonModal}
//         onSubmit={handleNext}
//       />

//       <ConfirmModel
//         open={showConfirmModal}
//         title={
//           selectedAction === "assign"
//             ? "Confirm Assignment"
//             : "Confirm Take Back"
//         }
//         message={
//           selectedAction === "assign"
//             ? "Are you sure you want to assign this asset?"
//             : "Are you sure you want to take back this asset?"
//         }
//         cancelText="Cancel"
//         confirmText="Confirm"
//         onClose={handleCloseConfirmModal}
//         onConfirm={handleConfirm}
//       />
//     </>
//   );
// }




"use client";

import { useState } from "react";
import Table from "@/app/components/table/table";
import EmptyState from "@/app/components/table/emptytable";
import ReasonModal from "@/app/components/reasonmodel";
import ConfirmModel from "@/app/components/conformmodel";
import useAssets from "@/app/hooks/useassests";

export default function AssetsPage() {
  const columns = [
    "Employee",
    "Laptop Asset ID",
    "Access Card",
    "Additional Asset",
    "Status",
    "Reason",
    "Action",
  ];

  const {
    assets,
    loading,
    actionLoading,
    error,
    assignAsset,
    unassignAsset,
  } = useAssets();

  const [showReasonModal, setShowReasonModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [selectedAction, setSelectedAction] = useState("");
  const [reason, setReason] = useState("");

  const handleActionChange = (asset, action) => {
    setSelectedAsset(asset);
    setSelectedAction(action);

    if (action === "assign") {
      setReason("");
      setShowReasonModal(false);
      setShowConfirmModal(true);
      return;
    }

    if (action === "unassign") {
      setReason("");
      setShowConfirmModal(false);
      setShowReasonModal(true);
    }
  };

  const handleCloseReasonModal = () => {
    setShowReasonModal(false);
    setSelectedAsset(null);
    setSelectedAction("");
    setReason("");
  };

  const handleNext = () => {
    if (!reason.trim()) return;

    setShowReasonModal(false);
    setShowConfirmModal(true);
  };

  const handleCloseConfirmModal = () => {
    setShowConfirmModal(false);

    if (selectedAction === "unassign") {
      setShowReasonModal(true);
    } else {
      setSelectedAsset(null);
      setSelectedAction("");
      setReason("");
    }
  };

  const handleConfirm = async () => {
    if (!selectedAsset) return;

    let result;

    if (selectedAction === "assign") {
      result = await assignAsset(selectedAsset);
    } else if (selectedAction === "unassign") {
      result = await unassignAsset(selectedAsset, reason);
    }

    if (result?.success) {
      setShowConfirmModal(false);
      setShowReasonModal(false);
      setSelectedAsset(null);
      setSelectedAction("");
      setReason("");
    }
  };

  const getStatusBadge = (status) => {
    const s = String(status || "").toLowerCase();

    if (s === "assigned") {
      return "bg-green-100 text-green-700";
    }

    if (s === "unassigned") {
      return "bg-red-100 text-red-700";
    }

    return "bg-slate-100 text-slate-700";
  };

  const formatAdditionalAsset = (value) => {
    if (!value) return "-";
    if (typeof value === "string") return value;

    try {
      return JSON.stringify(value);
    } catch {
      return "-";
    }
  };

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Assets Management
          </h1>

          <p className="text-sm text-slate-500">
            Track and manage employee assets
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <Table columns={columns}>
          {loading ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-6 py-10 text-center text-sm text-slate-500"
              >
                Loading assets...
              </td>
            </tr>
          ) : assets.length === 0 ? (
            <EmptyState
              colSpan={columns.length}
              message="No assets assigned yet"
            />
          ) : (
            assets.map((asset) => (
              <tr key={asset.asset_id} className="border-b border-slate-100">
                <td className="px-6 py-4 font-medium text-slate-900">
                  {asset.employee_name || "-"}
                </td>

                <td className="px-6 py-4 text-slate-700">
                  {asset.laptop_asset_id || "-"}
                </td>

                <td className="px-6 py-4 text-slate-700">
                  {asset.access_card || "-"}
                </td>

                <td className="px-6 py-4 text-slate-700">
                  {formatAdditionalAsset(asset.additional_asset)}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusBadge(
                      asset.status
                    )}`}
                  >
                    {asset.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-slate-700">
                  {asset.unassign_reason || "-"}
                </td>

                <td className="px-6 py-4">
                  <select
                    disabled={actionLoading}
                    onChange={(e) => {
                      const action = e.target.value;
                      if (!action) return;

                      handleActionChange(asset, action);
                      e.target.value = "";
                    }}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <option value="">Actions</option>
                    <option value="assign">Assign</option>
                    <option value="unassign">Take Back</option>
                  </select>
                </td>
              </tr>
            ))
          )}
        </Table>
      </div>

      <ReasonModal
        open={showReasonModal}
        title="Take Back Asset"
        label="Reason"
        placeholder="Reason for taking back this asset"
        buttonText="Next"
        buttonClassName="bg-blue-600 hover:bg-blue-700"
        value={reason}
        onChange={setReason}
        onClose={handleCloseReasonModal}
        onSubmit={handleNext}
      />

      <ConfirmModel
        open={showConfirmModal}
        title={
          selectedAction === "assign"
            ? "Confirm Assignment"
            : "Confirm Take Back"
        }
        message={
          selectedAction === "assign"
            ? "Are you sure you want to assign this asset?"
            : "Are you sure you want to take back this asset?"
        }
        cancelText="Cancel"
        confirmText={actionLoading ? "Processing..." : "Confirm"}
        onClose={handleCloseConfirmModal}
        onConfirm={handleConfirm}
      />
    </>
  );
}