import { useState } from 'react'

function createFormValues(task) {
  return {
    judul: task?.judul ?? '',
    mapel: task?.mapel ?? '',
    deadline: task?.deadline ?? '',
    prioritas: task?.prioritas ?? false,
  }
}

function TaskForm({ task, onSubmit, onCancel }) {
  const [formValues, setFormValues] = useState(() => createFormValues(task))
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')

  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors((currentErrors) => {
      const nextErrors = { ...currentErrors }
      delete nextErrors[name]
      return nextErrors
    })
    setSaveError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!formValues.judul.trim()) {
      nextErrors.judul = 'Judul tugas wajib diisi.'
    }
    if (!formValues.mapel.trim()) {
      nextErrors.mapel = 'Mata pelajaran wajib diisi.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSaveError('')
      return
    }

    const didSave = onSubmit({
      judul: formValues.judul.trim(),
      mapel: formValues.mapel.trim(),
      deadline: formValues.deadline,
      prioritas: formValues.prioritas,
    })

    if (!didSave) {
      setSaveError('Perubahan belum berhasil disimpan.')
      return
    }

    setSaveError('')
    if (!task) {
      setFormValues(createFormValues())
    }
  }

  return (
    <form
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      onSubmit={handleSubmit}
      noValidate
    >
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          {task ? 'Edit tugas' : 'Tambah tugas'}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Isi judul dan mata pelajaran. Tenggat waktu bersifat opsional.
        </p>
      </div>

      <div>
        <label
          className="mb-1 block text-sm font-medium text-slate-700"
          htmlFor="task-title"
        >
          Judul tugas
        </label>
        <input
          id="task-title"
          name="judul"
          type="text"
          value={formValues.judul}
          onChange={handleChange}
          aria-invalid={Boolean(errors.judul)}
          aria-describedby={errors.judul ? 'task-title-error' : undefined}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />
        {errors.judul && (
          <p id="task-title-error" className="mt-1 text-sm text-red-700">
            {errors.judul}
          </p>
        )}
      </div>

      <div>
        <label
          className="mb-1 block text-sm font-medium text-slate-700"
          htmlFor="task-subject"
        >
          Mata pelajaran
        </label>
        <input
          id="task-subject"
          name="mapel"
          type="text"
          value={formValues.mapel}
          onChange={handleChange}
          aria-invalid={Boolean(errors.mapel)}
          aria-describedby={errors.mapel ? 'task-subject-error' : undefined}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />
        {errors.mapel && (
          <p id="task-subject-error" className="mt-1 text-sm text-red-700">
            {errors.mapel}
          </p>
        )}
      </div>

      <div>
        <label
          className="mb-1 block text-sm font-medium text-slate-700"
          htmlFor="task-deadline"
        >
          Tenggat waktu <span className="font-normal text-slate-500">(opsional)</span>
        </label>
        <input
          id="task-deadline"
          name="deadline"
          type="date"
          value={formValues.deadline}
          onChange={handleChange}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <label className="flex w-fit items-center gap-2 text-sm font-medium text-slate-700">
        <input
          name="prioritas"
          type="checkbox"
          checked={formValues.prioritas}
          onChange={handleChange}
          className="size-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
        />
        Tandai sebagai prioritas
      </label>

      {saveError && (
        <p role="alert" className="text-sm text-red-700">
          {saveError}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          {task ? 'Simpan perubahan' : 'Tambah tugas'}
        </button>
        {task && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md bg-slate-100 px-4 py-2 font-semibold text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
          >
            Batal edit
          </button>
        )}
      </div>
    </form>
  )
}

export default TaskForm
