'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { sceneSvg } from '@/lib/art'
import type { Project } from '@/lib/types'
import { Icon } from '../Icon'
import { Svg } from '../Svg'
import { useRequest } from './RequestProvider'

type Mini = Record<string, { name: string; min: number }>

function ProjectArt({ j }: { j: Project }) {
  if (j.image_url) return <img className="ph-img" src={j.image_url} alt={j.name} loading="lazy" />
  return <Svg html={sceneSvg(j.scene ?? {})} />
}

export function PortfolioGrid({ projects, types, products, limit }: { projects: Project[]; types: string[]; products: Mini; limit?: number }) {
  const [type, setType] = useState('Semua')
  const [open, setOpen] = useState<Project | null>(null)
  const dlg = useRef<HTMLDialogElement>(null)
  const { add, toast } = useRequest()
  const router = useRouter()
  let list = projects.filter((j) => type === 'Semua' || j.event_type === type)
  if (limit) list = list.slice(0, limit)

  const show = (j: Project) => {
    setOpen(j)
    requestAnimationFrame(() => dlg.current?.showModal())
  }
  const close = () => dlg.current?.close()
  const applyList = (j: Project) => {
    const items = j.items.filter((i) => products[i.product_id])
    items.forEach((i) => add(i.product_id, parseInt(i.qty_label.replace(/\D/g, ''), 10) || 0, products[i.product_id].min))
    close()
    toast(`${items.length} jenis peralatan dari proyek ini ditambahkan.`)
    router.push('/permintaan')
  }

  return (
    <>
      <div className="chips" role="group" aria-label="Filter jenis event">
        {['Semua', ...types].map((t) => (
          <button key={t} className="chip" type="button" aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>
        ))}
      </div>
      <div className="masonry">
        {list.length ? (
          list.map((j) => (
            <button key={j.id} className="pj" type="button" onClick={() => show(j)}>
              <span className="art" style={{ ['--ar' as string]: j.aspect || '4/3' }}><ProjectArt j={j} /></span>
              <span className="pj-cap">
                <b>{j.name}</b>
                <span className="pj-m"><span className="pj-t">{j.event_type}</span><span>{[j.location, j.year].filter(Boolean).join(', ')}</span></span>
              </span>
            </button>
          ))
        ) : (
          <div className="empty"><b>Belum ada proyek di kategori ini</b><p>Pilih kategori lain untuk melihat dokumentasi.</p></div>
        )}
      </div>
      <dialog ref={dlg} aria-labelledby="pdlgT" onClick={(e) => e.target === dlg.current && close()} onClose={() => setOpen(null)}>
        {open && (
          <>
            <div className="dlg-art"><ProjectArt j={open} /></div>
            <div className="dlg-b">
              <p className="pj-m"><span className="pj-t">{open.event_type}</span><span>{[open.location, open.year].filter(Boolean).join(', ')}</span></p>
              <h2 id="pdlgT">{open.name}</h2>
              <p className="dlg-d">{open.description}</p>
              <h3>Peralatan yang digunakan</h3>
              <ul className="eq">
                {open.items.filter((i) => products[i.product_id]).map((i) => (
                  <li key={i.product_id}><Link href={`/peralatan/${i.product_id}`} onClick={close}>{products[i.product_id].name}</Link><span>{i.qty_label}</span></li>
                ))}
              </ul>
              <div className="acts">
                <button className="btn r" type="button" onClick={() => applyList(open)}>Pakai daftar ini untuk permintaan</button>
                <button className="btn o" type="button" onClick={close}>Tutup</button>
              </div>
              <p className="fine">Jumlah bisa diubah di halaman permintaan sewa.</p>
            </div>
            <button className="dlg-x" type="button" aria-label="Tutup" onClick={close}><Icon name="close" /></button>
          </>
        )}
      </dialog>
    </>
  )
}
