import { Link } from 'react-router-dom'
import PlaceholderPage from './PlaceholderPage.jsx'

function NotFoundPage() {
  return (
    <PlaceholderPage
      eyebrow="404"
      title="Halaman tidak ditemukan"
      description="Alamat yang Anda buka tidak tersedia. Kembali ke dashboard untuk melanjutkan."
    >
      <Link
        to="/"
        className="mt-6 inline-flex rounded-md bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Kembali ke beranda
      </Link>
    </PlaceholderPage>
  )
}

export default NotFoundPage
