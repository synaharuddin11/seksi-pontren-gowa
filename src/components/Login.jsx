import React, { useState } from 'react'
import { auth } from '../firebase'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'

export default function Login({ onDemo }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const register = async (e) => {
    e.preventDefault()
    await createUserWithEmailAndPassword(auth, email, password)
  }
  const login = async (e) => {
    e.preventDefault()
    await signInWithEmailAndPassword(auth, email, password)
  }

  return (
    <main className="container" style={{maxWidth: 520}}>
      <div className="card">
        <h2>Masuk / Daftar</h2>
        <p className="muted">Gunakan email & password. Untuk uji cepat, Anda bisa pakai tombol Demo.</p>
        <form className="grid" onSubmit={login}>
          <div>
            <label>Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required placeholder="nama@contoh.com" />
          </div>
          <div>
            <label>Password</label>
            <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
          </div>
          <div className="row">
            <button type="submit">Masuk</button>
            <button type="button" className="ghost" onClick={register}>Daftar</button>
            <span className="right"></span>
            <button type="button" onClick={onDemo}>Demo</button>
          </div>
        </form>
      </div>
    </main>
  )
}
