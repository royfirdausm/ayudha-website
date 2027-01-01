import type { Metadata } from 'next'
import { Icon } from '@/components/Icon'
import { getJobs } from '@/lib/data'
import { SITE } from '@/lib/site'
import { PageHead } from '../PageHead'

export const revalidate = 60
export const metadata: Metadata = { title: 'Karir', description: 'Lowongan kerja gudang, kru instalasi, driver, teknisi, dan admin.', alternates: { canonical: '/karir' } }

export default async function CareersPage() {
  const jobs = await getJobs()
  return (
    <>
      <PageHead crumb="Karir" title={`Karir di ${SITE.name}`}>Bergabung dengan tim gudang, produksi, logistik, dan layanan pelanggan yang menyiapkan acara klien setiap pekan.</PageHead>
      <section className="band" style={{ paddingTop: 48 }}><div className="wrap">
        <div className="head"><div><h2>Posisi yang dibuka</h2><p>Pilih posisi untuk melihat tugas dan persyaratan.</p></div></div>
        {jobs.length ? (
          <div className="jobs">
            {jobs.map((j) => (
              <details className="job" key={j.id}>
                <summary><span className="jt">{j.title}</span><span className="jm">{j.division}</span><span className="jm">{j.location}</span><span className="jm">{j.job_type}</span><Icon name="down" className="chev" /></summary>
                <div className="jb">
                  <p>{j.description}</p>
                  <ul>{j.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
                  <a className="btn r sm" href={`mailto:${SITE.careersEmail}?subject=${encodeURIComponent(j.title)}`}>Lamar posisi ini</a>
                </div>
              </details>
            ))}
          </div>
        ) : <p className="empty-s">Belum ada lowongan yang dibuka saat ini.</p>}
        <div style={{ marginTop: 56 }}>
          <div><h2 style={{ fontSize: 28 }}>Cara melamar</h2><p style={{ marginTop: 14 }}>Kirim CV dan nomor WhatsApp ke <b>{SITE.careersEmail}</b> dengan subjek nama posisi. Tim kami menghubungi kandidat yang sesuai untuk wawancara.</p></div>
        </div>
      </div></section>
    </>
  )
}
