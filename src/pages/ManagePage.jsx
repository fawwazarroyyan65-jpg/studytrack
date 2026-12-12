import { useState } from 'react'
import TaskCard from '../components/TaskCard.jsx'
import TaskForm from '../components/TaskForm.jsx'

function ManagePage({
  tasks,
  storageError,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
}) {
  const [editingTask, setEditingTask] = useState(null)

  function handleSubmit(taskDetails) {
    if (editingTask) {
      const didSave = onUpdateTask({ ...editingTask, ...taskDetails })
      if (didSave) {
        setEditingTask(null)
      }
      return didSave
    }

    return onAddTask(taskDetails)
  }

  function handleDelete(task) {
    const confirmed = window.confirm(`Hapus tugas "${task.judul}"?`)
    if (!confirmed) {
      return
    }

    const didDelete = onDeleteTask(task.id)
    if (didDelete && editingTask?.id === task.id) {
      setEditingTask(null)
    }
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
          Kelola
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Kelola tugas
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">
          Tambahkan tugas sekolah, perbarui rinciannya, atau hapus tugas yang
          tidak diperlukan.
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

      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <TaskForm
          key={editingTask?.id ?? 'new-task'}
          task={editingTask}
          onSubmit={handleSubmit}
          onCancel={() => setEditingTask(null)}
        />

        <section aria-labelledby="task-list-heading" className="space-y-4">
          <div>
            <h2
              id="task-list-heading"
              className="text-xl font-semibold text-slate-900"
            >
              Daftar tugas
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {tasks.length} tugas tersimpan
            </p>
          </div>

          {tasks.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-slate-600">
              Belum ada tugas. Tambahkan tugas pertama menggunakan form.
            </p>
          ) : (
            <ul className="space-y-3">
              {tasks.map((task) => (
                <li key={task.id}>
                  <TaskCard
                    task={task}
                    onEdit={setEditingTask}
                    onDelete={handleDelete}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}

export default ManagePage
