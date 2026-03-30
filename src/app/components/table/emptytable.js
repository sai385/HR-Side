export default function EmptyState({ colSpan, message }) {
  return (
    <tr>
      <td
        colSpan={colSpan}
        className="px-6 py-14 text-center text-slate-400 text-sm"
      >
        {message}
      </td>
    </tr>
  );
}