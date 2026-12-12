import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard.jsx'

ChartJS.register(ArcElement, Tooltip, Legend)

function DashboardPage({ tasks }) {
  const completedCount = tasks.filter((task) => task.selesai).length
  const priorityCount = tasks.filter((task) => task.prioritas).length
  const pendingCount = tasks.length - completedCount

  const chartData = {
    labels: ['Selesai', 'Belum selesai'],
    datasets: [
      {
        data: [completedCount, pendingCount],
        backgroundColor: ['#10b981', '#94a3b8'],
        borderColor: ['#ffffff', '#ffffff'],
        borderWidth: 2,
      },
    ],
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
            Dashboard
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Ringkasan belajar
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Pantau jumlah tugas dan progres penyelesaiannya.
          </p>
        </div>
        <Link
          to="/manage"
          className="w-fit rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Kelola tugas
        </Link>
      </header>

      <section
        aria-label="Ringkasan tugas"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <StatCard label="Total tugas" value={tasks.length} tone="blue" />
        <StatCard
          label="Tugas selesai"
          value={completedCount}
          tone="green"
        />
        <StatCard
          label="Tugas prioritas"
          value={priorityCount}
          tone="amber"
        />
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-xl font-semibold text-slate-900">
          Perbandingan status tugas
        </h2>
        {tasks.length === 0 ? (
          <p className="mt-5 rounded-lg bg-slate-50 p-5 text-slate-600">
            Belum ada tugas. Tambahkan tugas untuk melihat progres belajar.
          </p>
        ) : (
          <div className="mx-auto mt-5 h-72 max-w-md">
            <Doughnut
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                  },
                },
              }}
            />
          </div>
        )}
      </section>
    </div>
  )
}

export default DashboardPage
