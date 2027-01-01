'use client'
import { useActionState } from 'react'
import { signIn, type LoginState } from './actions'

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(signIn, {})
  return (
    <form action={action} noValidate>
      <input type="hidden" name="next" value={next} />
      <div className="fld"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="username" required /></div>
      <div className="fld"><label htmlFor="password">Kata sandi</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
      {state.error && <p className="notice err" role="alert" style={{ marginBottom: 16 }}>{state.error}</p>}
      <button className="btn r full" type="submit" disabled={pending}>{pending ? 'Memeriksa…' : 'Masuk'}</button>
      <p className="fine">Lupa kata sandi? Minta admin mengatur ulang dari menu Karyawan.</p>
    </form>
  )
}
