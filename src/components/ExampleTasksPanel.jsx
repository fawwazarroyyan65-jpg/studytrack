import { useEffect, useState } from 'react'

function ExampleTasksPanel() {
  const [examples, setExamples] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadExamples() {
      try {
        setLoading(true)
        setError('')
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos?_limit=5',
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const data = await response.json()
        const titles = data
          .filter((item) => typeof item.title === 'string')
          .map((item) => item.title)

        setExamples(titles)
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(
            'Gagal memuat data dari API. Tugas lokal tetap dapat dikelola.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadExamples()
    return () => controller.abort()
  }, [])

  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Inspirasi / Contoh Tugas
      </h2>

      {loading && (
        <p className="mt-3 text-sm text-slate-600" role="status">
          Memuat contoh tugas...
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {!loading && !error && examples.length === 0 && (
        <p className="mt-3 text-sm text-slate-600">
          Tidak ada contoh tugas yang tersedia.
        </p>
      )}
      {!loading && !error && examples.length > 0 && (
        <ul className="mt-3 space-y-2">
          {examples.map((title, index) => (
            <li
              key={`${index}-${title}`}
              className="rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700"
            >
              {title}
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default ExampleTasksPanel
