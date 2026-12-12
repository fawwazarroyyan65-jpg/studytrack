function AboutPage() {
  return (
    <article className="space-y-6">
      <header>
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-700">
          Tentang
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Tentang StudyTrack
        </h1>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Tujuan aplikasi
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            StudyTrack membantu pelajar SMA/SMK mencatat tugas sekolah,
            memantau tenggat waktu, melihat progres, dan menentukan tugas
            penting melalui fitur prioritas.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Cara penggunaan
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            Tambahkan tugas di halaman Kelola, cari dan filter tugas di
            Explore, tandai prioritas atau status selesai, lalu lihat ringkasannya
            pada Dashboard.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">
          Penyusun
        </h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-medium text-slate-500">Nama</dt>
            <dd className="mt-1 font-semibold text-slate-900">
              Fawwaz Arroyyan
            </dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">Proyek</dt>
            <dd className="mt-1 font-semibold text-slate-900">
              StudyTrack — Study Planner
            </dd>
          </div>
        </dl>
      </section>
    </article>
  )
}

export default AboutPage
