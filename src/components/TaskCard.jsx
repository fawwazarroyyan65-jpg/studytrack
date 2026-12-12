import formatDeadline from '../utils/formatDeadline.js'

function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="break-words text-lg font-semibold text-slate-900">
            {task.judul}
          </h3>
          {task.prioritas && (
            <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">
              Prioritas
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-slate-600">{task.mapel}</p>
        <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <div className="flex gap-1">
            <dt className="font-medium text-slate-700">Tenggat:</dt>
            <dd className="text-slate-600">
              {formatDeadline(task.deadline)}
            </dd>
          </div>
          <div className="flex gap-1">
            <dt className="font-medium text-slate-700">Status:</dt>
            <dd className="text-slate-600">
              {task.selesai ? 'Selesai' : 'Belum selesai'}
            </dd>
          </div>
          <div className="flex gap-1">
            <dt className="font-medium text-slate-700">Prioritas:</dt>
            <dd className="text-slate-600">
              {task.prioritas ? 'Tinggi' : 'Normal'}
            </dd>
          </div>
        </dl>
      </div>

      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          onClick={() => onEdit(task)}
          className="rounded-md bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(task)}
          className="rounded-md bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          Hapus
        </button>
      </div>
    </article>
  )
}

export default TaskCard
