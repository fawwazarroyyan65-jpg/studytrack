function TaskFilters({ status, onStatusChange }) {
  return (
    <div>
      <label
        htmlFor="status-filter"
        className="mb-1 block text-sm font-medium text-slate-700"
      >
        Filter tugas
      </label>
      <select
        id="status-filter"
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      >
        <option value="all">Semua</option>
        <option value="completed">Selesai</option>
        <option value="pending">Belum Selesai</option>
        <option value="priority">Prioritas</option>
      </select>
    </div>
  )
}

export default TaskFilters
