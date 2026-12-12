import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/explore', label: 'Explore' },
  { to: '/manage', label: 'Kelola' },
  { to: '/about', label: 'Tentang' },
]

function NavBar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <Link
          to="/"
          className="w-fit text-xl font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          Study<span className="text-blue-600">Track</span>
          <span className="ml-1 text-sm font-medium text-slate-500">Planner</span>
        </Link>

        <nav aria-label="Navigasi utama" className="flex flex-wrap gap-2">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default NavBar
