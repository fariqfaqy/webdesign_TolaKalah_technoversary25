import { useMemo } from 'react'
import { Bar } from 'react-chartjs-2'
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from 'chart.js'
import { wasteSorting2021, nationalWasteSorting2021 } from '../data/wasteSorting2021.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const palettes = {
  light: {
    text: '#1f3d2c',
    grid: 'rgba(31, 61, 44, 0.08)',
    selalu: 'rgba(14, 125, 77, 0.9)',
    sering: 'rgba(39, 174, 137, 0.8)',
    kadangKadang: 'rgba(115, 198, 182, 0.75)',
    tidakPernah: 'rgba(214, 234, 248, 0.9)',
  },
  dark: {
    text: '#e3f1e8',
    grid: 'rgba(227, 241, 232, 0.12)',
    selalu: 'rgba(82, 182, 119, 0.85)',
    sering: 'rgba(91, 156, 214, 0.75)',
    kadangKadang: 'rgba(174, 214, 241, 0.65)',
    tidakPernah: 'rgba(103, 128, 159, 0.65)',
  },
}

export default function WasteSortingChart({ theme = 'light' }) {
  const palette = palettes[theme] ?? palettes.light

  const topProvinces = useMemo(() => {
    return wasteSorting2021
      .slice()
      .sort((a, b) => b.selalu - a.selalu)
      .slice(0, 8)
  }, [])

  const chartData = useMemo(
    () => ({
      labels: topProvinces.map((item) => item.province),
      datasets: [
        {
          label: 'Selalu',
          data: topProvinces.map((item) => item.selalu),
          backgroundColor: palette.selalu,
          borderRadius: 12,
          barPercentage: 0.8,
          categoryPercentage: 0.7,
        },
        {
          label: 'Sering',
          data: topProvinces.map((item) => item.sering),
          backgroundColor: palette.sering,
          borderRadius: 12,
          barPercentage: 0.8,
          categoryPercentage: 0.7,
        },
        {
          label: 'Kadang-Kadang',
          data: topProvinces.map((item) => item.kadangKadang),
          backgroundColor: palette.kadangKadang,
          borderRadius: 12,
          barPercentage: 0.8,
          categoryPercentage: 0.7,
        },
        {
          label: 'Tidak Pernah',
          data: topProvinces.map((item) => item.tidakPernah),
          backgroundColor: palette.tidakPernah,
          borderRadius: 12,
          barPercentage: 0.8,
          categoryPercentage: 0.7,
        },
      ],
    }),
    [palette, topProvinces],
  )

  const options = useMemo(
    () => ({
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: palette.text,
            usePointStyle: true,
            boxWidth: 10,
          },
        },
        title: {
          display: true,
          text: 'Top 8 Provinsi Memilah Sampah (2021)',
          color: palette.text,
          font: {
            size: 18,
            family: 'Plus Jakarta Sans, ui-sans-serif, system-ui',
            weight: '600',
          },
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ${Number(context.raw).toFixed(1)}%`,
          },
        },
      },
      scales: {
        x: {
          stacked: true,
          ticks: {
            color: palette.text,
            callback: (value) => `${value}%`,
          },
          grid: {
            color: palette.grid,
          },
        },
        y: {
          stacked: true,
          ticks: {
            color: palette.text,
          },
          grid: {
            display: false,
          },
        },
      },
    }),
    [palette],
  )

  const nationalSummary = useMemo(
    () => [
      { label: 'Selalu', value: nationalWasteSorting2021.selalu },
      { label: 'Sering', value: nationalWasteSorting2021.sering },
      { label: 'Kadang-Kadang', value: nationalWasteSorting2021.kadangKadang },
      { label: 'Tidak Pernah', value: nationalWasteSorting2021.tidakPernah },
    ],
    [],
  )

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--footer-border)] bg-[var(--surface-card)] p-6 shadow-[var(--shadow-card)] transition-colors duration-500">
      <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="h-[420px] rounded-2xl bg-[var(--surface-subtle)] p-4 shadow-[var(--shadow-inset)] backdrop-blur">
          <Bar data={chartData} options={options} />
        </div>
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--footer-border)] bg-[var(--surface-elevated)] p-5 shadow-[var(--shadow-inset)] backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--nav-link-color)]">Sorotan Nasional</p>
            <h3 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">Perilaku Pemilahan Sampah Rumah Tangga (Indonesia, 2021)</h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              Mayoritas rumah tangga masih belum konsisten memilah sampah. Meski begitu, beberapa provinsi menunjukkan kinerja
              jauh di atas rata-rata nasional untuk kebiasaan memilah.
            </p>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm text-[var(--text-primary)]">
            {nationalSummary.map((item) => (
              <div key={item.label} className="rounded-xl border border-[var(--footer-border)] bg-[var(--surface-stat)] p-4 shadow-[0_12px_24px_rgba(19,58,39,0.12)]">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--nav-link-color)]">{item.label}</dt>
                <dd className="mt-1 text-2xl font-semibold">{item.value.toFixed(1)}%</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
