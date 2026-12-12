import { useState } from 'react'
import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import ExampleTasksPanel from '../components/ExampleTasksPanel.jsx'
import SearchBar from '../components/SearchBar.jsx'
import TaskFilters from '../components/TaskFilters.jsx'
import formatDeadline from '../utils/formatDeadline.js'

function ExplorePage({
  tasks,
  storageError,
  onTogglePriority,
  onUpdateTask,
}) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.judul
      .toLowerCase()
      .includes(search.trim().toLowerCase())
    const matchesStatus =
      status === 'all' ||
      (status === 'completed' && task.selesai) ||
      (status === 'pending' && !task.selesai) ||
      (status === 'priority' && task.prioritas)

    return matchesSearch && matchesStatus
  })

  function toggleCompleted(task) {
    onUpdateTask({ ...task, selesai: !task.selesai })
  }

  function resetFilters() {
    setSearch('')
    setStatus('all')
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
          Explore
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Jelajahi tugas
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          Cari tugas, ubah status, dan tandai tugas yang perlu diprioritaskan.
        </p>
      </header>

      {storageError && (
        <p
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          {storageError}
        </p>
      )}

      <section
        aria-label="Pencarian dan filter tugas"
        className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[minmax(0,1fr)_minmax(320px,1fr)_auto]"
      >
        <SearchBar value={search} onChange={setSearch} />
        <TaskFilters
          status={status}
          onStatusChange={setStatus}
        />
        <div className="flex items-end">
          <button
            type="button"
            onClick={resetFilters}
            className="w-full rounded-md bg-slate-100 px-4 py-2 font-semibold text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 md:w-auto"
          >
            Reset
          </button>
        </div>
      </section>

      {filteredTasks.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed border-slate-300 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-600">Belum ada tugas yang sesuai</p>
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-md bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h2 className="break-words text-lg font-semibold text-slate-900">
                    {task.judul}
                  </h2>
                  <button
                    type="button"
                    onClick={() => onTogglePriority(task.id)}
                    aria-label={
                      task.prioritas
                        ? `Hapus prioritas untuk ${task.judul}`
                        : `Tandai prioritas untuk ${task.judul}`
                    }
                    aria-pressed={task.prioritas}
                    title={
                      task.prioritas
                        ? 'Hapus prioritas'
                        : 'Tandai prioritas'
                    }
                    className={`shrink-0 rounded-md p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      task.prioritas
                        ? 'bg-amber-100 text-amber-700 hover:bg-amber-200 focus-visible:outline-amber-600'
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200 focus-visible:outline-slate-500'
                    }`}
                  >
                    <Star
                      size={20}
                      aria-hidden="true"
                      fill={task.prioritas ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>
                {task.prioritas && (
                  <span className="mt-2 inline-flex rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">
                    Prioritas
                  </span>
                )}
                <p className="mt-1 text-sm text-slate-600">{task.mapel}</p>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex gap-2">
                    <dt className="font-medium text-slate-700">Tenggat:</dt>
                    <dd className="text-slate-600">
                      {formatDeadline(task.deadline)}
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-medium text-slate-700">Status:</dt>
                    <dd className="text-slate-600">
                      {task.selesai ? 'Selesai' : 'Belum selesai'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleCompleted(task)}
                  className="rounded-md bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                >
                  {task.selesai ? 'Kembalikan' : 'Tandai selesai'}
                </button>
                <Link
                  to={`/explore/${task.id}`}
                  className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                >
                  Lihat detail
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ExampleTasksPanel />
    </div>
  )
}

export default ExplorePage
