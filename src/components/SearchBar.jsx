function SearchBar({ value, onChange }) {
  return (
    <div>
      <label
        htmlFor="task-search"
        className="mb-1 block text-sm font-medium text-slate-700"
      >
        Cari judul tugas
      </label>
      <input
        id="task-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ketik judul tugas..."
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  )
}

export default SearchBar
