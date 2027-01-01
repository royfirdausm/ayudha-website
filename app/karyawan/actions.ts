'use server'
import { revalidatePath } from 'next/cache'
import { requireStaff } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import type { TaskStatus } from '@/lib/types'

type Res = { ok: boolean; message?: string }

/** Semua perubahan tugas lewat fungsi database update_my_task: karyawan hanya bisa mengubah tugasnya sendiri. */
async function rpc(args: { p_task: string; p_status?: TaskStatus; p_checklist?: Record<string, boolean>; p_notes?: string; p_add_proof?: string }): Promise<Res> {
  await requireStaff()
  const supabase = await createClient()
  const { error } = await supabase.rpc('update_my_task', args)
  if (error) return { ok: false, message: error.message }
  revalidatePath('/karyawan', 'layout')
  return { ok: true }
}

export const setStatus = async (id: string, status: TaskStatus) => rpc({ p_task: id, p_status: status })
export const saveChecklist = async (id: string, checklist: Record<string, boolean>) => rpc({ p_task: id, p_checklist: checklist })
export const saveNotes = async (id: string, notes: string) => rpc({ p_task: id, p_notes: notes.slice(0, 2000) })
export const addProof = async (id: string, path: string) => {
  if (!path.startsWith(`${id}/`)) return { ok: false, message: 'Lokasi foto tidak valid.' }
  return rpc({ p_task: id, p_add_proof: path })
}

export async function reportDamage(taskId: string, input: { product_id: string; qty: number; description: string; photo_path?: string }): Promise<Res> {
  const me = await requireStaff()
  const description = input.description.trim().slice(0, 1000)
  if (!description) return { ok: false, message: 'Jelaskan kerusakannya.' }
  const supabase = await createClient()
  const { error } = await supabase.from('damage_reports').insert({
    task_id: taskId,
    product_id: input.product_id || null,
    qty: Math.max(1, Math.floor(input.qty) || 1),
    description,
    photo_path: input.photo_path?.startsWith(`${taskId}/`) ? input.photo_path : null,
    reported_by: me.id,
  })
  if (error) return { ok: false, message: error.message }
  revalidatePath(`/karyawan/tugas/${taskId}`)
  return { ok: true }
}
