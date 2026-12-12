import { Link, useParams } from 'react-router-dom'
import formatDeadline from '../utils/formatDeadline.js'

function TaskDetailPage({ tasks }) {
  const { id } = useParams()
  const task = tasks.find((item) => item.id === Number(id))

  if (!task) {
    return (
      <section className="rounded-xl border border-red-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-red-700">
          Tugas tidak ditemukan
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Detail tidak tersedia
        </h1>
        <p className="mt-3 text-slate-600">
          Tugas dengan ID <span className="font-semibold">{id}</span> tidak
          ditemukan atau sudah dihapus.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Kembali ke Explore
        </Link>
      </section>
    )
  }

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
        Detail tugas
      </p>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {task.judul}
        </h1>
        {task.prioritas && (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
            Prioritas tinggi
          </span>
        )}
      </div>

      <dl className="mt-6 grid gap-4 rounded-lg bg-slate-50 p-5 sm:grid-cols-2">
        <div>
          <dt className="text-sm font-medium text-slate-500">Mata pelajaran</dt>
          <dd className="mt-1 font-semibold text-slate-900">{task.mapel}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-slate-500">Tenggat waktu</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {formatDeadline(task.deadline)}
          </dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-slate-500">Status</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {task.selesai ? 'Selesai' : 'Belum selesai'}
          </dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-slate-500">Prioritas</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {task.prioritas ? 'Tinggi' : 'Normal'}
          </dd>
        </div>
      </dl>

      <Link
        to="/explore"
        className="mt-6 inline-flex rounded-md border border-slate-300 px-4 py-2 font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
      >
        Kembali ke Explore
      </Link>
    </article>
  )
}

export default TaskDetailPage
