// export default function Table({ columns = [], children }) {
//   return (
//     <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
//       <div className="overflow-x-auto">
//         <table className="w-full table-fixed text-left">
//           <colgroup>
//             {columns.map((_, index) => (
//               <col key={index} className="w-1/4" />
//             ))}
//           </colgroup>

//           <thead>
//             <tr className="border-b border-slate-200 bg-white">
//               {columns.map((col) => (
//                 <th
//                   key={col}
//                   className="px-8 py-5 text-sm font-semibold text-slate-500 whitespace-nowrap"
//                 >
//                   {col}
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           <tbody>{children}</tbody>
//         </table>
//       </div>
//     </div>
//   );
// }



export default function Table({ columns = [], children }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="w-full"> {/* ❌ removed overflow-x-auto */}
        <table className="w-full table-auto text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-white">
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-6 py-4 text-sm font-semibold text-slate-500 whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}