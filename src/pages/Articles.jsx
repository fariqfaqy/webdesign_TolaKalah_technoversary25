import { useCallback, useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import {
  Banana,
  BatteryCharging,
  CupSoda,
  Drum,
  Factory,
  FileText,
  Leaf,
  LeafyGreen,
  Lightbulb,
  Sprout,
  TriangleAlert,
  UtensilsCrossed,
  Droplet,
  Wind,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'

const categoryGroups = [
  {
    id: 'organic',
    title: (<span>Limbah<br /><span className="text-[#4caf50]">Organik</span></span>),
    icon: Sprout,
    accent: '#4caf50',
    items: [
      { key: 'sisaMakanan', label: 'Sisa Makanan', icon: UtensilsCrossed },
      { key: 'daun', label: 'Daun Kering', icon: LeafyGreen },
    ],
  },
  {
    id: 'inorganic',
    title: (<span>Limbah<br /><span className="text-[#ff9800]">Anorganik</span></span>),
    icon: Factory,
    accent: '#1e88e5',
    items: [
      { key: 'botol', label: 'Botol Plastik', icon: CupSoda },
      { key: 'kertas', label: 'Kertas', icon: FileText },
      { key: 'kaleng', label: 'Kaleng', icon: Drum },
    ],
  },
  {
    id: 'hazardous',
    title: (<span>Limbah<br /><span className="text-[#f50004]">B3</span></span>),
    icon: TriangleAlert,
    accent: '#f57c00',
    items: [
      { key: 'baterai', label: 'Baterai Bekas', icon: BatteryCharging },
      { key: 'lampu', label: 'Lampu Hemat Energi', icon: Lightbulb },
    ],
  },
]

const itemDetails = {
  sisaMakanan: {
    title: 'Sisa Makanan',
    category: 'Limbah Organik',
    icon: UtensilsCrossed,
    options: [
      { name: 'Kompos', stepKey: 'kompos' },
      { name: 'Pakan ternak', stepKey: 'pakan' },
      { name: 'Eco-enzyme', stepKey: 'eco' },
    ],
  },
  daun: {
    title: 'Daun Kering',
    category: 'Limbah Organik',
    icon: Leaf,
    options: [
      { name: 'Kompos', stepKey: 'kompos_daun' },
      { name: 'Mulsa tanaman', stepKey: 'mulsa' },
    ],
  },
  botol: {
    title: 'Botol Plastik',
    category: 'Limbah Anorganik',
    icon: CupSoda,
    options: [
      { name: 'Bank sampah', stepKey: 'bank_sampah' },
      { name: 'Kerajinan Pot Bunga', stepKey: 'pot_bunga_botol' },
    ],
  },
  kertas: {
    title: 'Kertas',
    category: 'Limbah Anorganik',
    icon: FileText,
    options: [
      { name: 'Daur ulang', stepKey: 'daur_ulang_kertas' },
      { name: 'Kerajinan kotak tisu', stepKey: 'kotak_tisu_kertas' },
    ],
  },
  kaleng: {
    title: 'Kaleng',
    category: 'Limbah Anorganik',
    icon: Drum,
    options: [
      { name: 'Bank Sampah', stepKey: 'bank_sampah_kaleng' },
      { name: 'Kerajinan Tempat Pensil', stepKey: 'tempat_pensil_kaleng' },
    ],
  },
  baterai: {
    title: 'Baterai Bekas',
    category: 'Limbah B3',
    icon: BatteryCharging,
    options: [
      { name: 'Serahkan ke TPS B3', stepKey: 'serah_baterai' },
    ],
  },
  lampu: {
    title: 'Lampu Hemat Energi',
    category: 'Limbah B3',
    icon: Lightbulb,
    options: [
      { name: 'Pajangan Meja', stepKey: 'pajangan_meja_lampu' },
      { name: 'Serahkan ke fasilitas B3', stepKey: 'serah_lampu' },
    ],
  },
}

const stepDetails = {
  kompos: {
    title: 'Langkah Membuat Kompos dari Sisa Organik',
    steps: [
      'Pisahkan limbah organik seperti sayur, buah, dan nasi sisa.',
      'Potong kecil agar proses penguraian lebih cepat.',
      'Campur dengan dedaunan kering dan sedikit tanah.',
      'Masukkan ke wadah komposter lalu tutup rapat.',
      'Aduk 2-3 hari sekali dan simpan 2-4 minggu.',
      'Kompos siap dipakai saat warnanya hitam dan teksturnya remah.',
    ],
  },
  kompos_daun: {
    title: 'Kompos dari Daun Kering',
    steps: [
      'Kumpulkan daun kering dan hindari jenis beracun.',
      'Ikat atau masukkan daun ke dalam karung goni.',
      'Siram sedikit air dan tambahkan EM4 bila tersedia.',
      'Simpan di tempat teduh dan balik tumpukan tiap 1-2 minggu.',
      'Setelah 1-2 bulan daun hancur menjadi kompos siap pakai.',
    ],
  },
  pakan: {
    title: 'Jadikan Pakan Ternak',
    steps: [
      'Pastikan limbah tidak berjamur atau beracun.',
      'Cuci bersih sisa sayur atau buah, hindari bawang dan cabai.',
      'Potong kecil terutama untuk ayam atau itik.',
      'Campur dengan dedak atau pakan utama.',
      'Berikan secukupnya dan jangan jadikan satu-satunya makanan.',
    ],
  },
  eco: {
    title: 'Buat Eco-Enzyme',
    steps: [
      'Siapkan wadah plastik yang bersih.',
      'Campur satu bagian gula merah, tiga bagian sisa buah, dan sepuluh bagian air.',
      'Aduk lalu tutup longgar agar gas dapat keluar.',
      'Simpan selama tiga bulan dan buka tutup seminggu sekali untuk melepas gas.',
      'Saring cairan cokelat yang terbentuk menjadi eco-enzyme.',
    ],
  },
  mulsa: {
    title: 'Jadikan Mulsa Tanaman',
    steps: [
      'Hancurkan daun kering secara manual atau dengan pencacah.',
      'Sebarkan di sekitar tanaman tanpa menempel pada batang.',
      'Buat lapisan setebal 3-5 cm agar bertahan lebih lama.',
      'Mulsa membantu menjaga kelembapan dan menahan gulma.',
      'Biarkan terurai alami hingga berubah menjadi pupuk.',
    ],
  },
  pilah_botol: {
    title: 'Pilah dan Cuci Botol Plastik',
    steps: [
      'Pisahkan botol dari tutup dan label karena jenis plastik berbeda.',
      'Bilas menggunakan air bekas cucian untuk menghemat air.',
      'Remas botol agar hemat ruang penyimpanan.',
      'Keringkan sebelum disimpan atau dibawa ke bank sampah.',
      'Kelompokkan per jenis seperti PET nomor 1 atau HDPE nomor 2.',
    ],
  },
  daur_ulang_botol: {
    title: 'Daur Ulang Botol Plastik',
    steps: [
      'Serahkan botol ke bank sampah atau unit daur ulang.',
      'Kirim ke program bijak plastik bila tersedia di daerah Anda.',
      'Ubah botol menjadi pot tanaman, lampu tidur, atau wadah pensil.',
      'Hias dengan cat agar menjadi kerajinan bernilai seni.',
      'Jangan membakar plastik karena menghasilkan racun.',
    ],
  },
  bank_sampah: {
    title: 'Serahkan ke Bank Sampah',
    steps: [
      'Cari bank sampah terdekat, misalnya melalui akun @banksampah.id.',
      'Bawa sampah terpisah per jenis untuk memudahkan penimbangan.',
      'Timbang dan catat ke buku tabungan sampah.',
      'Tukar dengan uang, sembako, atau voucher bila tersedia.',
      'Ikut serta membangun ekonomi sirkular di lingkungan sekitar.',
    ],
  },
  daur_ulang_kertas: {
    title: 'Daur Ulang Kertas',
    steps: [
      'Pisahkan kertas bersih dan hindari yang dilaminasi.',
      'Rendam kertas di dalam air semalam.',
      'Haluskan hingga menjadi bubur dengan blender atau manual.',
      'Tuang ke cetakan, ratakan, dan keringkan di bawah matahari.',
      'Gunakan kembali sebagai kertas catatan atau bahan kerajinan.',
    ],
  },
  kerajinan_kertas: {
    title: 'Kerajinan dari Kertas Bekas',
    steps: [
      'Gulung kertas menjadi stik untuk membuat keranjang.',
      'Lipat berbagai bentuk origami seperti kotak atau amplop.',
      'Susun kolase atau scrapbook untuk dekorasi.',
      'Tempel pada kardus untuk membuat panel dinding.',
      'Libatkan anak-anak sebagai kegiatan edukasi dan kreatif.',
    ],
  },
  bersih_kaleng: {
    title: 'Membersihkan Kaleng',
    steps: [
      'Buang sisa makanan atau minuman dari kaleng.',
      'Siram dengan air panas yang diberi sedikit sabun.',
      'Gosok bagian dalam dan luar sambil waspada sisi tajam.',
      'Keringkan dengan posisi terbalik di rak.',
      'Simpan kaleng secara rata atau tekan supaya hemat tempat.',
    ],
  },
  daur_ulang_kaleng: {
    title: 'Daur Ulang Kaleng',
    steps: [
      'Kumpulkan minimal lima hingga sepuluh kaleng.',
      'Serahkan ke pengepul atau bank sampah terdekat.',
      'Nilai jual berkisar Rp 1.000-3.000 per kilogram.',
      'Ubah jadi pot tanaman, celengan, atau lampu hias.',
      'Kaleng aluminium bisa didaur ulang tanpa menurunkan kualitas.',
    ],
  },
  serah_baterai: {
    title: 'Serahkan ke Fasilitas B3',
    steps: [
      'Temukan dropbox resmi di gerai ritel seperti Alfamart atau Gramedia.',
      'Cari tempat penampungan B3 melalui website dinas lingkungan hidup.',
      'Ikuti komunitas yang rutin mengadakan hari pengumpulan limbah elektronik.',
      'Simpan bukti penyerahan bila diberikan.',
      'Pantau informasi dari komunitas zero waste untuk lokasi terbaru.',
    ],
  },
  pajangan_meja_lampu: {
    title: 'Pajangan Meja dari Lampu Hemat Energi',
    steps: [
      'Pastikan lampu sudah tidak digunakan dan bersih.',
      'Cat atau hias permukaan lampu sesuai selera.',
      'Letakkan lampu di atas dudukan atau pot kecil sebagai dekorasi.',
      'Tambahkan ornamen seperti batu, pasir, atau tanaman hias kecil.',
      'Pajangan siap mempercantik meja kerja atau ruang tamu.'
    ],
  },
  serah_lampu: {
    title: 'Serahkan Lampu ke Fasilitas B3',
    steps: [
      'Lampu hemat energi mengandung merkuri sekitar 0.5-5 mg.',
      'Cari gerai sampah elektronik di kota Anda.',
      'Beberapa toko peralatan rumah menerima lampu bekas.',
      'Dinas lingkungan hidup sering menyediakan penjemputan gratis.',
      'Jangan buang lampu di tempat pembuangan sampah biasa.',
    ],
  },
  pot_bunga_botol: {
    title: 'Kerajinan Pot Bunga dari Botol Plastik',
    steps: [
      'Gambar pola pada botol bekas sesuai keinginan.',
      'Potong botol mengikuti pola yang digambar.',
      'Warnai botol dengan cat akrilik, mulai dari warna dasar lalu karakter sesuai pola.',
      'Keringkan botol agar cat tidak luntur.',
      'Botol siap digunakan sebagai pot bunga.'
    ],
  },
  kotak_tisu_kertas: {
    title: 'Kotak Tisu dari Kertas Bekas',
    steps: [
      'Siapkan kertas bekas dan lem.',
      'Gulung atau lipat kertas menjadi bentuk persegi panjang.',
      'Susun dan rekatkan kertas membentuk kotak sesuai ukuran tisu.',
      'Buat lubang di bagian atas untuk mengambil tisu.',
      'Hias kotak sesuai selera.'
    ],
  },
  tempat_pensil_kaleng: {
    title: 'Kerajinan Tempat Pensil dari Kaleng Bekas',
    steps: [
      'Bersihkan kaleng bekas dari sisa makanan atau minuman.',
      'Keringkan kaleng dan pastikan tidak ada bagian tajam.',
      'Hias bagian luar kaleng dengan kertas warna, kain, atau cat sesuai selera.',
      'Tambahkan dekorasi seperti stiker atau pita agar lebih menarik.',
      'Tempat pensil siap digunakan di meja belajar atau kerja.'
    ],
  },
  bank_sampah_kaleng: {
    title: 'Bank Sampah untuk Kaleng Bekas',
    steps: [
      'Kumpulkan dan bersihkan kaleng bekas.',
      'Pisahkan dari sampah lain.',
      'Bawa ke bank sampah terdekat.',
      'Timbang dan catat jumlah kaleng.',
      'Dapatkan insentif sesuai kebijakan bank sampah.'
    ],
  },
}

export default function Articles() {
  const { theme = 'light' } = useOutletContext() || {}
  const [openAccordion, setOpenAccordion] = useState(null);
  const accordionData = [
    {
      key: 'energi',
      icon: <Lightbulb className="h-8 w-8 text-yellow-500 mr-2" aria-label="Hemat Energi" />,
      title: 'Hemat Energi',
      content: 'Gunakan lampu LED, matikan alat elektronik saat tidak digunakan, dan manfaatkan cahaya alami.'
    },
    {
      key: 'air',
      icon: <Droplet className="h-8 w-8 text-blue-500 mr-2" aria-label="Hemat Air" />,
      title: 'Hemat Air',
      content: 'Perbaiki kebocoran, gunakan air secukupnya untuk kebutuhan rumah tangga, dan daur ulang air bekas cucian untuk siram tanaman.'
    },
    {
      key: 'emisi',
      icon: <Wind className="h-8 w-8 text-green-500 mr-2" aria-label="Pengurangan Emisi" />,
      title: 'Pengurangan Emisi',
      content: 'Kurangi penggunaan kendaraan bermotor, pilih transportasi ramah lingkungan, dan tanam pohon di sekitar rumah.'
    }
  ];
  const [activeItemKey, setActiveItemKey] = useState(null)
  const [isFlipped, setIsFlipped] = useState(false)
  const [stepInfo, setStepInfo] = useState(null)

  const activeItem = activeItemKey ? itemDetails[activeItemKey] : null
  const activeStep = stepInfo ? stepDetails[stepInfo.key] : null
  const ActiveItemIcon = activeItem?.icon

  const handleSelectItem = useCallback((key) => {
    setActiveItemKey(key)
    setStepInfo(null)
    setIsFlipped(false)
  }, [])

  const closeItemOverlay = useCallback(() => {
    setActiveItemKey(null)
    setIsFlipped(false)
  }, [])

  const handleShowSteps = useCallback((stepKey, fallbackLabel, sourceItemKey) => {
    if (!stepDetails[stepKey]) return
    setStepInfo({ key: stepKey, fallbackLabel, itemKey: sourceItemKey })
    setActiveItemKey(null)
    setIsFlipped(false)
  }, [])

  const closeStepOverlay = useCallback(() => {
    setStepInfo(null)
  }, [])

  const handleBackToItem = useCallback(() => {
    if (!stepInfo?.itemKey) return
    setActiveItemKey(stepInfo.itemKey)
    setStepInfo(null)
    setIsFlipped(true)
  }, [stepInfo])

  useEffect(() => {
    if (!activeItemKey) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setIsFlipped(true)
    }, 700)

    return () => window.clearTimeout(timer)
  }, [activeItemKey])

  useEffect(() => {
    if (!activeItemKey && !stepInfo) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (stepInfo) {
          closeStepOverlay()
        } else if (activeItemKey) {
          closeItemOverlay()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeItemKey, stepInfo, closeItemOverlay, closeStepOverlay])

  return (
    <div className={theme === 'dark' ? 'text-white' : ''}>
      <section className="space-y-12">
        <Reveal as="header" className={`mx-auto max-w-3xl space-y-4 text-center ${theme === 'dark' ? 'text-white' : ''}`} variant="fade-up">
          <p className={`text-sm uppercase tracking-[0.35em] ${theme === 'dark' ? 'text-white/80' : 'text-[#2d7a52]'}`}>HomEco</p>
          <h1 className={`text-3xl font-semibold tracking-tight sm:text-4xl ${theme === 'dark' ? 'text-white' : 'text-[#1f3d2c]'}`}>Pengelolaan Limbah Rumah Tangga</h1>
          <p className={`text-sm sm:text-base ${theme === 'dark' ? 'text-white/70' : 'text-[#3b5d4a]'}`}>Pilih kategori sampah, putar kartu untuk melihat opsi pengelolaan, lalu buka langkah detail agar praktik pengolahan di rumah jadi mudah dan menyenangkan.</p>
        </Reveal>

        <div className="grid grid-cols-3 gap-10">
          {categoryGroups.map((category, index) => {
            const CategoryIcon = category.icon
            return (
              <Reveal
                key={category.id}
                as="article"
                className={`rounded-[28px] p-8 shadow-lg backdrop-blur-sm transition hover:shadow-2xl ${category.id === 'organic' ? 'bg-green-200 text-green-900 hover:shadow-green-700/90' :
                  category.id === 'inorganic' ? 'bg-yellow-200 text-yellow-900 hover:shadow-yellow-700/90' :
                    category.id === 'hazardous' ? 'bg-red-200 text-red-900 hover:shadow-red-700/90' :
                      'bg-[color:var(--surface-card)] text-gray-900'
                  }`}
                style={{ borderLeft: 'none' }}
                variant="fade-up"
                delay={index * 90}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#2d7a52]">Kategori</p>
                    <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold text-[#1f3d2c] sm:text-3xl">
                      <CategoryIcon className="h-6 w-6" style={{ color: category.accent }} aria-hidden="true" />
                      <span style={{ color: category.accent }}>{category.title}</span>
                    </h2>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  {category.items.map((item) => {
                    const ItemIcon = item.icon
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => handleSelectItem(item.key)}
                        className="flex w-full items-center gap-3 rounded-2xl border border-transparent bg-white px-5 py-4 text-left text-[#1f3d2c] shadow-[0_10px_30px_rgba(56,102,48,0.25)] transition duration-200 hover:-translate-y-1 hover:border-[#aedba0] hover:bg-[#dcedc8] hover:shadow-[0_20px_40px_rgba(56,102,48,0.4)]"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-[#2d7a52]" aria-hidden="true">
                          <ItemIcon className="h-5 w-5" />
                        </span>
                        <span className="text-lg font-semibold">{item.label}</span>
                      </button>
                    )
                  })}
                </div>
              </Reveal>
            )
          })}
        </div>

        {activeItem && (
          <div
            className="fixed inset-0 z-60 flex items-center justify-center bg-[rgba(0,0,0,0.6)] px-10 py-10 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={closeItemOverlay}
          >
            <div
              className="relative w-full max-w-xs sm:max-w-sm"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative h-64 w-full [perspective:1200px] sm:h-72">
                <div
                  className="absolute inset-0 rounded-3xl shadow-[0_28px_60px_rgba(31,81,55,0.38)] transition-transform duration-700 [transform-style:preserve-3d]"
                  style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                >
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-3xl px-6 text-center text-white"
                    style={{
                      background: 'linear-gradient(135deg, #2e7d32, #1b5e20)',
                      backfaceVisibility: 'hidden',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      {ActiveItemIcon && (
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15" aria-hidden="true">
                          <ActiveItemIcon className="h-6 w-6" />
                        </span>
                      )}
                      <div className="text-left">
                        <p className="text-sm font-medium uppercase tracking-[0.4em] opacity-80">{activeItem.category}</p>
                        <h3 className="text-2xl font-semibold" style={{ color: activeItem.accent }}>{activeItem.title}</h3>
                      </div>
                    </div>
                  </div>
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-3xl px-6 text-center text-white"
                    style={{
                      background: 'linear-gradient(135deg, #66bb6a, #388e3c)',
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <p className="text-sm uppercase tracking-[0.35em] opacity-80">Pilih langkah</p>
                    <ul className="w-full space-y-3">
                      {activeItem.options.map((option) => (
                        <li key={option.stepKey}>
                          <button
                            type="button"
                            onClick={() => handleShowSteps(option.stepKey, option.name, activeItemKey)}
                            className="w-full rounded-2xl border border-white/40 bg-white/20 px-4 py-3 text-sm font-semibold tracking-wide text-white transition hover:bg-white/35"
                          >
                            {option.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                    <small className="text-xs opacity-80">Sentuh poin untuk membuka panduan detail.</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeStep && (
          <div
            className="fixed inset-0 z-60 flex items-center justify-center bg-[rgba(0,0,0,0.6)] px-4 py-10 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={closeStepOverlay}
          >
            <div
              className="relative w-full max-w-md rounded-3xl bg-[color:var(--surface-elevated)] px-8 py-8 text-left shadow-[0_30px_65px_rgba(31,81,55,0.28)]"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeStepOverlay}
                className="absolute right-5 top-5 rounded-full bg-[#1f3d2c]/10 px-4 py-1 text-sm font-semibold uppercase tracking-[0.35em] text-[#1f3d2c] transition hover:bg-[#1f3d2c]/20"
              >
                Tutup
              </button>
              <h3 className="pr-16 text-xl font-semibold sm:text-2xl" style={{ color: activeItem?.accent || '#1f3d2c' }}>
                {activeStep.title || `Langkah: ${stepInfo?.fallbackLabel ?? ''}`}
              </h3>
              <ol className="mt-6 space-y-3 text-[#3b5d4a]">
                {activeStep.steps.map((step, index) => (
                  <li key={step} className="rounded-2xl border border-[#cfe5d8] bg-[#f1faf5] px-4 py-3">
                    <span className="mr-2 font-semibold text-[#2d7a52]">{index + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
              {stepInfo?.itemKey && (
                <button
                  type="button"
                  onClick={handleBackToItem}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#1f3d2c]/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-[#1f3d2c] transition hover:bg-[#1f3d2c]/20"
                >
                  Kembali
                </button>
              )}
            </div>
          </div>
        )}


        {/* Pengelolaan */}
        
        <section className="space-y-12">
        <Reveal as="header" className="mx-auto max-w-3xl space-y-4 text-center" variant="fade-up">
          <p className="text-sm uppercase tracking-[0.35em] text-[#2d7a52]">HomEco</p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1f3d2c] sm:text-4xl">
          Pengelolaan Sumber Daya Berkelanjutan
          </h1>
        </Reveal>
        <div className="grid grid-cols-3 gap-10 items-start">
          {accordionData.map((item) => {
            const isOpen = openAccordion === item.key;
            return (
              <div
                key={item.key}
                className={`rounded-2xl bg-[#f1faf5] shadow transition-all duration-500 flex flex-col items-start justify-start`}
                style={{ minHeight: isOpen ? '220px' : '90px', maxHeight: isOpen ? '350px' : '90px', padding: isOpen ? '1.5rem' : '0.75rem 1rem', boxSizing: 'border-box', overflow: 'hidden' }}
              >
                <button
                  className="w-full flex items-center justify-between focus:outline-none"
                  style={{ padding: isOpen ? '1.5rem' : '0.75rem 1rem' }}
                  onClick={() => setOpenAccordion(isOpen ? null : item.key)}
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    <span className="font-semibold text-lg text-[#1f3d2c]">{item.title}</span>
                  </span>
                  <span className={`transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}></span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 w-full`}
                  style={{ maxHeight: isOpen ? '200px' : '0', padding: isOpen ? '0.5rem 0' : '0', background: isOpen ? '#f1faf5' : 'transparent', display: 'block' }}
                >
                  {isOpen && (
                    <p className="text-[#3b5d4a] text-base text-left">{item.content}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </section>
    </div>
  )
}