import { Outlet } from 'react-router-dom'
import NavBar from './NavBar.jsx'

function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <NavBar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 text-sm text-slate-500 sm:px-6 lg:px-8">
          StudyTrack — rencanakan belajar, satu tugas dalam satu waktu.
        </div>
      </footer>
    </div>
  )
}

export default AppLayout
